import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountSettingsSchema,
  GetAccountSettingsInputSchema,
  GetAccountSettingsOutputSchema,
  GitBranchNameSchema,
  InternalServerExceptionSchema,
  RepositoryArnSchema,
  RepositoryBranchSchema,
  RepositoryNameSchema,
  RepositoryProviderSchema,
  ResourceNotFoundExceptionSchema,
  RoleArnOrEmptyStringSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720GetaccountsettingsModel } from './model'

export const xAmzTargetAwsproton20200720Getaccountsettings = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountSettings: AccountSettingsSchema,
    GetAccountSettingsInput: GetAccountSettingsInputSchema,
    GetAccountSettingsOutput: GetAccountSettingsOutputSchema,
    GitBranchName: GitBranchNameSchema,
    InternalServerException: InternalServerExceptionSchema,
    RepositoryArn: RepositoryArnSchema,
    RepositoryBranch: RepositoryBranchSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryProvider: RepositoryProviderSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RoleArnOrEmptyString: RoleArnOrEmptyStringSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AwsProton20200720.GetAccountSettings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsproton20200720GetaccountsettingsModel.GetAccountSettingsHeaders,
    body: 'GetAccountSettingsInput',
    response: {
      200: 'GetAccountSettingsOutput',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'ThrottlingException',
      483: 'ResourceNotFoundException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Get detail data for Proton account-wide settings.',
      operationId: 'GetAccountSettings',
    },
  })
