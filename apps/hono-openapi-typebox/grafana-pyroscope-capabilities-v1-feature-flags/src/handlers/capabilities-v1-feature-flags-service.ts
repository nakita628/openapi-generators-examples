import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CapabilitiesV1GetFeatureFlagsRequestSchema,
  CapabilitiesV1GetFeatureFlagsResponseSchema,
  ConnectProtocolVersionSchema,
  ConnectErrorSchema,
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

export const capabilitiesV1FeatureFlagsServiceHandler = new Hono().post(
  '/capabilities.v1.FeatureFlagsService/GetFeatureFlags',
  describeRoute({
    tags: ['capabilities.v1.FeatureFlagsService'],
    summary: 'Retrieve feature flags that are enabled for a particular tenant',
    description: 'Retrieve feature flags that are enabled for a particular tenant',
    operationId: 'capabilities.v1.FeatureFlagsService.GetFeatureFlags',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CapabilitiesV1GetFeatureFlagsResponseSchema)),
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
  validator('json', toStandardSchemaV1(CapabilitiesV1GetFeatureFlagsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
