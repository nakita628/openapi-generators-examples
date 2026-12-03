import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UninitializedAccountExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
  TagValueSchema,
  AccessDeniedExceptionSchema,
  ReplicationConfigurationTemplateSchema,
  SecurityGroupIDSchema,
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

export const updateReplicationConfigurationTemplateHandler = new Hono().post(
  '/UpdateReplicationConfigurationTemplate',
  describeRoute({
    operationId: 'UpdateReplicationConfigurationTemplate',
    description: 'Updates multiple ReplicationConfigurationTemplates by ID.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ReplicationConfigurationTemplateSchema)),
          },
        },
      },
      '480': {
        description: 'UninitializedAccountException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UninitializedAccountExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ValidationException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
        },
      },
      '483': {
        description: 'AccessDeniedException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)) },
        },
      },
    },
  }),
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
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        arn: Type.Optional(
          Type.String({
            minLength: 20,
            maxLength: 2048,
            description: 'Update replication configuration template ARN request.',
          }),
        ),
        associateDefaultSecurityGroup: Type.Optional(
          Type.Boolean({
            description:
              'Update replication configuration template associate default Application Migration Service Security group request.',
          }),
        ),
        bandwidthThrottling: Type.Optional(
          Type.Integer({
            minimum: 0,
            description: 'Update replication configuration template bandwidth throttling request.',
          }),
        ),
        createPublicIP: Type.Optional(
          Type.Boolean({
            description: 'Update replication configuration template create Public IP request.',
          }),
        ),
        dataPlaneRouting: Type.Optional(
          Type.Union([Type.Literal('PRIVATE_IP'), Type.Literal('PUBLIC_IP')], {
            description: 'Update replication configuration template data plane routing request.',
          }),
        ),
        defaultLargeStagingDiskType: Type.Optional(
          Type.Union([Type.Literal('GP2'), Type.Literal('ST1'), Type.Literal('GP3')], {
            description:
              'Update replication configuration template use default large Staging Disk type request.',
          }),
        ),
        ebsEncryption: Type.Optional(
          Type.Union([Type.Literal('DEFAULT'), Type.Literal('CUSTOM')], {
            description: 'Update replication configuration template EBS encryption request.',
          }),
        ),
        ebsEncryptionKeyArn: Type.Optional(
          Type.String({
            minLength: 20,
            maxLength: 2048,
            description:
              'Update replication configuration template EBS encryption key ARN request.',
          }),
        ),
        replicationConfigurationTemplateID: Type.String({
          pattern: '^rct-[0-9a-zA-Z]{17}$',
          minLength: 21,
          maxLength: 21,
          description: 'Update replication configuration template template ID request.',
        }),
        replicationServerInstanceType: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 255,
            description:
              'Update replication configuration template Replication Server instance type request.',
          }),
        ),
        replicationServersSecurityGroupsIDs: Type.Optional(
          Type.Array(SecurityGroupIDSchema, {
            minItems: 0,
            maxItems: 32,
            description:
              'Update replication configuration template Replication Server Security groups IDs request.',
          }),
        ),
        stagingAreaSubnetId: Type.Optional(
          Type.String({
            pattern: '^subnet-[0-9a-fA-F]{8,}$',
            minLength: 0,
            maxLength: 255,
            description:
              'Update replication configuration template Staging Area subnet ID request.',
          }),
        ),
        stagingAreaTags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            description: 'Update replication configuration template Staging Area Tags request.',
          }),
        ),
        useDedicatedReplicationServer: Type.Optional(
          Type.Boolean({
            description:
              'Update replication configuration template use dedicated Replication Server request.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
