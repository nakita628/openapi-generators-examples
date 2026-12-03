import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  GenericErrorResponseResponse,
  SearchMobileOperatorNetworksResponseResponse,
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

export const mobileOperatorNetworksHandler = new Hono().get(
  '/mobile_operator_networks',
  describeRoute({
    description:
      "Telnyx has a set of GSM mobile operators partners that are available through our mobile network roaming. This resource is entirely managed by Telnyx and may change over time. That means that this resource won't allow any write operations for it. Still, it's available so it can be used as a support resource that can be related to other resources or become a configuration option.",
    operationId: 'MobileOperatorNetworksGet',
    responses: {
      '200': SearchMobileOperatorNetworksResponseResponse,
      default: GenericErrorResponseResponse,
    },
    summary: 'List mobile operator networks',
    tags: ['Mobile Operator Networks'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        'page[number]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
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
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'filter[name][starts_with]': Type.Optional(Type.String({ examples: ['AT'] })),
        'filter[name][contains]': Type.Optional(Type.String({ examples: ['T&T'] })),
        'filter[name][ends_with]': Type.Optional(Type.String({ examples: ['T'] })),
        'filter[country_code]': Type.Optional(Type.String({ examples: ['US'] })),
        'filter[mcc]': Type.Optional(Type.String({ examples: ['310'] })),
        'filter[mnc]': Type.Optional(Type.String({ examples: ['410'] })),
        'filter[tadig]': Type.Optional(Type.String({ examples: ['USACG'] })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
