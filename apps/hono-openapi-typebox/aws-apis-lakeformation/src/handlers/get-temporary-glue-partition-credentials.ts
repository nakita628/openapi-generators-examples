import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EntityNotFoundExceptionSchema,
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  OperationTimeoutExceptionSchema,
  AccessDeniedExceptionSchema,
  GetTemporaryGluePartitionCredentialsResponseSchema,
  ValueStringListSchema,
  PermissionSchema,
  AuditContextStringSchema,
  PermissionTypeSchema,
  PermissionTypeMismatchExceptionSchema,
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

export const getTemporaryGluePartitionCredentialsHandler = new Hono().post(
  '/GetTemporaryGluePartitionCredentials',
  describeRoute({
    operationId: 'GetTemporaryGluePartitionCredentials',
    description:
      'This API is identical to <code>GetTemporaryTableCredentials</code> except that this is used when the target Data Catalog resource is of type Partition. Lake Formation restricts the permission of the vended credentials with the same scope down policy which restricts access to a single Amazon S3 prefix.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(GetTemporaryGluePartitionCredentialsResponseSchema),
            ),
          },
        },
      },
      '480': {
        description: 'InvalidInputException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidInputExceptionSchema)) },
        },
      },
      '481': {
        description: 'InternalServiceException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'OperationTimeoutException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OperationTimeoutExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'EntityNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EntityNotFoundExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'AccessDeniedException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)) },
        },
      },
      '485': {
        description: 'PermissionTypeMismatchException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(PermissionTypeMismatchExceptionSchema)),
          },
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
        TableArn: Type.String({ description: "The ARN of the partitions' table." }),
        Partition: Type.Object(
          {
            Values: Type.Optional(
              Type.Intersect([
                ValueStringListSchema,
                Type.Any({ description: 'The list of partition values.' }),
              ]),
            ),
          },
          { description: 'Contains a list of values defining partitions.' },
        ),
        Permissions: Type.Optional(
          Type.Array(PermissionSchema, {
            description:
              'Filters the request based on the user having been granted a list of specified permissions on the requested resource(s).',
          }),
        ),
        DurationSeconds: Type.Optional(
          Type.Integer({
            minimum: 900,
            maximum: 43200,
            description:
              'The time period, between 900 and 21,600 seconds, for the timeout of the temporary credentials.',
          }),
        ),
        AuditContext: Type.Optional(
          Type.Object(
            {
              AdditionalAuditContext: Type.Optional(
                Type.Intersect([
                  AuditContextStringSchema,
                  Type.Any({
                    description:
                      "The filter engine can populate the 'AdditionalAuditContext' information with the request ID for you to track. This information will be displayed in CloudTrail log in your account.",
                  }),
                ]),
              ),
            },
            {
              description:
                'A structure used to include auditing information on the privileged API. ',
            },
          ),
        ),
        SupportedPermissionTypes: Type.Array(PermissionTypeSchema, {
          minItems: 1,
          maxItems: 255,
          description:
            'A list of supported permission types for the partition. Valid values are <code>COLUMN_PERMISSION</code> and <code>CELL_FILTER_PERMISSION</code>.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
