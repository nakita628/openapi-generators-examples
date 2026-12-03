import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  EntityNotFoundExceptionSchema,
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  OperationTimeoutExceptionSchema,
  AccessDeniedExceptionSchema,
  PermissionSchema,
  AuditContextStringSchema,
  PermissionTypeSchema,
  PermissionTypeMismatchExceptionSchema,
  GetTemporaryGlueTableCredentialsResponseSchema,
} from '../components'

export const getTemporaryGlueTableCredentialsHandler = new Hono().post(
  '/GetTemporaryGlueTableCredentials',
  describeRoute({
    operationId: 'GetTemporaryGlueTableCredentials',
    description:
      'Allows a caller in a secure environment to assume a role with permission to access Amazon S3. In order to vend such credentials, Lake Formation assumes the role associated with a registered location, for example an Amazon S3 bucket, with a scope down policy which restricts the access to a single prefix.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(GetTemporaryGlueTableCredentialsResponseSchema) },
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
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.object({
      TableArn: v.pipe(
        v.string(),
        v.description(
          'The ARN identifying a table in the Data Catalog for the temporary credentials request.',
        ),
      ),
      Permissions: v.optional(
        v.pipe(
          v.array(PermissionSchema),
          v.description(
            'Filters the request based on the user having been granted a list of specified permissions on the requested resource(s).',
          ),
        ),
      ),
      DurationSeconds: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(900), v.maxValue(43200)),
          v.description(
            'The time period, between 900 and 21,600 seconds, for the timeout of the temporary credentials.',
          ),
        ),
      ),
      AuditContext: v.optional(
        v.pipe(
          v.partial(
            v.object({
              AdditionalAuditContext: v.intersect([
                AuditContextStringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "The filter engine can populate the 'AdditionalAuditContext' information with the request ID for you to track. This information will be displayed in CloudTrail log in your account.",
                  ),
                ),
              ]),
            }),
          ),
          v.description('A structure used to include auditing information on the privileged API. '),
        ),
      ),
      SupportedPermissionTypes: v.pipe(
        v.pipe(v.array(PermissionTypeSchema), v.minLength(1), v.maxLength(255)),
        v.description(
          'A list of supported permission types for the table. Valid values are <code>COLUMN_PERMISSION</code> and <code>CELL_FILTER_PERMISSION</code>.',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
