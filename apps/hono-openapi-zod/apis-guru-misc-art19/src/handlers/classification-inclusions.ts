import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ClassificationInclusionSchema,
  LinksSchema,
  ResourceLinkSchema,
  ForbiddenResponse,
  NotAcceptableResponse,
  NotFoundResponse,
  RateLimitExceededResponse,
  UnauthorizedResponse,
} from '../components'

export const classificationInclusionsHandler = new Hono()
  .get(
    '/classification_inclusions',
    describeRoute({
      description:
        'Classification Inclusions connect classifications with entities like series, episodes, or campaigns, amongst others.\n\nIn order to retrieve a set of classification inclusions, at least one of the following filter parameters must\nbe provided. Failing to do so renders a `400 Bad Request` response.\n\n- `ids[]`\n- `classified_id` and `classified_type`\n- `classified_id` and `classification_type`\n- `classification_id` and `classified_type`\n',
      responses: {
        '200': {
          content: {
            'application/vnd.api+json': {
              schema: resolver(
                z.object({
                  data: z.array(ClassificationInclusionSchema).exactOptional(),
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
            'Bad Request\n\nParameters requiring a specific format must adhere to that format.\nPagination must have a positive page number and a page size no larger than 100. At least one filter parameter is required.\n',
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '406': NotAcceptableResponse,
        '429': RateLimitExceededResponse,
      },
      security: [{ api_key: [] }],
      summary: 'Get ClassificationInclusion records',
      tags: ['ClassificationInclusion'],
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
        classification_id: z.uuid().exactOptional(),
        classification_type: z
          .enum(['AlternateFeedType', 'Genre', 'Industry', 'Language', 'MediaRating'])
          .exactOptional(),
        classified_id: z.uuid().exactOptional(),
        classified_type: z.enum(['Series', 'Season', 'Episode']).exactOptional(),
        q: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['classification_value', 'created_at', 'position'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classification_inclusions/:id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/vnd.api+json': {
              schema: resolver(
                z.object({
                  data: ClassificationInclusionSchema.exactOptional(),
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
      summary: 'Get a specific classification inclusion',
      tags: ['ClassificationInclusion'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
