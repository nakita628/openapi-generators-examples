import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ValidationExceptionSchema,
  AccessDeniedExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DeregisterAccountResponseSchema,
  DeregisterOrganizationAdminAccountResponseSchema,
  GetAccountStatusResponseSchema,
  GetOrganizationAdminAccountResponseSchema,
  RegisterAccountResponseSchema,
  ThrottlingExceptionSchema,
  RegisterOrganizationAdminAccountResponseSchema,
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

export const accountHandler = new Hono()
  .post(
    '/account/deregisterAccount',
    describeRoute({
      operationId: 'DeregisterAccount',
      description:
        '<p> Deregisters an account in Audit Manager. </p> <note> <p>Before you deregister, you can use the <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_UpdateSettings.html">UpdateSettings</a> API operation to set your preferred data retention policy. By default, Audit Manager retains your data. If you want to delete your data, you can use the <code>DeregistrationPolicy</code> attribute to request the deletion of your data. </p> <p>For more information about data retention, see <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/data-protection.html">Data Protection</a> in the <i>Audit Manager User Guide</i>. </p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeregisterAccountResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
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
  .post(
    '/account/deregisterOrganizationAdminAccount',
    describeRoute({
      operationId: 'DeregisterOrganizationAdminAccount',
      description:
        '<p>Removes the specified Amazon Web Services account as a delegated administrator for Audit Manager. </p> <p>When you remove a delegated administrator from your Audit Manager settings, you continue to have access to the evidence that you previously collected under that account. This is also the case when you deregister a delegated administrator from Organizations. However, Audit Manager stops collecting and attaching evidence to that delegated administrator account moving forward.</p> <important> <p>Keep in mind the following cleanup task if you use evidence finder:</p> <p>Before you use your management account to remove a delegated administrator, make sure that the current delegated administrator account signs in to Audit Manager and disables evidence finder first. Disabling evidence finder automatically deletes the event data store that was created in their account when they enabled evidence finder. If this task isn’t completed, the event data store remains in their account. In this case, we recommend that the original delegated administrator goes to CloudTrail Lake and manually <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/query-eds-disable-termination.html">deletes the event data store</a>.</p> <p>This cleanup task is necessary to ensure that you don\'t end up with multiple event data stores. Audit Manager ignores an unused event data store after you remove or change a delegated administrator account. However, the unused event data store continues to incur storage costs from CloudTrail Lake if you don\'t delete it.</p> </important> <p>When you deregister a delegated administrator account for Audit Manager, the data for that account isn’t deleted. If you want to delete resource data for a delegated administrator account, you must perform that task separately before you deregister the account. Either, you can do this in the Audit Manager console. Or, you can use one of the delete API operations that are provided by Audit Manager. </p> <p>To delete your Audit Manager resource data, see the following instructions: </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_DeleteAssessment.html">DeleteAssessment</a> (see also: <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/delete-assessment.html">Deleting an assessment</a> in the <i>Audit Manager User Guide</i>)</p> </li> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_DeleteAssessmentFramework.html">DeleteAssessmentFramework</a> (see also: <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/delete-custom-framework.html">Deleting a custom framework</a> in the <i>Audit Manager User Guide</i>)</p> </li> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_DeleteAssessmentFrameworkShare.html">DeleteAssessmentFrameworkShare</a> (see also: <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/deleting-shared-framework-requests.html">Deleting a share request</a> in the <i>Audit Manager User Guide</i>)</p> </li> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_DeleteAssessmentReport.html">DeleteAssessmentReport</a> (see also: <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/generate-assessment-report.html#delete-assessment-report-steps">Deleting an assessment report</a> in the <i>Audit Manager User Guide</i>)</p> </li> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_DeleteControl.html">DeleteControl</a> (see also: <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/delete-controls.html">Deleting a custom control</a> in the <i>Audit Manager User Guide</i>)</p> </li> </ul> <p>At this time, Audit Manager doesn\'t provide an option to delete evidence for a specific delegated administrator. Instead, when your management account deregisters Audit Manager, we perform a cleanup for the current delegated administrator account at the time of deregistration.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(DeregisterOrganizationAdminAccountResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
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
          adminAccountId: Type.Optional(
            Type.String({
              pattern: '^[0-9]{12}$',
              minLength: 12,
              maxLength: 12,
              description: ' The identifier for the administrator account. ',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/status',
    describeRoute({
      operationId: 'GetAccountStatus',
      description: ' Returns the registration status of an account in Audit Manager. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetAccountStatusResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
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
  .get(
    '/account/organizationAdminAccount',
    describeRoute({
      operationId: 'GetOrganizationAdminAccount',
      description:
        ' Returns the name of the delegated Amazon Web Services administrator account for the organization. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetOrganizationAdminAccountResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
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
  .post(
    '/account/registerAccount',
    describeRoute({
      operationId: 'RegisterAccount',
      description: ' Enables Audit Manager for the specified Amazon Web Services account. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RegisterAccountResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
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
          kmsKey: Type.Optional(
            Type.String({
              pattern: '^arn:.*:kms:.*|DEFAULT',
              minLength: 7,
              maxLength: 2048,
              description: ' The KMS key details. ',
            }),
          ),
          delegatedAdminAccount: Type.Optional(
            Type.String({
              pattern: '^[0-9]{12}$',
              minLength: 12,
              maxLength: 12,
              description: ' The delegated administrator account for Audit Manager. ',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/registerOrganizationAdminAccount',
    describeRoute({
      operationId: 'RegisterOrganizationAdminAccount',
      description:
        ' Enables an Amazon Web Services account within the organization as the delegated administrator for Audit Manager. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RegisterOrganizationAdminAccountResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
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
          adminAccountId: Type.String({
            pattern: '^[0-9]{12}$',
            minLength: 12,
            maxLength: 12,
            description: ' The identifier for the delegated administrator account. ',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
