import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            schema: resolver(GetTemporaryGluePartitionCredentialsResponseSchema),
          },
        },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '482': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
      },
      '483': {
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
      },
      '484': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '485': {
        description: 'PermissionTypeMismatchException',
        content: {
          'application/json': { schema: resolver(PermissionTypeMismatchExceptionSchema) },
        },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  validator(
    'json',
    z.object({
      TableArn: z.string().meta({ description: "The ARN of the partitions' table." }),
      Partition: z
        .object({
          Values: z
            .intersection(
              ValueStringListSchema,
              z.any().meta({ description: 'The list of partition values.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Contains a list of values defining partitions.' }),
      Permissions: z
        .array(PermissionSchema)
        .meta({
          description:
            'Filters the request based on the user having been granted a list of specified permissions on the requested resource(s).',
        })
        .exactOptional(),
      DurationSeconds: z
        .int()
        .min(900)
        .max(43200)
        .meta({
          description:
            'The time period, between 900 and 21,600 seconds, for the timeout of the temporary credentials.',
        })
        .exactOptional(),
      AuditContext: z
        .object({
          AdditionalAuditContext: z
            .intersection(
              AuditContextStringSchema,
              z
                .any()
                .meta({
                  description:
                    "The filter engine can populate the 'AdditionalAuditContext' information with the request ID for you to track. This information will be displayed in CloudTrail log in your account.",
                }),
            )
            .exactOptional(),
        })
        .meta({
          description: 'A structure used to include auditing information on the privileged API. ',
        })
        .exactOptional(),
      SupportedPermissionTypes: z
        .array(PermissionTypeSchema)
        .min(1)
        .max(255)
        .meta({
          description:
            'A list of supported permission types for the partition. Valid values are <code>COLUMN_PERMISSION</code> and <code>CELL_FILTER_PERMISSION</code>.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
