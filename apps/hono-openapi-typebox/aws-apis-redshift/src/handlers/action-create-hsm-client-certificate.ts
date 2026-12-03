import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TagSchema,
  TagLimitExceededFaultSchema,
  InvalidTagFaultSchema,
  CreateHsmClientCertificateResultSchema,
  HsmClientCertificateAlreadyExistsFaultSchema,
  HsmClientCertificateQuotaExceededFaultSchema,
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

export const actionCreateHsmClientCertificateHandler = new Hono()
  .get(
    '/#Action=CreateHsmClientCertificate',
    describeRoute({
      operationId: 'GET_CreateHsmClientCertificate',
      description:
        '<p>Creates an HSM client certificate that an Amazon Redshift cluster will use to connect to the client\'s HSM in order to store and retrieve the keys used to encrypt the cluster databases.</p> <p>The command returns a public key, which you must store in the HSM. In addition to creating the HSM certificate, you must create an Amazon Redshift HSM configuration that provides a cluster the information needed to store and use encryption keys in the HSM. For more information, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-db-encryption.html#working-with-HSM">Hardware Security Modules</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CreateHsmClientCertificateResultSchema)),
            },
          },
        },
        '480': {
          description: 'HsmClientCertificateAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(HsmClientCertificateAlreadyExistsFaultSchema)),
            },
          },
        },
        '481': {
          description: 'HsmClientCertificateQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(HsmClientCertificateQuotaExceededFaultSchema)),
            },
          },
        },
        '482': {
          description: 'TagLimitExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TagLimitExceededFaultSchema)) },
          },
        },
        '483': {
          description: 'InvalidTagFault',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(InvalidTagFaultSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          HsmClientCertificateIdentifier: Type.String({ maxLength: 2147483647 }),
          Tags: Type.Optional(Type.Array(Type.Intersect([TagSchema, Type.Any()]))),
          Action: Type.Literal('CreateHsmClientCertificate'),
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
    '/#Action=CreateHsmClientCertificate',
    describeRoute({
      operationId: 'POST_CreateHsmClientCertificate',
      description:
        '<p>Creates an HSM client certificate that an Amazon Redshift cluster will use to connect to the client\'s HSM in order to store and retrieve the keys used to encrypt the cluster databases.</p> <p>The command returns a public key, which you must store in the HSM. In addition to creating the HSM certificate, you must create an Amazon Redshift HSM configuration that provides a cluster the information needed to store and use encryption keys in the HSM. For more information, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-db-encryption.html#working-with-HSM">Hardware Security Modules</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CreateHsmClientCertificateResultSchema)),
            },
          },
        },
        '480': {
          description: 'HsmClientCertificateAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(HsmClientCertificateAlreadyExistsFaultSchema)),
            },
          },
        },
        '481': {
          description: 'HsmClientCertificateQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(HsmClientCertificateQuotaExceededFaultSchema)),
            },
          },
        },
        '482': {
          description: 'TagLimitExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TagLimitExceededFaultSchema)) },
          },
        },
        '483': {
          description: 'InvalidTagFault',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(InvalidTagFaultSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('CreateHsmClientCertificate'),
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
