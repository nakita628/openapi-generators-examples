import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreatePrivateWirelessGatewayResponseResponse,
  DeletePrivateWirelessGatewayResponseResponse,
  GenericErrorResponseResponse,
  GetAllPrivateWirelessGatewaysResponseResponse,
  GetPrivateWirelessGatewayResponseResponse,
  ResourceNotFoundResponse,
  UnprocessableEntityResponse,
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

export const privateWirelessGatewaysHandler = new Hono()
  .get(
    '/private_wireless_gateways',
    describeRoute({
      description: 'Get all Private Wireless Gateways belonging to the user.',
      operationId: 'getPrivateWirelessGateways',
      responses: {
        '200': GetAllPrivateWirelessGatewaysResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Get all Private Wireless Gateways',
      tags: ['Private Wireless Gateways'],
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
          'filter[name]': Type.Optional(Type.String()),
          'filter[ip_range]': Type.Optional(Type.String()),
          'filter[region_code]': Type.Optional(Type.String()),
          'filter[created_at]': Type.Optional(Type.String()),
          'filter[updated_at]': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/private_wireless_gateways',
    describeRoute({
      description:
        'Asynchronously create a Private Wireless Gateway for SIM cards for a previously created network.',
      operationId: 'createPrivateWirelessGateway',
      responses: {
        '202': CreatePrivateWirelessGatewayResponseResponse,
        '422': UnprocessableEntityResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Create a Private Wireless Gateway',
      tags: ['Private Wireless Gateways'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({
            description: 'The private wireless gateway name.',
            examples: ['My private wireless gateway'],
          }),
          network_id: Type.String({
            format: 'uuid',
            description: 'The identification of the related network resource.',
            examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/private_wireless_gateways/:id',
    describeRoute({
      description: 'Retrieve information about a Private Wireless Gateway.',
      operationId: 'getPrivateWirelessGateway',
      responses: {
        '200': GetPrivateWirelessGatewayResponseResponse,
        '404': ResourceNotFoundResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Get a Private Wireless Gateway',
      tags: ['Private Wireless Gateways'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid', examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/private_wireless_gateways/:id',
    describeRoute({
      description: 'Deletes the Private Wireless Gateway.',
      operationId: 'deletePrivateWirelessGateway',
      responses: {
        '200': DeletePrivateWirelessGatewayResponseResponse,
        '404': ResourceNotFoundResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Delete a Private Wireless Gateway',
      tags: ['Private Wireless Gateways'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid', examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
