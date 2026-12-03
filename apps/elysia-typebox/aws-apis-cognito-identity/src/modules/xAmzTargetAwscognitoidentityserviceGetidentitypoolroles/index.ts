import { Elysia } from 'elysia'
import {
  ARNStringSchema,
  AmbiguousRoleResolutionTypeSchema,
  ClaimNameSchema,
  ClaimValueSchema,
  GetIdentityPoolRolesInputSchema,
  GetIdentityPoolRolesResponseSchema,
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
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityserviceGetidentitypoolrolesModel } from './model'

export const xAmzTargetAwscognitoidentityserviceGetidentitypoolroles = new Elysia()
  .model({
    ARNString: ARNStringSchema,
    AmbiguousRoleResolutionType: AmbiguousRoleResolutionTypeSchema,
    ClaimName: ClaimNameSchema,
    ClaimValue: ClaimValueSchema,
    GetIdentityPoolRolesInput: GetIdentityPoolRolesInputSchema,
    GetIdentityPoolRolesResponse: GetIdentityPoolRolesResponseSchema,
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
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityService.GetIdentityPoolRoles',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityserviceGetidentitypoolrolesModel.GetIdentityPoolRolesHeaders,
      body: 'GetIdentityPoolRolesInput',
      response: {
        200: 'GetIdentityPoolRolesResponse',
        480: 'InvalidParameterException',
        481: 'ResourceNotFoundException',
        482: 'NotAuthorizedException',
        483: 'ResourceConflictException',
        484: 'TooManyRequestsException',
        485: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description:
          '<p>Gets the roles for an identity pool.</p> <p>You must use AWS Developer credentials to call this API.</p>',
        operationId: 'GetIdentityPoolRoles',
      },
    },
  )
