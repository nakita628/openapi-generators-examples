import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  HsmClientCertificateNotFoundFaultSchema,
  InvalidHsmClientCertificateStateFaultSchema,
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

export const actionDeleteHsmClientCertificateHandler = new Hono()
  .get(
    '/#Action=DeleteHsmClientCertificate',
    describeRoute({
      operationId: 'GET_DeleteHsmClientCertificate',
      description: 'Deletes the specified HSM client certificate.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidHsmClientCertificateStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidHsmClientCertificateStateFaultSchema)),
            },
          },
        },
        '481': {
          description: 'HsmClientCertificateNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(HsmClientCertificateNotFoundFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          HsmClientCertificateIdentifier: Type.String({ maxLength: 2147483647 }),
          Action: Type.Literal('DeleteHsmClientCertificate'),
          Version: Type.Literal('2012-12-01'),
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
    '/#Action=DeleteHsmClientCertificate',
    describeRoute({
      operationId: 'POST_DeleteHsmClientCertificate',
      description: 'Deletes the specified HSM client certificate.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidHsmClientCertificateStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidHsmClientCertificateStateFaultSchema)),
            },
          },
        },
        '481': {
          description: 'HsmClientCertificateNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(HsmClientCertificateNotFoundFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('DeleteHsmClientCertificate'),
          Version: Type.Literal('2012-12-01'),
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
