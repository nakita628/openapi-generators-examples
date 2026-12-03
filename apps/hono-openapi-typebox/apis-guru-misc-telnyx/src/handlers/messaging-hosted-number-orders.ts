import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateMessagingHostedNumberOrderRequestSchema,
  UploadFileMessagingHostedNumberOrderRequestSchema,
  GenericErrorResponseResponse,
  ListMessagingHostedNumberOrdersResponseResponse,
  MessagingHostedNumberOrderResponseResponse,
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

export const messagingHostedNumberOrdersHandler = new Hono()
  .get(
    '/messaging_hosted_number_orders',
    describeRoute({
      operationId: 'listMessagingHostedNumberOrder',
      responses: {
        '200': ListMessagingHostedNumberOrdersResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'List messaging hosted number orders',
      tags: ['Messaging Hosted Number'],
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging_hosted_number_orders',
    describeRoute({
      operationId: 'createMessagingHostedNumberOrder',
      responses: {
        '200': MessagingHostedNumberOrderResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Create a messaging hosted number order',
      tags: ['Messaging Hosted Number'],
    }),
    validator('json', toStandardSchemaV1(CreateMessagingHostedNumberOrderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging_hosted_number_orders/:id',
    describeRoute({
      operationId: 'retrieveMessagingHostedNumberOrder',
      responses: {
        '200': MessagingHostedNumberOrderResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Retrieve a messaging hosted number order',
      tags: ['Messaging Hosted Number'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging_hosted_number_orders/:id/actions/file_upload',
    describeRoute({
      operationId: 'uploadFileMessagingHostedNumberOrder',
      responses: {
        '200': MessagingHostedNumberOrderResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Upload file required for a messaging hosted number order',
      tags: ['Messaging Hosted Number'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('form', toStandardSchemaV1(UploadFileMessagingHostedNumberOrderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
