import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.partial(
                  v.object({ data: v.array(ClassificationInclusionSchema), links: LinksSchema }),
                ),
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
          classification_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          classification_type: v.picklist([
            'AlternateFeedType',
            'Genre',
            'Industry',
            'Language',
            'MediaRating',
          ]),
          classified_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          classified_type: v.picklist(['Series', 'Season', 'Episode']),
          q: v.string(),
          sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['classification_value', 'created_at', 'position'])),
          ),
        }),
      ),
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
                v.partial(
                  v.object({ data: ClassificationInclusionSchema, links: ResourceLinkSchema }),
                ),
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
