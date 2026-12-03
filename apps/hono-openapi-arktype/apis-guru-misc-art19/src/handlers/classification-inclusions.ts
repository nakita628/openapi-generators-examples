import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({
                  'data?': type(ClassificationInclusionSchema).array(),
                  'links?': LinksSchema,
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
                type({
                  'errors?': type(
                    type({
                      'code?': type('string').describe(
                        'An application-specific error code, expressed as a string value',
                      ),
                      'detail?': type('string').describe(
                        'A human-readable explanation specific to this occurrence of the problem. Like title, this field’s value can be localized.\n',
                      ),
                      'source?': type(
                        type({
                          'parameter?': type('string').describe(
                            'A string indicating which URI query parameter caused the error.',
                          ),
                          'pointer?': type('string').describe(
                            'A JSON Pointer [RFC6901](https://tools.ietf.org/html/rfc6901) to the associated entity in the request document (e.g. `/data` for a primary data object, or `/data/attributes/title` for a specific attribute).\n',
                          ),
                        }),
                      )
                        .or('null')
                        .describe(
                          'An object containing references to the source of the error, optionally including any of the following members.\n',
                        ),
                      'status?': type('string').describe(
                        'The HTTP status code applicable to this problem, expressed as a string value: 400',
                      ),
                      'title?': type('string').describe(
                        'A short, human-readable summary of the problem that SHOULD NOT change from occurrence to occurrence of the\nproblem, except for purposes of localization.\n',
                      ),
                    }),
                  )
                    .array()
                    .describe(
                      'An error object describing the problem. Please check out the\n[JSON:API Error document reference](https://jsonapi.org/format/#error-objects) for a full\ndescription of the returned object.\n',
                    ),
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
      type({
        'ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string.uuid[]').narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        ),
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'classification_id?': 'string.uuid',
        'classification_type?':
          "'AlternateFeedType' | 'Genre' | 'Industry' | 'Language' | 'MediaRating'",
        'classified_id?': 'string.uuid',
        'classified_type?': "'Series' | 'Season' | 'Episode'",
        'q?': 'string',
        'sort?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'classification_value' | 'created_at' | 'position'").array(),
        ),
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
                type({ 'data?': ClassificationInclusionSchema, 'links?': ResourceLinkSchema }),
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
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
