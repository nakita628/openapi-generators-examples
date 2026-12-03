import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ConnectProtocolVersionSchema,
  ConnectErrorSchema,
  IngesterV1BlockMetadataRequestSchema,
  IngesterV1BlockMetadataResponseSchema,
  IngesterV1GetBlockStatsRequestSchema,
  IngesterV1GetBlockStatsResponseSchema,
  IngesterV1ProfileTypesRequestSchema,
  IngesterV1ProfileTypesResponseSchema,
  IngesterV1SeriesRequestSchema,
  IngesterV1SeriesResponseSchema,
  TypesV1LabelNamesRequestSchema,
  TypesV1LabelNamesResponseSchema,
  TypesV1LabelValuesRequestSchema,
  TypesV1LabelValuesResponseSchema,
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

export const storegatewayV1StoreGatewayServiceHandler = new Hono()
  .post(
    '/storegateway.v1.StoreGatewayService/BlockMetadata',
    describeRoute({
      tags: ['storegateway.v1.StoreGatewayService'],
      summary: 'BlockMetadata',
      operationId: 'storegateway.v1.StoreGatewayService.BlockMetadata',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IngesterV1BlockMetadataResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'connect-protocol-version': ConnectProtocolVersionSchema,
          'connect-timeout-ms': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(IngesterV1BlockMetadataRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/storegateway.v1.StoreGatewayService/GetBlockStats',
    describeRoute({
      tags: ['storegateway.v1.StoreGatewayService'],
      summary: 'GetBlockStats',
      operationId: 'storegateway.v1.StoreGatewayService.GetBlockStats',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IngesterV1GetBlockStatsResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'connect-protocol-version': ConnectProtocolVersionSchema,
          'connect-timeout-ms': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(IngesterV1GetBlockStatsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/storegateway.v1.StoreGatewayService/LabelNames',
    describeRoute({
      tags: ['storegateway.v1.StoreGatewayService'],
      summary: 'LabelNames',
      operationId: 'storegateway.v1.StoreGatewayService.LabelNames',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TypesV1LabelNamesResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'connect-protocol-version': ConnectProtocolVersionSchema,
          'connect-timeout-ms': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(TypesV1LabelNamesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/storegateway.v1.StoreGatewayService/LabelValues',
    describeRoute({
      tags: ['storegateway.v1.StoreGatewayService'],
      summary: 'LabelValues',
      operationId: 'storegateway.v1.StoreGatewayService.LabelValues',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TypesV1LabelValuesResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'connect-protocol-version': ConnectProtocolVersionSchema,
          'connect-timeout-ms': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(TypesV1LabelValuesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/storegateway.v1.StoreGatewayService/ProfileTypes',
    describeRoute({
      tags: ['storegateway.v1.StoreGatewayService'],
      summary:
        'Deprecated: ProfileType call is deprecated in the store components  TODO: Remove this call in release v1.4',
      description:
        'Deprecated: ProfileType call is deprecated in the store components\n TODO: Remove this call in release v1.4',
      operationId: 'storegateway.v1.StoreGatewayService.ProfileTypes',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IngesterV1ProfileTypesResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'connect-protocol-version': ConnectProtocolVersionSchema,
          'connect-timeout-ms': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(IngesterV1ProfileTypesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/storegateway.v1.StoreGatewayService/Series',
    describeRoute({
      tags: ['storegateway.v1.StoreGatewayService'],
      summary: 'Series',
      operationId: 'storegateway.v1.StoreGatewayService.Series',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IngesterV1SeriesResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'connect-protocol-version': ConnectProtocolVersionSchema,
          'connect-timeout-ms': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(IngesterV1SeriesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
