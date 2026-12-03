import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  LinksSchema,
  ResourceLinkSchema,
  SeriesSchema,
  ForbiddenResponse,
  NotAcceptableResponse,
  NotFoundResponse,
  RateLimitExceededResponse,
  UnauthorizedResponse,
} from '../components'

export const seriesHandler = new Hono()
  .get(
    '/series',
    describeRoute({
      description:
        'When retrieving a list of series, the result is automatically filtered depending on the\nprivileges the used credential holds. All credentials will have access to active series\nwith a public page enabled (on ART19). Utilizing a filter to limit the result to series\nassociated with your account is recommended.\n',
      responses: {
        '200': {
          content: {
            'application/vnd.api+json': {
              schema: resolver(
                v.partial(v.object({ data: v.array(SeriesSchema), links: LinksSchema })),
              ),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/vnd.api+json': {
              schema: resolver(
                v.partial(
                  v.object({
                    errors: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            code: v.pipe(
                              v.string(),
                              v.description(
                                'An application-specific error code, expressed as a string value',
                              ),
                            ),
                            detail: v.pipe(
                              v.string(),
                              v.description(
                                'A human-readable explanation specific to this occurrence of the problem. Like title, this field’s value can be localized.\n',
                              ),
                              v.metadata({
                                examples: ['Required query parameter “series_id” is missing'],
                              }),
                            ),
                            source: v.pipe(
                              v.nullable(
                                v.partial(
                                  v.object({
                                    parameter: v.pipe(
                                      v.string(),
                                      v.description(
                                        'A string indicating which URI query parameter caused the error.',
                                      ),
                                      v.metadata({ examples: ['series_id'] }),
                                    ),
                                    pointer: v.pipe(
                                      v.string(),
                                      v.description(
                                        'A JSON Pointer [RFC6901](https://tools.ietf.org/html/rfc6901) to the associated entity in the request document (e.g. `/data` for a primary data object, or `/data/attributes/title` for a specific attribute).\n',
                                      ),
                                      v.metadata({ examples: ['/data/attributes/name'] }),
                                    ),
                                  }),
                                ),
                              ),
                              v.description(
                                'An object containing references to the source of the error, optionally including any of the following members.\n',
                              ),
                            ),
                            status: v.pipe(
                              v.string(),
                              v.description(
                                'The HTTP status code applicable to this problem, expressed as a string value: 400',
                              ),
                              v.metadata({ examples: ['400'] }),
                            ),
                            title: v.pipe(
                              v.string(),
                              v.description(
                                'A short, human-readable summary of the problem that SHOULD NOT change from occurrence to occurrence of the\nproblem, except for purposes of localization.\n',
                              ),
                              v.metadata({ examples: ['Bad Request'] }),
                            ),
                          }),
                        ),
                      ),
                      v.description(
                        'An error object describing the problem. Please check out the\n[JSON:API Error document reference](https://jsonapi.org/format/#error-objects) for a full\ndescription of the returned object.\n',
                      ),
                    ),
                  }),
                ),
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
      summary: 'Get a list of series',
      tags: ['Series'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          'ids[]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          'page[number]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          'page[size]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          ad_rep_account_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          network_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          q: v.string(),
          sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'created_at',
                'episode_released_at',
                'sort_title',
                'title',
                'updated_at',
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/series/:id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/vnd.api+json': {
              schema: resolver(
                v.partial(v.object({ data: SeriesSchema, links: ResourceLinkSchema })),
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
      summary: 'Get a specific series',
      tags: ['Series'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
