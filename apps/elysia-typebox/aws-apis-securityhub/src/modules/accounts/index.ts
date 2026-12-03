import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  BooleanSchema,
  ControlFindingGeneratorSchema,
  DescribeHubResponseSchema,
  DisableSecurityHubResponseSchema,
  EnableSecurityHubResponseSchema,
  InternalExceptionSchema,
  InvalidAccessExceptionSchema,
  InvalidInputExceptionSchema,
  LimitExceededExceptionSchema,
  NonEmptyStringSchema,
  ResourceConflictExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagValueSchema,
  UpdateSecurityHubConfigurationResponseSchema,
} from '../../components/schemas'
import { AccountsModel } from './model'

export const accounts = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Boolean: BooleanSchema,
    ControlFindingGenerator: ControlFindingGeneratorSchema,
    DescribeHubResponse: DescribeHubResponseSchema,
    DisableSecurityHubResponse: DisableSecurityHubResponseSchema,
    EnableSecurityHubResponse: EnableSecurityHubResponseSchema,
    InternalException: InternalExceptionSchema,
    InvalidAccessException: InvalidAccessExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    ResourceConflictException: ResourceConflictExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagValue: TagValueSchema,
    UpdateSecurityHubConfigurationResponse: UpdateSecurityHubConfigurationResponseSchema,
  })
  .get('/accounts', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AccountsModel.DescribeHubQuery,
    headers: AccountsModel.DescribeHubHeaders,
    response: {
      200: 'DescribeHubResponse',
      480: 'InternalException',
      481: 'LimitExceededException',
      482: 'InvalidAccessException',
      483: 'InvalidInputException',
      484: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Returns details about the Hub resource in your account, including the <code>HubArn</code> and the time when you enabled Security Hub.',
      operationId: 'DescribeHub',
    },
  })
  .post('/accounts', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AccountsModel.EnableSecurityHubHeaders,
    body: AccountsModel.EnableSecurityHubBody,
    response: {
      200: 'EnableSecurityHubResponse',
      480: 'InternalException',
      481: 'LimitExceededException',
      482: 'InvalidAccessException',
      483: 'ResourceConflictException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Enables Security Hub for your account in the current Region or the Region you specify in the request.</p> <p>When you enable Security Hub, you grant to Security Hub the permissions necessary to gather findings from other services that are integrated with Security Hub.</p> <p>When you use the <code>EnableSecurityHub</code> operation to enable Security Hub, you also automatically enable the following standards:</p> <ul> <li> <p>Center for Internet Security (CIS) Amazon Web Services Foundations Benchmark v1.2.0</p> </li> <li> <p>Amazon Web Services Foundational Security Best Practices</p> </li> </ul> <p>Other standards are not automatically enabled. </p> <p>To opt out of automatically enabled standards, set <code>EnableDefaultStandards</code> to <code>false</code>.</p> <p>After you enable Security Hub, to enable a standard, use the <code>BatchEnableStandards</code> operation. To disable a standard, use the <code>BatchDisableStandards</code> operation.</p> <p>To learn more, see the <a href="https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-settingup.html">setup information</a> in the <i>Security Hub User Guide</i>.</p>',
      operationId: 'EnableSecurityHub',
    },
  })
  .delete('/accounts', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AccountsModel.DisableSecurityHubHeaders,
    response: {
      200: 'DisableSecurityHubResponse',
      480: 'InternalException',
      481: 'LimitExceededException',
      482: 'InvalidAccessException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        "<p>Disables Security Hub in your account only in the current Region. To disable Security Hub in all Regions, you must submit one request per Region where you have enabled Security Hub.</p> <p>When you disable Security Hub for an administrator account, it doesn't disable Security Hub for any associated member accounts.</p> <p>When you disable Security Hub, your existing findings and insights and any Security Hub configuration settings are deleted after 90 days and cannot be recovered. Any standards that were enabled are disabled, and your administrator and member account associations are removed.</p> <p>If you want to save your existing findings, you must export them before you disable Security Hub.</p>",
      operationId: 'DisableSecurityHub',
    },
  })
  .patch('/accounts', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AccountsModel.UpdateSecurityHubConfigurationHeaders,
    body: AccountsModel.UpdateSecurityHubConfigurationBody,
    response: {
      200: 'UpdateSecurityHubConfigurationResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'InvalidAccessException',
      483: 'LimitExceededException',
      484: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Updates configuration options for Security Hub.',
      operationId: 'UpdateSecurityHubConfiguration',
    },
  })
