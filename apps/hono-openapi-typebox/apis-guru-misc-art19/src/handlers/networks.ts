import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  LinksSchema,
  NetworkSchema,
  ResourceLinkSchema,
  ForbiddenResponse,
  NotAcceptableResponse,
  NotFoundResponse,
  RateLimitExceededResponse,
  UnauthorizedResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const networksHandler = new Hono()
  .get(
    '/networks',
    describeRoute({
      description:
        '### Deprecations\n\n- The attribute `cover_image_id` has been replaced with the relationship `cover_image`\n  and will be removed from the response in a future release.\n',
      responses: {
        '200': {
          content: {
            'application/vnd.api+json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(NetworkSchema)),
                    links: Type.Optional(LinksSchema),
                  }),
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
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          code: Type.Optional(
                            Type.String({
                              description:
                                'An application-specific error code, expressed as a string value',
                            }),
                          ),
                          detail: Type.Optional(
                            Type.String({
                              description:
                                'A human-readable explanation specific to this occurrence of the problem. Like title, this field’s value can be localized.\n',
                              examples: ['Required query parameter “series_id” is missing'],
                            }),
                          ),
                          source: Type.Optional(
                            Type.Union([
                              Type.Object(
                                {
                                  parameter: Type.Optional(
                                    Type.String({
                                      description:
                                        'A string indicating which URI query parameter caused the error.',
                                      examples: ['series_id'],
                                    }),
                                  ),
                                  pointer: Type.Optional(
                                    Type.String({
                                      description:
                                        'A JSON Pointer [RFC6901](https://tools.ietf.org/html/rfc6901) to the associated entity in the request document (e.g. `/data` for a primary data object, or `/data/attributes/title` for a specific attribute).\n',
                                      examples: ['/data/attributes/name'],
                                    }),
                                  ),
                                },
                                {
                                  description:
                                    'An object containing references to the source of the error, optionally including any of the following members.\n',
                                },
                              ),
                              Type.Null(),
                            ]),
                          ),
                          status: Type.Optional(
                            Type.String({
                              description:
                                'The HTTP status code applicable to this problem, expressed as a string value: 400',
                              examples: ['400'],
                            }),
                          ),
                          title: Type.Optional(
                            Type.String({
                              description:
                                'A short, human-readable summary of the problem that SHOULD NOT change from occurrence to occurrence of the\nproblem, except for purposes of localization.\n',
                              examples: ['Bad Request'],
                            }),
                          ),
                        }),
                        {
                          description:
                            'An error object describing the problem. Please check out the\n[JSON:API Error document reference](https://jsonapi.org/format/#error-objects) for a full\ndescription of the returned object.\n',
                        },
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
      summary: 'Get a list of networks',
      tags: ['Network'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'ids[]': Type.Optional(
            Type.Array(Type.String({ format: 'uuid' }), { uniqueItems: true }),
          ),
          'page[number]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'page[size]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          q: Type.Optional(Type.String()),
          ad_rep_account_id: Type.Optional(Type.String({ format: 'uuid' })),
          ad_deal_status: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active'),
                Type.Literal('inactive'),
                Type.Literal('pending_active'),
                Type.Literal('pending_inactive'),
              ]),
            ),
          ),
          sort: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('name'),
                Type.Literal('updated_at'),
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:id',
    describeRoute({
      description:
        '### Deprecations\n\n- The attribute `cover_image_id` has been replaced with the relationship `cover_image`\n  and will be removed from the response in a future release.\n',
      responses: {
        '200': {
          content: {
            'application/vnd.api+json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(NetworkSchema),
                    links: Type.Optional(ResourceLinkSchema),
                  }),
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
      summary: 'Get a specific network',
      tags: ['Network'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
