import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ProblemResponseSchema,
  ProductOfferingSchema,
  ProductOfferingPartialSchema,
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

export const productOfferingsHandler = new Hono()
  .get(
    '/product-offerings',
    describeRoute({
      description: 'List all (filtered) products-offerings available on the platform',
      operationId: 'product_offerings_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ProductOfferingPartialSchema))),
            },
          },
          description: 'List of: Polymorphic Product Offering',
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
      tags: ['product-offerings'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.Array(Type.String(), { examples: ['id1,id2,id3'] })),
          type: Type.Optional(
            Type.Union([
              Type.Literal('exchange_lan'),
              Type.Literal('p2p_vc'),
              Type.Literal('mp2mp_vc'),
              Type.Literal('p2mp_vc'),
              Type.Literal('cloud_vc'),
            ]),
          ),
          name: Type.Optional(Type.String()),
          handover_metro_area: Type.Optional(Type.String()),
          handover_metro_area_network: Type.Optional(Type.String()),
          service_metro_area: Type.Optional(Type.String()),
          service_metro_area_network: Type.Optional(Type.String()),
          service_provider: Type.Optional(Type.String()),
          downgrade_allowed: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('true')]),
          ),
          upgrade_allowed: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
          bandwidth: Type.Optional(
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
          physical_port_speed: Type.Optional(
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
          service_provider_region: Type.Optional(Type.String()),
          service_provider_pop: Type.Optional(Type.String()),
          delivery_method: Type.Optional(
            Type.Union([Type.Literal('dedicated'), Type.Literal('shared')]),
          ),
          cloud_key: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/product-offerings/:id',
    describeRoute({
      description: 'Get a single products-offering by id.',
      operationId: 'product_offerings_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProductOfferingSchema)) },
          },
          description: 'Polymorphic Product Offering',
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
      tags: ['product-offerings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ description: '' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
