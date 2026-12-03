import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountIdSchema,
  AccountStatusSchema,
  DeregisterAccountResponseSchema,
  DeregisterOrganizationAdminAccountResponseSchema,
  GetAccountStatusResponseSchema,
  GetOrganizationAdminAccountResponseSchema,
  InternalServerExceptionSchema,
  RegisterAccountResponseSchema,
  RegisterOrganizationAdminAccountResponseSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  OrganizationIdSchema,
} from '../../components/schemas'
import { AccountModel } from './model'

export const account = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountId: AccountIdSchema,
    AccountStatus: AccountStatusSchema,
    DeregisterAccountResponse: DeregisterAccountResponseSchema,
    DeregisterOrganizationAdminAccountResponse: DeregisterOrganizationAdminAccountResponseSchema,
    GetAccountStatusResponse: GetAccountStatusResponseSchema,
    GetOrganizationAdminAccountResponse: GetOrganizationAdminAccountResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    RegisterAccountResponse: RegisterAccountResponseSchema,
    RegisterOrganizationAdminAccountResponse: RegisterOrganizationAdminAccountResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    OrganizationId: OrganizationIdSchema,
  })
  .post('/account/deregisterAccount', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AccountModel.DeregisterAccountHeaders,
    response: {
      200: 'DeregisterAccountResponse',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'InternalServerException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p> Deregisters an account in Audit Manager. </p> <note> <p>Before you deregister, you can use the <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_UpdateSettings.html">UpdateSettings</a> API operation to set your preferred data retention policy. By default, Audit Manager retains your data. If you want to delete your data, you can use the <code>DeregistrationPolicy</code> attribute to request the deletion of your data. </p> <p>For more information about data retention, see <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/data-protection.html">Data Protection</a> in the <i>Audit Manager User Guide</i>. </p> </note>',
      operationId: 'DeregisterAccount',
    },
  })
  .post('/account/deregisterOrganizationAdminAccount', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AccountModel.DeregisterOrganizationAdminAccountHeaders,
    body: AccountModel.DeregisterOrganizationAdminAccountBody,
    response: {
      200: 'DeregisterOrganizationAdminAccountResponse',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'InternalServerException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Removes the specified Amazon Web Services account as a delegated administrator for Audit Manager. </p> <p>When you remove a delegated administrator from your Audit Manager settings, you continue to have access to the evidence that you previously collected under that account. This is also the case when you deregister a delegated administrator from Organizations. However, Audit Manager stops collecting and attaching evidence to that delegated administrator account moving forward.</p> <important> <p>Keep in mind the following cleanup task if you use evidence finder:</p> <p>Before you use your management account to remove a delegated administrator, make sure that the current delegated administrator account signs in to Audit Manager and disables evidence finder first. Disabling evidence finder automatically deletes the event data store that was created in their account when they enabled evidence finder. If this task isn’t completed, the event data store remains in their account. In this case, we recommend that the original delegated administrator goes to CloudTrail Lake and manually <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/query-eds-disable-termination.html">deletes the event data store</a>.</p> <p>This cleanup task is necessary to ensure that you don\'t end up with multiple event data stores. Audit Manager ignores an unused event data store after you remove or change a delegated administrator account. However, the unused event data store continues to incur storage costs from CloudTrail Lake if you don\'t delete it.</p> </important> <p>When you deregister a delegated administrator account for Audit Manager, the data for that account isn’t deleted. If you want to delete resource data for a delegated administrator account, you must perform that task separately before you deregister the account. Either, you can do this in the Audit Manager console. Or, you can use one of the delete API operations that are provided by Audit Manager. </p> <p>To delete your Audit Manager resource data, see the following instructions: </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_DeleteAssessment.html">DeleteAssessment</a> (see also: <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/delete-assessment.html">Deleting an assessment</a> in the <i>Audit Manager User Guide</i>)</p> </li> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_DeleteAssessmentFramework.html">DeleteAssessmentFramework</a> (see also: <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/delete-custom-framework.html">Deleting a custom framework</a> in the <i>Audit Manager User Guide</i>)</p> </li> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_DeleteAssessmentFrameworkShare.html">DeleteAssessmentFrameworkShare</a> (see also: <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/deleting-shared-framework-requests.html">Deleting a share request</a> in the <i>Audit Manager User Guide</i>)</p> </li> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_DeleteAssessmentReport.html">DeleteAssessmentReport</a> (see also: <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/generate-assessment-report.html#delete-assessment-report-steps">Deleting an assessment report</a> in the <i>Audit Manager User Guide</i>)</p> </li> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_DeleteControl.html">DeleteControl</a> (see also: <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/delete-controls.html">Deleting a custom control</a> in the <i>Audit Manager User Guide</i>)</p> </li> </ul> <p>At this time, Audit Manager doesn\'t provide an option to delete evidence for a specific delegated administrator. Instead, when your management account deregisters Audit Manager, we perform a cleanup for the current delegated administrator account at the time of deregistration.</p>',
      operationId: 'DeregisterOrganizationAdminAccount',
    },
  })
  .get('/account/status', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AccountModel.GetAccountStatusHeaders,
    response: { 200: 'GetAccountStatusResponse', 480: 'InternalServerException' },
    detail: {
      tags: [],
      description: ' Returns the registration status of an account in Audit Manager. ',
      operationId: 'GetAccountStatus',
    },
  })
  .get('/account/organizationAdminAccount', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AccountModel.GetOrganizationAdminAccountHeaders,
    response: {
      200: 'GetOrganizationAdminAccountResponse',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'InternalServerException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        ' Returns the name of the delegated Amazon Web Services administrator account for the organization. ',
      operationId: 'GetOrganizationAdminAccount',
    },
  })
  .post('/account/registerAccount', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AccountModel.RegisterAccountHeaders,
    body: AccountModel.RegisterAccountBody,
    response: {
      200: 'RegisterAccountResponse',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'InternalServerException',
      483: 'ResourceNotFoundException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: ' Enables Audit Manager for the specified Amazon Web Services account. ',
      operationId: 'RegisterAccount',
    },
  })
  .post('/account/registerOrganizationAdminAccount', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AccountModel.RegisterOrganizationAdminAccountHeaders,
    body: AccountModel.RegisterOrganizationAdminAccountBody,
    response: {
      200: 'RegisterOrganizationAdminAccountResponse',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'InternalServerException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        ' Enables an Amazon Web Services account within the organization as the delegated administrator for Audit Manager. ',
      operationId: 'RegisterOrganizationAdminAccount',
    },
  })
