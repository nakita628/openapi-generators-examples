import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { FacilitySchema, ProblemResponseSchema } from '../components'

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

export const facilitiesHandler = new Hono()
  .get(
    '/facilities',
    describeRoute({
      description: 'Get a (filtered) list of `facilities`.',
      operationId: 'facilities_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(FacilitySchema))),
            },
          },
          description: 'List of: Facility',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    ProblemResponseSchema,
                    Type.Object({
                      status: Type.Optional(Type.Any({ examples: [400] })),
                      title: Type.Optional(
                        Type.Any({ examples: ['Some fields did not validate.'] }),
                      ),
                      type: Type.Optional(
                        Type.Literal('https://errors.ix-api.net/v2/validation-error.html'),
                      ),
                    }),
                    Type.Any(),
                  ]),
                ),
              ),
            },
          },
          description: 'ValidationError',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    ProblemResponseSchema,
                    Type.Object({
                      status: Type.Optional(Type.Any({ examples: [401] })),
                      title: Type.Optional(
                        Type.Any({ examples: ['Authentication Credentials Invalid'] }),
                      ),
                      type: Type.Optional(
                        Type.Union([
                          Type.Literal('https://errors.ix-api.net/v2/authentication-error.html'),
                          Type.Literal('https://errors.ix-api.net/v2/signature-expired.html'),
                        ]),
                      ),
                    }),
                    Type.Any(),
                  ]),
                ),
              ),
            },
          },
          description: 'Authentication',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    ProblemResponseSchema,
                    Type.Object({
                      status: Type.Optional(Type.Any({ examples: [403] })),
                      title: Type.Optional(
                        Type.Any({
                          examples: ['You do not have permission to perform this action.'],
                        }),
                      ),
                      type: Type.Optional(
                        Type.Literal('https://errors.ix-api.net/v2/permission-denied.html'),
                      ),
                    }),
                    Type.Any(),
                  ]),
                ),
              ),
            },
          },
          description: 'PermissionDenied',
        },
      },
      tags: ['facilities'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.Array(Type.String(), { examples: ['id1,id2,id3'] })),
          capability_media_type: Type.Optional(Type.String()),
          capability_speed: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          capability_speed__lt: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          capability_speed__lte: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          capability_speed__gt: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          capability_speed__gte: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          organisation_name: Type.Optional(Type.String()),
          metro_area: Type.Optional(Type.String()),
          metro_area_network: Type.Optional(Type.String()),
          address_country: Type.Optional(Type.String()),
          address_locality: Type.Optional(Type.String()),
          postal_code: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/facilities/:id',
    describeRoute({
      description: 'Retrieve a facility by id',
      operationId: 'facilities_read',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(FacilitySchema))),
            },
          },
          description: 'List of: Facility',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    ProblemResponseSchema,
                    Type.Object({
                      status: Type.Optional(Type.Any({ examples: [401] })),
                      title: Type.Optional(
                        Type.Any({ examples: ['Authentication Credentials Invalid'] }),
                      ),
                      type: Type.Optional(
                        Type.Union([
                          Type.Literal('https://errors.ix-api.net/v2/authentication-error.html'),
                          Type.Literal('https://errors.ix-api.net/v2/signature-expired.html'),
                        ]),
                      ),
                    }),
                    Type.Any(),
                  ]),
                ),
              ),
            },
          },
          description: 'Authentication',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    ProblemResponseSchema,
                    Type.Object({
                      status: Type.Optional(Type.Any({ examples: [403] })),
                      title: Type.Optional(
                        Type.Any({
                          examples: ['You do not have permission to perform this action.'],
                        }),
                      ),
                      type: Type.Optional(
                        Type.Literal('https://errors.ix-api.net/v2/permission-denied.html'),
                      ),
                    }),
                    Type.Any(),
                  ]),
                ),
              ),
            },
          },
          description: 'PermissionDenied',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    ProblemResponseSchema,
                    Type.Object({
                      status: Type.Optional(Type.Any({ examples: [404] })),
                      title: Type.Optional(Type.Any({ examples: ['Not found.'] })),
                      type: Type.Optional(
                        Type.Literal('https://errors.ix-api.net/v2/not-found.html'),
                      ),
                    }),
                    Type.Any(),
                  ]),
                ),
              ),
            },
          },
          description: 'NotFound',
        },
      },
      tags: ['facilities'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ description: '' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
