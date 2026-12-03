import { Elysia, t } from 'elysia'
import {
  ARNStringSchema,
  AmbiguousRoleResolutionTypeSchema,
  ClaimNameSchema,
  ClaimValueSchema,
  ConcurrentModificationExceptionSchema,
  IdentityPoolIdSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  MappingRuleSchema,
  MappingRuleMatchTypeSchema,
  MappingRulesListSchema,
  NotAuthorizedExceptionSchema,
  ResourceConflictExceptionSchema,
  ResourceNotFoundExceptionSchema,
  RoleMappingSchema,
  RoleMappingMapSchema,
  RoleMappingTypeSchema,
  RolesMapSchema,
  RulesConfigurationTypeSchema,
  SetIdentityPoolRolesInputSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityserviceSetidentitypoolrolesModel } from './model'

export const xAmzTargetAwscognitoidentityserviceSetidentitypoolroles = new Elysia()
  .model({
    ARNString: ARNStringSchema,
    AmbiguousRoleResolutionType: AmbiguousRoleResolutionTypeSchema,
    ClaimName: ClaimNameSchema,
    ClaimValue: ClaimValueSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    IdentityPoolId: IdentityPoolIdSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MappingRule: MappingRuleSchema,
    MappingRuleMatchType: MappingRuleMatchTypeSchema,
    MappingRulesList: MappingRulesListSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceConflictException: ResourceConflictExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RoleMapping: RoleMappingSchema,
    RoleMappingMap: RoleMappingMapSchema,
    RoleMappingType: RoleMappingTypeSchema,
    RolesMap: RolesMapSchema,
    RulesConfigurationType: RulesConfigurationTypeSchema,
    SetIdentityPoolRolesInput: SetIdentityPoolRolesInputSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityService.SetIdentityPoolRoles',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityserviceSetidentitypoolrolesModel.SetIdentityPoolRolesHeaders,
      body: 'SetIdentityPoolRolesInput',
      response: {
        200: t.Void(),
        480: 'InvalidParameterException',
        481: 'ResourceNotFoundException',
        482: 'NotAuthorizedException',
        483: 'ResourceConflictException',
        484: 'TooManyRequestsException',
        485: 'InternalErrorException',
        486: 'ConcurrentModificationException',
      },
      detail: {
        tags: [],
        description:
          '<p>Sets the roles for an identity pool. These roles are used when making calls to <a>GetCredentialsForIdentity</a> action.</p> <p>You must use AWS Developer credentials to call this API.</p>',
        operationId: 'SetIdentityPoolRoles',
      },
    },
  )
