import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { NetworkFeatureSchema, ProblemResponseSchema } from '../components'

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

export const networkFeaturesHandler = new Hono()
  .get(
    '/network-features',
    describeRoute({
      description: 'List available network features.',
      operationId: 'network_features_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(NetworkFeatureSchema))),
            },
          },
          description: 'List of: Polymorphic Network Feature',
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
      tags: ['network-features'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.Array(Type.String(), { examples: ['id1,id2,id3'] })),
          type: Type.Optional(Type.Literal('route_server')),
          required: Type.Optional(Type.String()),
          network_service: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/network-features/:id',
    describeRoute({
      description: "Get a single network feature by it's id.",
      operationId: 'network_features_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NetworkFeatureSchema)) },
          },
          description: 'Polymorphic Network Feature',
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
      tags: ['network-features'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ description: '' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
