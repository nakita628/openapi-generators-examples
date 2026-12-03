import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TagSchema,
  TagLimitExceededFaultSchema,
  InvalidTagFaultSchema,
  CreateHsmConfigurationResultSchema,
  HsmConfigurationAlreadyExistsFaultSchema,
  HsmConfigurationQuotaExceededFaultSchema,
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

export const actionCreateHsmConfigurationHandler = new Hono()
  .get(
    '/#Action=CreateHsmConfiguration',
    describeRoute({
      operationId: 'GET_CreateHsmConfiguration',
      description:
        '<p>Creates an HSM configuration that contains the information required by an Amazon Redshift cluster to store and use database encryption keys in a Hardware Security Module (HSM). After creating the HSM configuration, you can specify it as a parameter when creating a cluster. The cluster will then store its encryption keys in the HSM.</p> <p>In addition to creating an HSM configuration, you must also create an HSM client certificate. For more information, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-HSM.html">Hardware Security Modules</a> in the Amazon Redshift Cluster Management Guide.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CreateHsmConfigurationResultSchema)),
            },
          },
        },
        '480': {
          description: 'HsmConfigurationAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(HsmConfigurationAlreadyExistsFaultSchema)),
            },
          },
        },
        '481': {
          description: 'HsmConfigurationQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(HsmConfigurationQuotaExceededFaultSchema)),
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
          HsmConfigurationIdentifier: Type.String({ maxLength: 2147483647 }),
          Description: Type.String({ maxLength: 2147483647 }),
          HsmIpAddress: Type.String({ maxLength: 2147483647 }),
          HsmPartitionName: Type.String({ maxLength: 2147483647 }),
          HsmPartitionPassword: Type.String({ maxLength: 2147483647 }),
          HsmServerPublicCertificate: Type.String({ maxLength: 2147483647 }),
          Tags: Type.Optional(Type.Array(Type.Intersect([TagSchema, Type.Any()]))),
          Action: Type.Literal('CreateHsmConfiguration'),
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
    '/#Action=CreateHsmConfiguration',
    describeRoute({
      operationId: 'POST_CreateHsmConfiguration',
      description:
        '<p>Creates an HSM configuration that contains the information required by an Amazon Redshift cluster to store and use database encryption keys in a Hardware Security Module (HSM). After creating the HSM configuration, you can specify it as a parameter when creating a cluster. The cluster will then store its encryption keys in the HSM.</p> <p>In addition to creating an HSM configuration, you must also create an HSM client certificate. For more information, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-HSM.html">Hardware Security Modules</a> in the Amazon Redshift Cluster Management Guide.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CreateHsmConfigurationResultSchema)),
            },
          },
        },
        '480': {
          description: 'HsmConfigurationAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(HsmConfigurationAlreadyExistsFaultSchema)),
            },
          },
        },
        '481': {
          description: 'HsmConfigurationQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(HsmConfigurationQuotaExceededFaultSchema)),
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
          Action: Type.Literal('CreateHsmConfiguration'),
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
