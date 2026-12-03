import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  LinksSchema,
  PersonSchema,
  ResourceLinkSchema,
  ForbiddenResponse,
  NotAcceptableResponse,
  NotFoundResponse,
  RateLimitExceededResponse,
  UnauthorizedResponse,
} from '../components'

export const peopleHandler = new Hono()
  .get(
    '/people',
    describeRoute({
      description:
        'Each series, season, and episode has a Credits section where you may add people and roles.\nThis is an internal tool to recognize contributors. It is not related to ART19 users or account permissions.\nEach Person added will have no additional access or permissions granted as a result of being included in the Credits section.\n',
      responses: {
        '200': {
          content: {
            'application/vnd.api+json': {
              schema: resolver(
                z.object({
                  data: z.array(PersonSchema).exactOptional(),
                  links: LinksSchema.exactOptional(),
                }),
              ),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/vnd.api+json': {
              schema: resolver(
                z.object({
                  errors: z
                    .array(
                      z.object({
                        code: z
                          .string()
                          .meta({
                            description:
                              'An application-specific error code, expressed as a string value',
                          })
                          .exactOptional(),
                        detail: z
                          .string()
                          .meta({
                            description:
                              'A human-readable explanation specific to this occurrence of the problem. Like title, this field’s value can be localized.\n',
                            examples: ['Required query parameter “series_id” is missing'],
                          })
                          .exactOptional(),
                        source: z
                          .object({
                            parameter: z
                              .string()
                              .meta({
                                description:
                                  'A string indicating which URI query parameter caused the error.',
                                examples: ['series_id'],
                              })
                              .exactOptional(),
                            pointer: z
                              .string()
                              .meta({
                                description:
                                  'A JSON Pointer [RFC6901](https://tools.ietf.org/html/rfc6901) to the associated entity in the request document (e.g. `/data` for a primary data object, or `/data/attributes/title` for a specific attribute).\n',
                                examples: ['/data/attributes/name'],
                              })
                              .exactOptional(),
                          })
                          .nullable()
                          .meta({
                            description:
                              'An object containing references to the source of the error, optionally including any of the following members.\n',
                          })
                          .exactOptional(),
                        status: z
                          .string()
                          .meta({
                            description:
                              'The HTTP status code applicable to this problem, expressed as a string value: 400',
                            examples: ['400'],
                          })
                          .exactOptional(),
                        title: z
                          .string()
                          .meta({
                            description:
                              'A short, human-readable summary of the problem that SHOULD NOT change from occurrence to occurrence of the\nproblem, except for purposes of localization.\n',
                            examples: ['Bad Request'],
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({
                      description:
                        'An error object describing the problem. Please check out the\n[JSON:API Error document reference](https://jsonapi.org/format/#error-objects) for a full\ndescription of the returned object.\n',
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Bad Request\n\nParameters requiring a specific format must adhere to that format.\nPagination must have a positive page number and a page size no larger than 100. \n',
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '406': NotAcceptableResponse,
        '429': RateLimitExceededResponse,
      },
      security: [{ api_key: [] }],
      summary: 'Get a list of people',
      tags: ['Person'],
    }),
    validator(
      'query',
      z.object({
        'ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        q: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['created_at', 'first_name', 'last_name', 'updated_at'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/people/:id',
    describeRoute({
      description:
        'Each series, season, and episode has a Credits section where you may add people and roles.\nThis is an internal tool to recognize contributors. It is not related to ART19 users or account permissions.\nEach Person added will have no additional access or permissions granted as a result of being included in the Credits section.\n',
      responses: {
        '200': {
          content: {
            'application/vnd.api+json': {
              schema: resolver(
                z.object({
                  data: PersonSchema.exactOptional(),
                  links: ResourceLinkSchema.exactOptional(),
                }),
              ),
            },
          },
          description: 'Success',
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '406': NotAcceptableResponse,
        '429': RateLimitExceededResponse,
      },
      security: [{ api_key: [] }],
      summary: 'Get a specific person',
      tags: ['Person'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
