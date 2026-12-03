import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ResourceNotFoundExceptionSchema,
  InvalidRequestExceptionSchema,
  ThrottlingExceptionSchema,
  InternalFailureExceptionSchema,
  LimitExceededExceptionSchema,
  CancelAuditMitigationActionsTaskResponseSchema,
  CancelAuditTaskResponseSchema,
  CreateAuditSuppressionResponseSchema,
  CertificateIdSchema,
  CognitoIdentityPoolIdSchema,
  ClientIdSchema,
  PolicyVersionIdentifierSchema,
  AwsAccountIdSchema,
  RoleArnSchema,
  RoleAliasArnSchema,
  IssuerCertificateIdentifierSchema,
  CertificateArnSchema,
  ResourceAlreadyExistsExceptionSchema,
  TagSchema,
  CreateScheduledAuditResponseSchema,
  AuditCheckNameSchema,
  DeleteAccountAuditConfigurationResponseSchema,
  DeleteAuditSuppressionResponseSchema,
  DeleteScheduledAuditResponseSchema,
  DescribeAccountAuditConfigurationResponseSchema,
  DescribeAuditFindingResponseSchema,
  DescribeAuditMitigationActionsTaskResponseSchema,
  DescribeAuditSuppressionResponseSchema,
  DescribeAuditTaskResponseSchema,
  DescribeScheduledAuditResponseSchema,
  ListAuditFindingsResponseSchema,
  ListAuditMitigationActionsExecutionsResponseSchema,
  ListAuditMitigationActionsTasksResponseSchema,
  ListAuditSuppressionsResponseSchema,
  ListAuditTasksResponseSchema,
  ListRelatedResourcesForAuditFindingResponseSchema,
  ListScheduledAuditsResponseSchema,
  StartAuditMitigationActionsTaskResponseSchema,
  AuditTaskIdSchema,
  FindingIdsSchema,
  AuditCheckToReasonCodeFilterSchema,
  MitigationActionNameListSchema,
  TaskAlreadyExistsExceptionSchema,
  StartOnDemandAuditTaskResponseSchema,
  UpdateAccountAuditConfigurationResponseSchema,
  AuditNotificationTargetSchema,
  AuditCheckConfigurationSchema,
  UpdateAuditSuppressionResponseSchema,
  UpdateScheduledAuditResponseSchema,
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

export const auditHandler = new Hono()
  .put(
    '/audit/mitigationactions/tasks/:taskId/cancel',
    describeRoute({
      operationId: 'CancelAuditMitigationActionsTask',
      description:
        '<p>Cancels a mitigation action task that is in progress. If the task is not in progress, an InvalidRequestException occurs.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CancelAuditMitigationActionsTask</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CancelAuditMitigationActionsTaskResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          taskId: Type.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 128 }),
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
  .put(
    '/audit/tasks/:taskId/cancel',
    describeRoute({
      operationId: 'CancelAuditTask',
      description:
        '<p>Cancels an audit that is in progress. The audit can be either scheduled or on demand. If the audit isn\'t in progress, an "InvalidRequestException" occurs.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CancelAuditTask</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CancelAuditTaskResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          taskId: Type.String({ pattern: '[a-zA-Z0-9\\-]+', minLength: 1, maxLength: 40 }),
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
    '/audit/suppressions/create',
    describeRoute({
      operationId: 'CreateAuditSuppression',
      description:
        '<p> Creates a Device Defender audit suppression. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateAuditSuppression</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateAuditSuppressionResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ResourceAlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceAlreadyExistsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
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
          checkName: Type.String({
            description:
              'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
          }),
          resourceIdentifier: Type.Object(
            {
              deviceCertificateId: Type.Optional(
                Type.Intersect([
                  CertificateIdSchema,
                  Type.Any({ description: 'The ID of the certificate attached to the resource.' }),
                ]),
              ),
              caCertificateId: Type.Optional(
                Type.Intersect([
                  CertificateIdSchema,
                  Type.Any({
                    description: 'The ID of the CA certificate used to authorize the certificate.',
                  }),
                ]),
              ),
              cognitoIdentityPoolId: Type.Optional(
                Type.Intersect([
                  CognitoIdentityPoolIdSchema,
                  Type.Any({ description: 'The ID of the Amazon Cognito identity pool.' }),
                ]),
              ),
              clientId: Type.Optional(
                Type.Intersect([ClientIdSchema, Type.Any({ description: 'The client ID.' })]),
              ),
              policyVersionIdentifier: Type.Optional(
                Type.Intersect([
                  PolicyVersionIdentifierSchema,
                  Type.Any({
                    description: 'The version of the policy associated with the resource.',
                  }),
                ]),
              ),
              account: Type.Optional(
                Type.Intersect([
                  AwsAccountIdSchema,
                  Type.Any({ description: 'The account with which the resource is associated.' }),
                ]),
              ),
              iamRoleArn: Type.Optional(
                Type.Intersect([
                  RoleArnSchema,
                  Type.Any({
                    description: 'The ARN of the IAM role that has overly permissive actions.',
                  }),
                ]),
              ),
              roleAliasArn: Type.Optional(
                Type.Intersect([
                  RoleAliasArnSchema,
                  Type.Any({
                    description: 'The ARN of the role alias that has overly permissive actions.',
                  }),
                ]),
              ),
              issuerCertificateIdentifier: Type.Optional(
                Type.Intersect([
                  IssuerCertificateIdentifierSchema,
                  Type.Any({ description: 'The issuer certificate identifier.' }),
                ]),
              ),
              deviceCertificateArn: Type.Optional(
                Type.Intersect([
                  CertificateArnSchema,
                  Type.Any({ description: 'The ARN of the identified device certificate.' }),
                ]),
              ),
            },
            { description: 'Information that identifies the noncompliant resource.' },
          ),
          expirationDate: Type.Optional(
            Type.String({
              format: 'date-time',
              description: ' The epoch timestamp in seconds at which this suppression expires. ',
            }),
          ),
          suppressIndefinitely: Type.Optional(
            Type.Boolean({
              description: ' Indicates whether a suppression should exist indefinitely or not. ',
            }),
          ),
          description: Type.Optional(
            Type.String({
              pattern: '[\\p{Graph}\\x20]*',
              maxLength: 1000,
              description: ' The description of the audit suppression. ',
            }),
          ),
          clientRequestToken: Type.String({
            pattern: '^[a-zA-Z0-9-_]+$',
            minLength: 1,
            maxLength: 64,
            description:
              ' Each audit supression must have a unique client request token. If you try to create a new audit suppression with the same token as one that already exists, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audit/scheduledaudits/:scheduledAuditName',
    describeRoute({
      operationId: 'DescribeScheduledAudit',
      description:
        '<p>Gets information about a scheduled audit.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeScheduledAudit</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeScheduledAuditResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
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
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          scheduledAuditName: Type.String({
            pattern: '[a-zA-Z0-9_-]+',
            minLength: 1,
            maxLength: 128,
          }),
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
    '/audit/scheduledaudits/:scheduledAuditName',
    describeRoute({
      operationId: 'CreateScheduledAudit',
      description:
        '<p>Creates a scheduled audit that is run at a specified time interval.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateScheduledAudit</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateScheduledAuditResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ResourceAlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceAlreadyExistsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          scheduledAuditName: Type.String({
            pattern: '[a-zA-Z0-9_-]+',
            minLength: 1,
            maxLength: 128,
          }),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          frequency: Type.Union(
            [
              Type.Literal('DAILY'),
              Type.Literal('WEEKLY'),
              Type.Literal('BIWEEKLY'),
              Type.Literal('MONTHLY'),
            ],
            {
              description:
                'How often the scheduled audit takes place, either <code>DAILY</code>, <code>WEEKLY</code>, <code>BIWEEKLY</code> or <code>MONTHLY</code>. The start time of each audit is determined by the system.',
            },
          ),
          dayOfMonth: Type.Optional(
            Type.String({
              pattern: '^([1-9]|[12][0-9]|3[01])$|^LAST$',
              description:
                'The day of the month on which the scheduled audit takes place. This can be "1" through "31" or "LAST". This field is required if the "frequency" parameter is set to <code>MONTHLY</code>. If days 29 to 31 are specified, and the month doesn\'t have that many days, the audit takes place on the <code>LAST</code> day of the month.',
            }),
          ),
          dayOfWeek: Type.Optional(
            Type.Union(
              [
                Type.Literal('SUN'),
                Type.Literal('MON'),
                Type.Literal('TUE'),
                Type.Literal('WED'),
                Type.Literal('THU'),
                Type.Literal('FRI'),
                Type.Literal('SAT'),
              ],
              {
                description:
                  'The day of the week on which the scheduled audit takes place, either <code>SUN</code>, <code>MON</code>, <code>TUE</code>, <code>WED</code>, <code>THU</code>, <code>FRI</code>, or <code>SAT</code>. This field is required if the <code>frequency</code> parameter is set to <code>WEEKLY</code> or <code>BIWEEKLY</code>.',
              },
            ),
          ),
          targetCheckNames: Type.Array(AuditCheckNameSchema, {
            description:
              'Which checks are performed during the scheduled audit. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
          }),
          tags: Type.Optional(
            Type.Array(TagSchema, {
              description: 'Metadata that can be used to manage the scheduled audit.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/audit/scheduledaudits/:scheduledAuditName',
    describeRoute({
      operationId: 'DeleteScheduledAudit',
      description:
        '<p>Deletes a scheduled audit.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteScheduledAudit</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteScheduledAuditResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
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
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          scheduledAuditName: Type.String({
            pattern: '[a-zA-Z0-9_-]+',
            minLength: 1,
            maxLength: 128,
          }),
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
  .patch(
    '/audit/scheduledaudits/:scheduledAuditName',
    describeRoute({
      operationId: 'UpdateScheduledAudit',
      description:
        '<p>Updates a scheduled audit, including which checks are performed and how often the audit takes place.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateScheduledAudit</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateScheduledAuditResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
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
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          scheduledAuditName: Type.String({
            pattern: '[a-zA-Z0-9_-]+',
            minLength: 1,
            maxLength: 128,
          }),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          frequency: Type.Optional(
            Type.Union(
              [
                Type.Literal('DAILY'),
                Type.Literal('WEEKLY'),
                Type.Literal('BIWEEKLY'),
                Type.Literal('MONTHLY'),
              ],
              {
                description:
                  'How often the scheduled audit takes place, either <code>DAILY</code>, <code>WEEKLY</code>, <code>BIWEEKLY</code>, or <code>MONTHLY</code>. The start time of each audit is determined by the system.',
              },
            ),
          ),
          dayOfMonth: Type.Optional(
            Type.String({
              pattern: '^([1-9]|[12][0-9]|3[01])$|^LAST$',
              description:
                'The day of the month on which the scheduled audit takes place. This can be <code>1</code> through <code>31</code> or <code>LAST</code>. This field is required if the <code>frequency</code> parameter is set to <code>MONTHLY</code>. If days 29-31 are specified, and the month does not have that many days, the audit takes place on the "LAST" day of the month.',
            }),
          ),
          dayOfWeek: Type.Optional(
            Type.Union(
              [
                Type.Literal('SUN'),
                Type.Literal('MON'),
                Type.Literal('TUE'),
                Type.Literal('WED'),
                Type.Literal('THU'),
                Type.Literal('FRI'),
                Type.Literal('SAT'),
              ],
              {
                description:
                  'The day of the week on which the scheduled audit takes place. This can be one of <code>SUN</code>, <code>MON</code>, <code>TUE</code>, <code>WED</code>, <code>THU</code>, <code>FRI</code>, or <code>SAT</code>. This field is required if the "frequency" parameter is set to <code>WEEKLY</code> or <code>BIWEEKLY</code>.',
              },
            ),
          ),
          targetCheckNames: Type.Optional(
            Type.Array(AuditCheckNameSchema, {
              description:
                'Which checks are performed during the scheduled audit. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audit/configuration',
    describeRoute({
      operationId: 'DescribeAccountAuditConfiguration',
      description:
        '<p>Gets information about the Device Defender audit settings for this account. Settings include how audit notifications are sent and which audit checks are enabled or disabled.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeAccountAuditConfiguration</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeAccountAuditConfigurationResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/audit/configuration',
    describeRoute({
      operationId: 'DeleteAccountAuditConfiguration',
      description:
        '<p>Restores the default settings for Device Defender audits for this account. Any configuration data you entered is deleted and all audit checks are reset to disabled. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteAccountAuditConfiguration</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteAccountAuditConfigurationResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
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
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          deleteScheduledAudits: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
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
  .patch(
    '/audit/configuration',
    describeRoute({
      operationId: 'UpdateAccountAuditConfiguration',
      description:
        '<p>Configures or reconfigures the Device Defender audit settings for this account. Settings include how audit notifications are sent and which audit checks are enabled or disabled.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateAccountAuditConfiguration</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateAccountAuditConfigurationResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '482': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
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
          roleArn: Type.Optional(
            Type.String({
              minLength: 20,
              maxLength: 2048,
              description:
                'The Amazon Resource Name (ARN) of the role that grants permission to IoT to access information about your devices, policies, certificates, and other items as required when performing an audit.',
            }),
          ),
          auditNotificationTargetConfigurations: Type.Optional(
            Type.Record(Type.String(), AuditNotificationTargetSchema, {
              description: 'Information about the targets to which audit notifications are sent.',
            }),
          ),
          auditCheckConfigurations: Type.Optional(
            Type.Record(Type.String(), AuditCheckConfigurationSchema, {
              description:
                "<p>Specifies which audit checks are enabled and disabled for this account. Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are currently enabled.</p> <p>Some data collection might start immediately when certain checks are enabled. When a check is disabled, any data collected so far in relation to the check is deleted.</p> <p>You cannot disable a check if it's used by any scheduled audit. You must first delete the check from the scheduled audit or delete the scheduled audit itself.</p> <p>On the first call to <code>UpdateAccountAuditConfiguration</code>, this parameter is required and must specify at least one enabled check.</p>",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/audit/suppressions/delete',
    describeRoute({
      operationId: 'DeleteAuditSuppression',
      description:
        '<p> Deletes a Device Defender audit suppression. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteAuditSuppression</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteAuditSuppressionResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '482': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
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
          checkName: Type.String({
            description:
              'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
          }),
          resourceIdentifier: Type.Object(
            {
              deviceCertificateId: Type.Optional(
                Type.Intersect([
                  CertificateIdSchema,
                  Type.Any({ description: 'The ID of the certificate attached to the resource.' }),
                ]),
              ),
              caCertificateId: Type.Optional(
                Type.Intersect([
                  CertificateIdSchema,
                  Type.Any({
                    description: 'The ID of the CA certificate used to authorize the certificate.',
                  }),
                ]),
              ),
              cognitoIdentityPoolId: Type.Optional(
                Type.Intersect([
                  CognitoIdentityPoolIdSchema,
                  Type.Any({ description: 'The ID of the Amazon Cognito identity pool.' }),
                ]),
              ),
              clientId: Type.Optional(
                Type.Intersect([ClientIdSchema, Type.Any({ description: 'The client ID.' })]),
              ),
              policyVersionIdentifier: Type.Optional(
                Type.Intersect([
                  PolicyVersionIdentifierSchema,
                  Type.Any({
                    description: 'The version of the policy associated with the resource.',
                  }),
                ]),
              ),
              account: Type.Optional(
                Type.Intersect([
                  AwsAccountIdSchema,
                  Type.Any({ description: 'The account with which the resource is associated.' }),
                ]),
              ),
              iamRoleArn: Type.Optional(
                Type.Intersect([
                  RoleArnSchema,
                  Type.Any({
                    description: 'The ARN of the IAM role that has overly permissive actions.',
                  }),
                ]),
              ),
              roleAliasArn: Type.Optional(
                Type.Intersect([
                  RoleAliasArnSchema,
                  Type.Any({
                    description: 'The ARN of the role alias that has overly permissive actions.',
                  }),
                ]),
              ),
              issuerCertificateIdentifier: Type.Optional(
                Type.Intersect([
                  IssuerCertificateIdentifierSchema,
                  Type.Any({ description: 'The issuer certificate identifier.' }),
                ]),
              ),
              deviceCertificateArn: Type.Optional(
                Type.Intersect([
                  CertificateArnSchema,
                  Type.Any({ description: 'The ARN of the identified device certificate.' }),
                ]),
              ),
            },
            { description: 'Information that identifies the noncompliant resource.' },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audit/findings/:findingId',
    describeRoute({
      operationId: 'DescribeAuditFinding',
      description:
        '<p>Gets information about a single audit finding. Properties include the reason for noncompliance, the severity of the issue, and the start time when the audit that returned the finding.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeAuditFinding</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeAuditFindingResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          findingId: Type.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 128 }),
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
  .get(
    '/audit/mitigationactions/tasks/:taskId',
    describeRoute({
      operationId: 'DescribeAuditMitigationActionsTask',
      description:
        "Gets information about an audit mitigation task that is used to apply mitigation actions to a set of audit findings. Properties include the actions being applied, the audit checks to which they're being applied, the task status, and aggregated task statistics.",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(DescribeAuditMitigationActionsTaskResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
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
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          taskId: Type.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 128 }),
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
    '/audit/mitigationactions/tasks/:taskId',
    describeRoute({
      operationId: 'StartAuditMitigationActionsTask',
      description:
        '<p>Starts a task that applies a set of mitigation actions to the specified target.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">StartAuditMitigationActionsTask</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StartAuditMitigationActionsTaskResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'TaskAlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TaskAlreadyExistsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          taskId: Type.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 128 }),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          target: Type.Object(
            {
              auditTaskId: Type.Optional(
                Type.Intersect([
                  AuditTaskIdSchema,
                  Type.Any({
                    description:
                      'If the task will apply a mitigation action to findings from a specific audit, this value uniquely identifies the audit.',
                  }),
                ]),
              ),
              findingIds: Type.Optional(
                Type.Intersect([
                  FindingIdsSchema,
                  Type.Any({
                    description:
                      'If the task will apply a mitigation action to one or more listed findings, this value uniquely identifies those findings.',
                  }),
                ]),
              ),
              auditCheckToReasonCodeFilter: Type.Optional(
                Type.Intersect([
                  AuditCheckToReasonCodeFilterSchema,
                  Type.Any({
                    description:
                      'Specifies a filter in the form of an audit check and set of reason codes that identify the findings from the audit to which the audit mitigation actions task apply.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Used in MitigationActionParams, this information identifies the target findings to which the mitigation actions are applied. Only one entry appears.',
            },
          ),
          auditCheckToActionsMapping: Type.Record(Type.String(), MitigationActionNameListSchema, {
            description:
              'For an audit check, specifies which mitigation actions to apply. Those actions must be defined in your Amazon Web Services accounts.',
          }),
          clientRequestToken: Type.String({
            pattern: '^[a-zA-Z0-9-_]+$',
            minLength: 1,
            maxLength: 64,
            description:
              'Each audit mitigation task must have a unique client request token. If you try to start a new task with the same token as a task that already exists, an exception occurs. If you omit this value, a unique client request token is generated automatically.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/audit/suppressions/describe',
    describeRoute({
      operationId: 'DescribeAuditSuppression',
      description: ' Gets information about a Device Defender audit suppression. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeAuditSuppressionResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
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
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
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
          checkName: Type.String({
            description:
              'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
          }),
          resourceIdentifier: Type.Object(
            {
              deviceCertificateId: Type.Optional(
                Type.Intersect([
                  CertificateIdSchema,
                  Type.Any({ description: 'The ID of the certificate attached to the resource.' }),
                ]),
              ),
              caCertificateId: Type.Optional(
                Type.Intersect([
                  CertificateIdSchema,
                  Type.Any({
                    description: 'The ID of the CA certificate used to authorize the certificate.',
                  }),
                ]),
              ),
              cognitoIdentityPoolId: Type.Optional(
                Type.Intersect([
                  CognitoIdentityPoolIdSchema,
                  Type.Any({ description: 'The ID of the Amazon Cognito identity pool.' }),
                ]),
              ),
              clientId: Type.Optional(
                Type.Intersect([ClientIdSchema, Type.Any({ description: 'The client ID.' })]),
              ),
              policyVersionIdentifier: Type.Optional(
                Type.Intersect([
                  PolicyVersionIdentifierSchema,
                  Type.Any({
                    description: 'The version of the policy associated with the resource.',
                  }),
                ]),
              ),
              account: Type.Optional(
                Type.Intersect([
                  AwsAccountIdSchema,
                  Type.Any({ description: 'The account with which the resource is associated.' }),
                ]),
              ),
              iamRoleArn: Type.Optional(
                Type.Intersect([
                  RoleArnSchema,
                  Type.Any({
                    description: 'The ARN of the IAM role that has overly permissive actions.',
                  }),
                ]),
              ),
              roleAliasArn: Type.Optional(
                Type.Intersect([
                  RoleAliasArnSchema,
                  Type.Any({
                    description: 'The ARN of the role alias that has overly permissive actions.',
                  }),
                ]),
              ),
              issuerCertificateIdentifier: Type.Optional(
                Type.Intersect([
                  IssuerCertificateIdentifierSchema,
                  Type.Any({ description: 'The issuer certificate identifier.' }),
                ]),
              ),
              deviceCertificateArn: Type.Optional(
                Type.Intersect([
                  CertificateArnSchema,
                  Type.Any({ description: 'The ARN of the identified device certificate.' }),
                ]),
              ),
            },
            { description: 'Information that identifies the noncompliant resource.' },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audit/tasks/:taskId',
    describeRoute({
      operationId: 'DescribeAuditTask',
      description:
        '<p>Gets information about a Device Defender audit.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeAuditTask</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeAuditTaskResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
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
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          taskId: Type.String({ pattern: '[a-zA-Z0-9\\-]+', minLength: 1, maxLength: 40 }),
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
    '/audit/findings',
    describeRoute({
      operationId: 'ListAuditFindings',
      description:
        '<p>Lists the findings (results) of a Device Defender audit or of the audits performed during a specified time period. (Findings are retained for 90 days.)</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListAuditFindings</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListAuditFindingsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '482': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          maxResults: Type.Optional(Type.String()),
          nextToken: Type.Optional(Type.String()),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          taskId: Type.Optional(
            Type.String({
              pattern: '[a-zA-Z0-9\\-]+',
              minLength: 1,
              maxLength: 40,
              description:
                'A filter to limit results to the audit with the specified ID. You must specify either the taskId or the startTime and endTime, but not both.',
            }),
          ),
          checkName: Type.Optional(
            Type.String({
              description:
                'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
            }),
          ),
          resourceIdentifier: Type.Optional(
            Type.Object(
              {
                deviceCertificateId: Type.Optional(
                  Type.Intersect([
                    CertificateIdSchema,
                    Type.Any({
                      description: 'The ID of the certificate attached to the resource.',
                    }),
                  ]),
                ),
                caCertificateId: Type.Optional(
                  Type.Intersect([
                    CertificateIdSchema,
                    Type.Any({
                      description:
                        'The ID of the CA certificate used to authorize the certificate.',
                    }),
                  ]),
                ),
                cognitoIdentityPoolId: Type.Optional(
                  Type.Intersect([
                    CognitoIdentityPoolIdSchema,
                    Type.Any({ description: 'The ID of the Amazon Cognito identity pool.' }),
                  ]),
                ),
                clientId: Type.Optional(
                  Type.Intersect([ClientIdSchema, Type.Any({ description: 'The client ID.' })]),
                ),
                policyVersionIdentifier: Type.Optional(
                  Type.Intersect([
                    PolicyVersionIdentifierSchema,
                    Type.Any({
                      description: 'The version of the policy associated with the resource.',
                    }),
                  ]),
                ),
                account: Type.Optional(
                  Type.Intersect([
                    AwsAccountIdSchema,
                    Type.Any({ description: 'The account with which the resource is associated.' }),
                  ]),
                ),
                iamRoleArn: Type.Optional(
                  Type.Intersect([
                    RoleArnSchema,
                    Type.Any({
                      description: 'The ARN of the IAM role that has overly permissive actions.',
                    }),
                  ]),
                ),
                roleAliasArn: Type.Optional(
                  Type.Intersect([
                    RoleAliasArnSchema,
                    Type.Any({
                      description: 'The ARN of the role alias that has overly permissive actions.',
                    }),
                  ]),
                ),
                issuerCertificateIdentifier: Type.Optional(
                  Type.Intersect([
                    IssuerCertificateIdentifierSchema,
                    Type.Any({ description: 'The issuer certificate identifier.' }),
                  ]),
                ),
                deviceCertificateArn: Type.Optional(
                  Type.Intersect([
                    CertificateArnSchema,
                    Type.Any({ description: 'The ARN of the identified device certificate.' }),
                  ]),
                ),
              },
              { description: 'Information that identifies the noncompliant resource.' },
            ),
          ),
          maxResults: Type.Optional(
            Type.Integer({
              minimum: 1,
              maximum: 250,
              description:
                'The maximum number of results to return at one time. The default is 25.',
            }),
          ),
          nextToken: Type.Optional(
            Type.String({ description: 'The token for the next set of results.' }),
          ),
          startTime: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'A filter to limit results to those found after the specified time. You must specify either the startTime and endTime or the taskId, but not both.',
            }),
          ),
          endTime: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'A filter to limit results to those found before the specified time. You must specify either the startTime and endTime or the taskId, but not both.',
            }),
          ),
          listSuppressedFindings: Type.Optional(
            Type.Boolean({
              description:
                " Boolean flag indicating whether only the suppressed findings or the unsuppressed findings should be listed. If this parameter isn't provided, the response will list both suppressed and unsuppressed findings. ",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audit/mitigationactions/executions#taskId&findingId',
    describeRoute({
      operationId: 'ListAuditMitigationActionsExecutions',
      description:
        '<p>Gets the status of audit mitigation action tasks that were executed.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListAuditMitigationActionsExecutions</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(ListAuditMitigationActionsExecutionsResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '482': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          taskId: Type.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 128 }),
          actionStatus: Type.Optional(
            Type.Union([
              Type.Literal('IN_PROGRESS'),
              Type.Literal('COMPLETED'),
              Type.Literal('FAILED'),
              Type.Literal('CANCELED'),
              Type.Literal('SKIPPED'),
              Type.Literal('PENDING'),
            ]),
          ),
          findingId: Type.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 128 }),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
          nextToken: Type.Optional(Type.String()),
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
  .get(
    '/audit/mitigationactions/tasks#startTime&endTime',
    describeRoute({
      operationId: 'ListAuditMitigationActionsTasks',
      description:
        '<p>Gets a list of audit mitigation action tasks that match the specified filters.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListAuditMitigationActionsTasks</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListAuditMitigationActionsTasksResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '482': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          auditTaskId: Type.Optional(
            Type.String({ pattern: '[a-zA-Z0-9\\-]+', minLength: 1, maxLength: 40 }),
          ),
          findingId: Type.Optional(
            Type.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 128 }),
          ),
          taskStatus: Type.Optional(
            Type.Union([
              Type.Literal('IN_PROGRESS'),
              Type.Literal('COMPLETED'),
              Type.Literal('FAILED'),
              Type.Literal('CANCELED'),
            ]),
          ),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
          nextToken: Type.Optional(Type.String()),
          startTime: Type.String({ format: 'date-time' }),
          endTime: Type.String({ format: 'date-time' }),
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
    '/audit/suppressions/list',
    describeRoute({
      operationId: 'ListAuditSuppressions',
      description:
        '<p> Lists your Device Defender audit listings. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListAuditSuppressions</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListAuditSuppressionsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '482': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          maxResults: Type.Optional(Type.String()),
          nextToken: Type.Optional(Type.String()),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          checkName: Type.Optional(
            Type.String({
              description:
                'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
            }),
          ),
          resourceIdentifier: Type.Optional(
            Type.Object(
              {
                deviceCertificateId: Type.Optional(
                  Type.Intersect([
                    CertificateIdSchema,
                    Type.Any({
                      description: 'The ID of the certificate attached to the resource.',
                    }),
                  ]),
                ),
                caCertificateId: Type.Optional(
                  Type.Intersect([
                    CertificateIdSchema,
                    Type.Any({
                      description:
                        'The ID of the CA certificate used to authorize the certificate.',
                    }),
                  ]),
                ),
                cognitoIdentityPoolId: Type.Optional(
                  Type.Intersect([
                    CognitoIdentityPoolIdSchema,
                    Type.Any({ description: 'The ID of the Amazon Cognito identity pool.' }),
                  ]),
                ),
                clientId: Type.Optional(
                  Type.Intersect([ClientIdSchema, Type.Any({ description: 'The client ID.' })]),
                ),
                policyVersionIdentifier: Type.Optional(
                  Type.Intersect([
                    PolicyVersionIdentifierSchema,
                    Type.Any({
                      description: 'The version of the policy associated with the resource.',
                    }),
                  ]),
                ),
                account: Type.Optional(
                  Type.Intersect([
                    AwsAccountIdSchema,
                    Type.Any({ description: 'The account with which the resource is associated.' }),
                  ]),
                ),
                iamRoleArn: Type.Optional(
                  Type.Intersect([
                    RoleArnSchema,
                    Type.Any({
                      description: 'The ARN of the IAM role that has overly permissive actions.',
                    }),
                  ]),
                ),
                roleAliasArn: Type.Optional(
                  Type.Intersect([
                    RoleAliasArnSchema,
                    Type.Any({
                      description: 'The ARN of the role alias that has overly permissive actions.',
                    }),
                  ]),
                ),
                issuerCertificateIdentifier: Type.Optional(
                  Type.Intersect([
                    IssuerCertificateIdentifierSchema,
                    Type.Any({ description: 'The issuer certificate identifier.' }),
                  ]),
                ),
                deviceCertificateArn: Type.Optional(
                  Type.Intersect([
                    CertificateArnSchema,
                    Type.Any({ description: 'The ARN of the identified device certificate.' }),
                  ]),
                ),
              },
              { description: 'Information that identifies the noncompliant resource.' },
            ),
          ),
          ascendingOrder: Type.Optional(
            Type.Boolean({
              description:
                " Determines whether suppressions are listed in ascending order by expiration date or not. If parameter isn't provided, <code>ascendingOrder=true</code>. ",
            }),
          ),
          nextToken: Type.Optional(
            Type.String({ description: ' The token for the next set of results. ' }),
          ),
          maxResults: Type.Optional(
            Type.Integer({
              minimum: 1,
              maximum: 250,
              description:
                ' The maximum number of results to return at one time. The default is 25. ',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audit/tasks#startTime&endTime',
    describeRoute({
      operationId: 'ListAuditTasks',
      description:
        '<p>Lists the Device Defender audits that have been performed during a given time period.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListAuditTasks</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListAuditTasksResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '482': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          startTime: Type.String({ format: 'date-time' }),
          endTime: Type.String({ format: 'date-time' }),
          taskType: Type.Optional(
            Type.Union([
              Type.Literal('ON_DEMAND_AUDIT_TASK'),
              Type.Literal('SCHEDULED_AUDIT_TASK'),
            ]),
          ),
          taskStatus: Type.Optional(
            Type.Union([
              Type.Literal('IN_PROGRESS'),
              Type.Literal('COMPLETED'),
              Type.Literal('FAILED'),
              Type.Literal('CANCELED'),
            ]),
          ),
          nextToken: Type.Optional(Type.String()),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
  .get(
    '/audit/relatedResources#findingId',
    describeRoute({
      operationId: 'ListRelatedResourcesForAuditFinding',
      description:
        '<p>The related resources of an Audit finding. The following resources can be returned from calling this API:</p> <ul> <li> <p>DEVICE_CERTIFICATE</p> </li> <li> <p>CA_CERTIFICATE</p> </li> <li> <p>IOT_POLICY</p> </li> <li> <p>COGNITO_IDENTITY_POOL</p> </li> <li> <p>CLIENT_ID</p> </li> <li> <p>ACCOUNT_SETTINGS</p> </li> <li> <p>ROLE_ALIAS</p> </li> <li> <p>IAM_ROLE</p> </li> <li> <p>ISSUER_CERTIFICATE</p> </li> </ul> <note> <p>This API is similar to DescribeAuditFinding\'s <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_DescribeAuditFinding.html">RelatedResources</a> but provides pagination and is not limited to 10 resources. When calling <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_DescribeAuditFinding.html">DescribeAuditFinding</a> for the intermediate CA revoked for active device certificates check, RelatedResources will not be populated. You must use this API, ListRelatedResourcesForAuditFinding, to list the certificates.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(ListRelatedResourcesForAuditFindingResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          findingId: Type.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 128 }),
          nextToken: Type.Optional(Type.String()),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
  .get(
    '/audit/scheduledaudits',
    describeRoute({
      operationId: 'ListScheduledAudits',
      description:
        '<p>Lists all of your scheduled audits.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListScheduledAudits</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListScheduledAuditsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '482': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          nextToken: Type.Optional(Type.String()),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
    '/audit/tasks',
    describeRoute({
      operationId: 'StartOnDemandAuditTask',
      description:
        '<p>Starts an on-demand Device Defender audit.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">StartOnDemandAuditTask</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StartOnDemandAuditTaskResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '482': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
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
          targetCheckNames: Type.Array(AuditCheckNameSchema, {
            description:
              'Which checks are performed during the audit. The checks you specify must be enabled for your account or an exception occurs. Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/audit/suppressions/update',
    describeRoute({
      operationId: 'UpdateAuditSuppression',
      description: ' Updates a Device Defender audit suppression. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateAuditSuppressionResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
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
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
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
          checkName: Type.String({
            description:
              'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
          }),
          resourceIdentifier: Type.Object(
            {
              deviceCertificateId: Type.Optional(
                Type.Intersect([
                  CertificateIdSchema,
                  Type.Any({ description: 'The ID of the certificate attached to the resource.' }),
                ]),
              ),
              caCertificateId: Type.Optional(
                Type.Intersect([
                  CertificateIdSchema,
                  Type.Any({
                    description: 'The ID of the CA certificate used to authorize the certificate.',
                  }),
                ]),
              ),
              cognitoIdentityPoolId: Type.Optional(
                Type.Intersect([
                  CognitoIdentityPoolIdSchema,
                  Type.Any({ description: 'The ID of the Amazon Cognito identity pool.' }),
                ]),
              ),
              clientId: Type.Optional(
                Type.Intersect([ClientIdSchema, Type.Any({ description: 'The client ID.' })]),
              ),
              policyVersionIdentifier: Type.Optional(
                Type.Intersect([
                  PolicyVersionIdentifierSchema,
                  Type.Any({
                    description: 'The version of the policy associated with the resource.',
                  }),
                ]),
              ),
              account: Type.Optional(
                Type.Intersect([
                  AwsAccountIdSchema,
                  Type.Any({ description: 'The account with which the resource is associated.' }),
                ]),
              ),
              iamRoleArn: Type.Optional(
                Type.Intersect([
                  RoleArnSchema,
                  Type.Any({
                    description: 'The ARN of the IAM role that has overly permissive actions.',
                  }),
                ]),
              ),
              roleAliasArn: Type.Optional(
                Type.Intersect([
                  RoleAliasArnSchema,
                  Type.Any({
                    description: 'The ARN of the role alias that has overly permissive actions.',
                  }),
                ]),
              ),
              issuerCertificateIdentifier: Type.Optional(
                Type.Intersect([
                  IssuerCertificateIdentifierSchema,
                  Type.Any({ description: 'The issuer certificate identifier.' }),
                ]),
              ),
              deviceCertificateArn: Type.Optional(
                Type.Intersect([
                  CertificateArnSchema,
                  Type.Any({ description: 'The ARN of the identified device certificate.' }),
                ]),
              ),
            },
            { description: 'Information that identifies the noncompliant resource.' },
          ),
          expirationDate: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                ' The expiration date (epoch timestamp in seconds) that you want the suppression to adhere to. ',
            }),
          ),
          suppressIndefinitely: Type.Optional(
            Type.Boolean({
              description: ' Indicates whether a suppression should exist indefinitely or not. ',
            }),
          ),
          description: Type.Optional(
            Type.String({
              pattern: '[\\p{Graph}\\x20]*',
              maxLength: 1000,
              description: ' The description of the audit suppression. ',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
