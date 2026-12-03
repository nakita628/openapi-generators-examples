import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountSettingsSchema,
  BooleanSchema,
  ConflictExceptionSchema,
  GitBranchNameSchema,
  InternalServerExceptionSchema,
  RepositoryArnSchema,
  RepositoryBranchSchema,
  RepositoryBranchInputSchema,
  RepositoryNameSchema,
  RepositoryProviderSchema,
  RoleArnOrEmptyStringSchema,
  ThrottlingExceptionSchema,
  UpdateAccountSettingsInputSchema,
  UpdateAccountSettingsOutputSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720UpdateaccountsettingsModel } from './model'

export const xAmzTargetAwsproton20200720Updateaccountsettings = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountSettings: AccountSettingsSchema,
    Boolean: BooleanSchema,
    ConflictException: ConflictExceptionSchema,
    GitBranchName: GitBranchNameSchema,
    InternalServerException: InternalServerExceptionSchema,
    RepositoryArn: RepositoryArnSchema,
    RepositoryBranch: RepositoryBranchSchema,
    RepositoryBranchInput: RepositoryBranchInputSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryProvider: RepositoryProviderSchema,
    RoleArnOrEmptyString: RoleArnOrEmptyStringSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateAccountSettingsInput: UpdateAccountSettingsInputSchema,
    UpdateAccountSettingsOutput: UpdateAccountSettingsOutputSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AwsProton20200720.UpdateAccountSettings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsproton20200720UpdateaccountsettingsModel.UpdateAccountSettingsHeaders,
    body: 'UpdateAccountSettingsInput',
    response: {
      200: 'UpdateAccountSettingsOutput',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'ThrottlingException',
      483: 'ConflictException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Update Proton settings that are used for multiple services in the Amazon Web Services account.',
      operationId: 'UpdateAccountSettings',
    },
  })
