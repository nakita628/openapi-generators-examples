import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ConfigurationSetDoesNotExistExceptionSchema,
  TlsPolicySchema,
  PutConfigurationSetDeliveryOptionsResponseSchema,
  InvalidDeliveryOptionsExceptionSchema,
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

export const actionPutConfigurationSetDeliveryOptionsHandler = new Hono()
  .get(
    '/#Action=PutConfigurationSetDeliveryOptions',
    describeRoute({
      operationId: 'GET_PutConfigurationSetDeliveryOptions',
      description: 'Adds or updates the delivery options for a configuration set.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(PutConfigurationSetDeliveryOptionsResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'ConfigurationSetDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ConfigurationSetDoesNotExistExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidDeliveryOptionsException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidDeliveryOptionsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ConfigurationSetName: Type.String(),
          DeliveryOptions: Type.Optional(
            Type.Object(
              {
                TlsPolicy: Type.Optional(
                  Type.Intersect([
                    TlsPolicySchema,
                    Type.Any({
                      description:
                        "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
                    }),
                  ]),
                ),
              },
              {
                description:
                  'Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS).',
              },
            ),
          ),
          Action: Type.Literal('PutConfigurationSetDeliveryOptions'),
          Version: Type.Literal('2010-12-01'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=PutConfigurationSetDeliveryOptions',
    describeRoute({
      operationId: 'POST_PutConfigurationSetDeliveryOptions',
      description: 'Adds or updates the delivery options for a configuration set.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(PutConfigurationSetDeliveryOptionsResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'ConfigurationSetDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ConfigurationSetDoesNotExistExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidDeliveryOptionsException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidDeliveryOptionsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('PutConfigurationSetDeliveryOptions'),
          Version: Type.Literal('2010-12-01'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
