import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  EpisodeSchema,
  LinksSchema,
  ResourceLinkSchema,
  ForbiddenResponse,
  NotAcceptableResponse,
  NotFoundResponse,
  RateLimitExceededResponse,
  UnauthorizedResponse,
} from '../components'

export const episodesHandler = new Hono()
  .get(
    '/episodes',
    describeRoute({
      description:
        'One initial filter must be provided (`ids`, `series_id`, or `season_id`), otherwise a `400 Bad Request` response\nwill be returned. Additional filters are allowed.\n\nThis API will only return episodes that your credential has permission to access, which may not be exclusive to\nyour account, depending on the filter(s) being used. Be careful to filter the results as needed.\n',
      responses: {
        '200': {
          content: {
            'application/vnd.api+json': {
              schema: resolver(
                z.object({
                  data: z.array(EpisodeSchema).exactOptional(),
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
            'Bad Request\n\nParameters requiring a specific format must adhere to that format.\nPagination must be present and have a positive page number and a page size no larger than 100. One initial filter must be provided (`ids`, `series_id`, or `season_id`).\n',
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '406': NotAcceptableResponse,
        '429': RateLimitExceededResponse,
      },
      security: [{ api_key: [] }],
      summary: 'Get a list of episodes',
      tags: ['Episode'],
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
        'page[number]': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        ),
        'page[size]': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        ),
        included_in_inventory_calendar: z.uuid().exactOptional(),
        month: z.string().exactOptional(),
        published: z.stringbool().exactOptional(),
        q: z.string().exactOptional(),
        released_after: z.iso.datetime({ offset: true }).exactOptional(),
        released_before: z.iso.datetime({ offset: true }).exactOptional(),
        rss: z.stringbool().exactOptional(),
        season_id: z.uuid().exactOptional(),
        series_id: z.uuid().exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'created_at',
                'earliest_released_at',
                'released_at',
                'released_or_created_at',
                'sort_title',
                'title',
                'updated_at',
              ]),
            ),
          )
          .exactOptional(),
        year: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/episodes/:id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/vnd.api+json': {
              schema: resolver(
                z.object({
                  data: EpisodeSchema.exactOptional(),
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
      summary: 'Get a specific episode',
      tags: ['Episode'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/episodes/:id/next_sibling',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/vnd.api+json': {
              schema: resolver(
                z.object({
                  data: EpisodeSchema.exactOptional(),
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
      summary: 'Get the episode released right after the specified one',
      tags: ['Episode'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ rss: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/episodes/:id/previous_sibling',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/vnd.api+json': {
              schema: resolver(
                z.object({
                  data: EpisodeSchema.exactOptional(),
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
      summary: 'Get the episode released right before the specified one',
      tags: ['Episode'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ rss: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
