import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetAWSCognitoIdentityProviderServiceAddCustomAttributesKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.AddCustomAttributes'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceAdminAddUserToGroupKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminAddUserToGroup'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceAdminConfirmSignUpKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminConfirmSignUp'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceAdminCreateUserKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminCreateUser'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceAdminDeleteUserKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUser'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceAdminDeleteUserAttributesKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUserAttributes'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceAdminDisableProviderForUserKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableProviderForUser'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceAdminDisableUserKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableUser'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceAdminEnableUserKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminEnableUser'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceAdminForgetDeviceKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminForgetDevice'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceAdminGetDeviceKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetDevice'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceAdminGetUserKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetUser'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceAdminInitiateAuthKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminInitiateAuth'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceAdminLinkProviderForUserKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminLinkProviderForUser'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceAdminListDevicesKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListDevices'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceAdminListGroupsForUserKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListGroupsForUser'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceAdminListUserAuthEventsKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListUserAuthEvents'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceAdminRemoveUserFromGroupKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRemoveUserFromGroup'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceAdminResetUserPasswordKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminResetUserPassword'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceAdminRespondToAuthChallengeKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRespondToAuthChallenge'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserMFAPreferenceKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserMFAPreference'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserPasswordKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserPassword'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserSettingsKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserSettings'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateAuthEventFeedbackKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateAuthEventFeedback'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateDeviceStatusKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateDeviceStatus'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateUserAttributesKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateUserAttributes'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceAdminUserGlobalSignOutKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUserGlobalSignOut'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceAssociateSoftwareTokenKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.AssociateSoftwareToken'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceChangePasswordKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.ChangePassword'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceConfirmDeviceKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmDevice'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceConfirmForgotPasswordKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmForgotPassword'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceConfirmSignUpKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmSignUp'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceCreateGroupKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateGroup'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceCreateIdentityProviderKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateIdentityProvider'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceCreateResourceServerKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateResourceServer'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceCreateUserImportJobKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserImportJob'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPool'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolClientKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolClient'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolDomainKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolDomain'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceDeleteGroupKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteGroup'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceDeleteIdentityProviderKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteIdentityProvider'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceDeleteResourceServerKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteResourceServer'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUser'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserAttributesKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserAttributes'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPool'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolClientKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolClient'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolDomainKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolDomain'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceDescribeIdentityProviderKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeIdentityProvider'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceDescribeResourceServerKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeResourceServer'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceDescribeRiskConfigurationKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeRiskConfiguration'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserImportJobKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserImportJob'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPool'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolClientKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolClient'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolDomainKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolDomain'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceForgetDeviceKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.ForgetDevice'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceForgotPasswordKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.ForgotPassword'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceGetCSVHeaderKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.GetCSVHeader'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceGetDeviceKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.GetDevice'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceGetGroupKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.GetGroup'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceGetIdentityProviderByIdentifierKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.GetIdentityProviderByIdentifier',
  ] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceGetLogDeliveryConfigurationKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.GetLogDeliveryConfiguration'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceGetSigningCertificateKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.GetSigningCertificate'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceGetUICustomizationKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUICustomization'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceGetUserKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUser'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceGetUserAttributeVerificationCodeKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserAttributeVerificationCode',
  ] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceGetUserPoolMfaConfigKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserPoolMfaConfig'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceGlobalSignOutKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.GlobalSignOut'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceInitiateAuthKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.InitiateAuth'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceListDevicesKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.ListDevices'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceListGroupsKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.ListGroups'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceListIdentityProvidersKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.ListIdentityProviders'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceListResourceServersKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.ListResourceServers'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceListTagsForResourceKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.ListTagsForResource'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceListUserImportJobsKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserImportJobs'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceListUserPoolClientsKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPoolClients'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceListUserPoolsKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPools'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceListUsersKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsers'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceListUsersInGroupKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsersInGroup'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceResendConfirmationCodeKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.ResendConfirmationCode'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceRespondToAuthChallengeKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.RespondToAuthChallenge'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceRevokeTokenKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.RevokeToken'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceSetLogDeliveryConfigurationKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.SetLogDeliveryConfiguration'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceSetRiskConfigurationKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.SetRiskConfiguration'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceSetUICustomizationKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUICustomization'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceSetUserMFAPreferenceKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserMFAPreference'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceSetUserPoolMfaConfigKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserPoolMfaConfig'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceSetUserSettingsKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserSettings'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceSignUpKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.SignUp'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceStartUserImportJobKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.StartUserImportJob'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceStopUserImportJobKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.StopUserImportJob'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceTagResourceKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.TagResource'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceUntagResourceKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.UntagResource'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceUpdateAuthEventFeedbackKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateAuthEventFeedback'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceUpdateDeviceStatusKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateDeviceStatus'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceUpdateGroupKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateGroup'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceUpdateIdentityProviderKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateIdentityProvider'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceUpdateResourceServerKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateResourceServer'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserAttributesKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserAttributes'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPool'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolClientKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolClient'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolDomainKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolDomain'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceVerifySoftwareTokenKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.VerifySoftwareToken'] as const
}

export function getXAmzTargetAWSCognitoIdentityProviderServiceVerifyUserAttributeKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityProviderService.VerifyUserAttribute'] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAddCustomAttributesMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AddCustomAttributes',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AddCustomAttributes',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAddCustomAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AddCustomAttributes']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AddCustomAttributes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AddCustomAttributes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AddCustomAttributes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceAddCustomAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.AddCustomAttributes'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceAddCustomAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AddCustomAttributes']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AddCustomAttributes']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AddCustomAttributes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AddCustomAttributes']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceAddCustomAttributesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminAddUserToGroupMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminAddUserToGroup',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminAddUserToGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminAddUserToGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminAddUserToGroup']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminAddUserToGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminAddUserToGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminAddUserToGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminAddUserToGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminAddUserToGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceAdminAddUserToGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminAddUserToGroup']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminAddUserToGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminAddUserToGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminAddUserToGroup']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminAddUserToGroupMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminConfirmSignUpMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminConfirmSignUp',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminConfirmSignUp',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminConfirmSignUpMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminConfirmSignUp']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminConfirmSignUp']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminConfirmSignUp']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminConfirmSignUp']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminConfirmSignUpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminConfirmSignUp'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceAdminConfirmSignUp<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminConfirmSignUp']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminConfirmSignUp']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminConfirmSignUp']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminConfirmSignUp']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminConfirmSignUpMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminCreateUserMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminCreateUser',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminCreateUser',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminCreateUserMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminCreateUser']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminCreateUser']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminCreateUser']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminCreateUser']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminCreateUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminCreateUser'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceAdminCreateUser<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminCreateUser']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminCreateUser']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminCreateUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminCreateUser']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminCreateUserMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminDeleteUserMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUser',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUser',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminDeleteUserMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUser']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUser']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUser']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUser']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminDeleteUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUser'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceAdminDeleteUser<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUser']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUser']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUser']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminDeleteUserMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminDeleteUserAttributesMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUserAttributes',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUserAttributes',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminDeleteUserAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUserAttributes']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUserAttributes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUserAttributes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUserAttributes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminDeleteUserAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUserAttributes'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceAdminDeleteUserAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUserAttributes']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUserAttributes']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUserAttributes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUserAttributes']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminDeleteUserAttributesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminDisableProviderForUserMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableProviderForUser',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableProviderForUser',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminDisableProviderForUserMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableProviderForUser']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableProviderForUser']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableProviderForUser']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableProviderForUser']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminDisableProviderForUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableProviderForUser'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceAdminDisableProviderForUser<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableProviderForUser']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableProviderForUser']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableProviderForUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableProviderForUser']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminDisableProviderForUserMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminDisableUserMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableUser',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableUser',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminDisableUserMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableUser']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableUser']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableUser']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableUser']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminDisableUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableUser'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceAdminDisableUser<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableUser']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableUser']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableUser']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminDisableUserMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminEnableUserMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminEnableUser',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminEnableUser',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminEnableUserMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminEnableUser']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminEnableUser']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminEnableUser']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminEnableUser']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminEnableUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminEnableUser'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceAdminEnableUser<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminEnableUser']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminEnableUser']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminEnableUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminEnableUser']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminEnableUserMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminForgetDeviceMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminForgetDevice',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminForgetDevice',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminForgetDeviceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminForgetDevice']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminForgetDevice']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminForgetDevice']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminForgetDevice']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminForgetDeviceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminForgetDevice'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceAdminForgetDevice<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminForgetDevice']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminForgetDevice']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminForgetDevice']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminForgetDevice']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminForgetDeviceMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminGetDeviceMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetDevice',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetDevice',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminGetDeviceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetDevice']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetDevice']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetDevice']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetDevice']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminGetDeviceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetDevice'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceAdminGetDevice<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetDevice']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetDevice']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetDevice']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetDevice']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminGetDeviceMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminGetUserMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetUser',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetUser',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminGetUserMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetUser']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetUser']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetUser']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetUser']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminGetUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetUser'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceAdminGetUser<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetUser']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetUser']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetUser']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminGetUserMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminInitiateAuthMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminInitiateAuth',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminInitiateAuth',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminInitiateAuthMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminInitiateAuth']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminInitiateAuth']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminInitiateAuth']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminInitiateAuth']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminInitiateAuthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminInitiateAuth'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceAdminInitiateAuth<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminInitiateAuth']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminInitiateAuth']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminInitiateAuth']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminInitiateAuth']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminInitiateAuthMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminLinkProviderForUserMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminLinkProviderForUser',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminLinkProviderForUser',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminLinkProviderForUserMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminLinkProviderForUser']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminLinkProviderForUser']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminLinkProviderForUser']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminLinkProviderForUser']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminLinkProviderForUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminLinkProviderForUser'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceAdminLinkProviderForUser<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminLinkProviderForUser']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminLinkProviderForUser']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminLinkProviderForUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminLinkProviderForUser']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminLinkProviderForUserMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminListDevicesMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListDevices',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListDevices',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminListDevicesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListDevices']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListDevices']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListDevices']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListDevices']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminListDevicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListDevices'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceAdminListDevices<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListDevices']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListDevices']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListDevices']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListDevices']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminListDevicesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminListGroupsForUserMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListGroupsForUser',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListGroupsForUser',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminListGroupsForUserMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListGroupsForUser']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListGroupsForUser']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListGroupsForUser']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListGroupsForUser']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminListGroupsForUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListGroupsForUser'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceAdminListGroupsForUser<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListGroupsForUser']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListGroupsForUser']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListGroupsForUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListGroupsForUser']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminListGroupsForUserMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminListUserAuthEventsMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListUserAuthEvents',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListUserAuthEvents',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminListUserAuthEventsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListUserAuthEvents']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListUserAuthEvents']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListUserAuthEvents']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListUserAuthEvents']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminListUserAuthEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListUserAuthEvents'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceAdminListUserAuthEvents<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListUserAuthEvents']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListUserAuthEvents']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListUserAuthEvents']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListUserAuthEvents']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminListUserAuthEventsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminRemoveUserFromGroupMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRemoveUserFromGroup',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRemoveUserFromGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminRemoveUserFromGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRemoveUserFromGroup']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRemoveUserFromGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRemoveUserFromGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRemoveUserFromGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminRemoveUserFromGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRemoveUserFromGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceAdminRemoveUserFromGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRemoveUserFromGroup']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRemoveUserFromGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRemoveUserFromGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRemoveUserFromGroup']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminRemoveUserFromGroupMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminResetUserPasswordMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminResetUserPassword',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminResetUserPassword',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminResetUserPasswordMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminResetUserPassword']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminResetUserPassword']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminResetUserPassword']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminResetUserPassword']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminResetUserPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminResetUserPassword'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceAdminResetUserPassword<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminResetUserPassword']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminResetUserPassword']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminResetUserPassword']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminResetUserPassword']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminResetUserPasswordMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminRespondToAuthChallengeMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRespondToAuthChallenge',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRespondToAuthChallenge',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminRespondToAuthChallengeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRespondToAuthChallenge']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRespondToAuthChallenge']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRespondToAuthChallenge']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRespondToAuthChallenge']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminRespondToAuthChallengeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRespondToAuthChallenge'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceAdminRespondToAuthChallenge<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRespondToAuthChallenge']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRespondToAuthChallenge']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRespondToAuthChallenge']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRespondToAuthChallenge']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminRespondToAuthChallengeMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserMFAPreferenceMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserMFAPreference',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserMFAPreference',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserMFAPreferenceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserMFAPreference']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserMFAPreference']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserMFAPreference']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserMFAPreference']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserMFAPreferenceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserMFAPreference'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserMFAPreference<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserMFAPreference']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserMFAPreference']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserMFAPreference']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserMFAPreference']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserMFAPreferenceMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserPasswordMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserPassword',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserPassword',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserPasswordMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserPassword']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserPassword']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserPassword']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserPassword']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserPassword'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserPassword<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserPassword']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserPassword']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserPassword']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserPassword']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserPasswordMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserSettingsMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserSettings',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserSettings',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserSettings']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserSettings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserSettings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserSettings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserSettings'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserSettings']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserSettings']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserSettings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserSettings']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserSettingsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateAuthEventFeedbackMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateAuthEventFeedback',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateAuthEventFeedback',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateAuthEventFeedbackMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateAuthEventFeedback']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateAuthEventFeedback']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateAuthEventFeedback']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateAuthEventFeedback']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateAuthEventFeedbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateAuthEventFeedback'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateAuthEventFeedback<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateAuthEventFeedback']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateAuthEventFeedback']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateAuthEventFeedback']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateAuthEventFeedback']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateAuthEventFeedbackMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateDeviceStatusMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateDeviceStatus',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateDeviceStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateDeviceStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateDeviceStatus']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateDeviceStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateDeviceStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateDeviceStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateDeviceStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateDeviceStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateDeviceStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateDeviceStatus']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateDeviceStatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateDeviceStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateDeviceStatus']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateDeviceStatusMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateUserAttributesMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateUserAttributes',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateUserAttributes',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateUserAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateUserAttributes']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateUserAttributes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateUserAttributes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateUserAttributes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateUserAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateUserAttributes'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateUserAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateUserAttributes']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateUserAttributes']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateUserAttributes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateUserAttributes']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateUserAttributesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminUserGlobalSignOutMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUserGlobalSignOut',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUserGlobalSignOut',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminUserGlobalSignOutMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUserGlobalSignOut']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUserGlobalSignOut']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUserGlobalSignOut']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUserGlobalSignOut']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminUserGlobalSignOutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUserGlobalSignOut'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceAdminUserGlobalSignOut<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUserGlobalSignOut']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUserGlobalSignOut']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUserGlobalSignOut']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUserGlobalSignOut']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminUserGlobalSignOutMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAssociateSoftwareTokenMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AssociateSoftwareToken',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AssociateSoftwareToken',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAssociateSoftwareTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AssociateSoftwareToken']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AssociateSoftwareToken']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AssociateSoftwareToken']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AssociateSoftwareToken']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceAssociateSoftwareTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.AssociateSoftwareToken'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceAssociateSoftwareToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AssociateSoftwareToken']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AssociateSoftwareToken']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AssociateSoftwareToken']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AssociateSoftwareToken']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceAssociateSoftwareTokenMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceChangePasswordMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.ChangePassword',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ChangePassword',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceChangePasswordMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ChangePassword']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ChangePassword']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ChangePassword']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ChangePassword']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceChangePasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.ChangePassword'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceChangePassword<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ChangePassword']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ChangePassword']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ChangePassword']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ChangePassword']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceChangePasswordMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceConfirmDeviceMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmDevice',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmDevice',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceConfirmDeviceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmDevice']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmDevice']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmDevice']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmDevice']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceConfirmDeviceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmDevice'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceConfirmDevice<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmDevice']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmDevice']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmDevice']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmDevice']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceConfirmDeviceMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceConfirmForgotPasswordMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmForgotPassword',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmForgotPassword',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceConfirmForgotPasswordMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmForgotPassword']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmForgotPassword']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmForgotPassword']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmForgotPassword']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceConfirmForgotPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmForgotPassword'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceConfirmForgotPassword<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmForgotPassword']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmForgotPassword']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmForgotPassword']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmForgotPassword']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceConfirmForgotPasswordMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceConfirmSignUpMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmSignUp',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmSignUp',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceConfirmSignUpMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmSignUp']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmSignUp']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmSignUp']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmSignUp']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceConfirmSignUpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmSignUp'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceConfirmSignUp<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmSignUp']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmSignUp']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmSignUp']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmSignUp']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceConfirmSignUpMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceCreateGroupMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.CreateGroup',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.CreateGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceCreateGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateGroup']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceCreateGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.CreateGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceCreateGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateGroup']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateGroup']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceCreateGroupMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceCreateIdentityProviderMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.CreateIdentityProvider',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.CreateIdentityProvider',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceCreateIdentityProviderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateIdentityProvider']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateIdentityProvider']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateIdentityProvider']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateIdentityProvider']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceCreateIdentityProviderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.CreateIdentityProvider'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceCreateIdentityProvider<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateIdentityProvider']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateIdentityProvider']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateIdentityProvider']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateIdentityProvider']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceCreateIdentityProviderMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceCreateResourceServerMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.CreateResourceServer',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.CreateResourceServer',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceCreateResourceServerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateResourceServer']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateResourceServer']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateResourceServer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateResourceServer']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceCreateResourceServerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.CreateResourceServer'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceCreateResourceServer<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateResourceServer']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateResourceServer']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateResourceServer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateResourceServer']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceCreateResourceServerMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceCreateUserImportJobMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserImportJob',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserImportJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceCreateUserImportJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserImportJob']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserImportJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserImportJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserImportJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceCreateUserImportJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserImportJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceCreateUserImportJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserImportJob']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserImportJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserImportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserImportJob']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceCreateUserImportJobMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPool',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPool',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPool']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPool']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPool']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPool']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPool'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPool<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPool']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPool']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPool']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPool']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolClientMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolClient',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolClient',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolClientMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolClient']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolClient']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolClient']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolClient']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolClientMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolClient'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolClient<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolClient']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolClient']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolClient']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolClient']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolClientMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolDomainMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolDomain',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolDomain',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolDomain']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolDomain']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolDomain']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolDomain']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolDomain'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolDomain<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolDomain']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolDomain']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolDomain']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolDomainMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteGroupMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteGroup',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteGroup']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteGroup']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteGroup']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteGroupMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteIdentityProviderMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteIdentityProvider',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteIdentityProvider',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteIdentityProviderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteIdentityProvider']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteIdentityProvider']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteIdentityProvider']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteIdentityProvider']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteIdentityProviderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteIdentityProvider'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteIdentityProvider<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteIdentityProvider']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteIdentityProvider']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteIdentityProvider']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteIdentityProvider']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteIdentityProviderMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteResourceServerMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteResourceServer',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteResourceServer',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteResourceServerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteResourceServer']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteResourceServer']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteResourceServer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteResourceServer']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteResourceServerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteResourceServer'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteResourceServer<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteResourceServer']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteResourceServer']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteResourceServer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteResourceServer']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteResourceServerMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUser',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUser',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUser']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUser']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUser']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUser']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUser'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteUser<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUser']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUser']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUser']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserAttributesMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserAttributes',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserAttributes',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserAttributes']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserAttributes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserAttributes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserAttributes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserAttributes'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserAttributes']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserAttributes']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserAttributes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserAttributes']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserAttributesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPool',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPool',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPool']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPool']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPool']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPool']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPool'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPool<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPool']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPool']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPool']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPool']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolClientMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolClient',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolClient',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolClientMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolClient']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolClient']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolClient']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolClient']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolClientMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolClient'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolClient<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolClient']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolClient']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolClient']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolClient']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolClientMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolDomainMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolDomain',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolDomain',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolDomain']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolDomain']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolDomain']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolDomain']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolDomain'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolDomain<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolDomain']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolDomain']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolDomain']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolDomainMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeIdentityProviderMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeIdentityProvider',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeIdentityProvider',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeIdentityProviderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeIdentityProvider']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeIdentityProvider']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeIdentityProvider']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeIdentityProvider']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeIdentityProviderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeIdentityProvider'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeIdentityProvider<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeIdentityProvider']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeIdentityProvider']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeIdentityProvider']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeIdentityProvider']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeIdentityProviderMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeResourceServerMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeResourceServer',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeResourceServer',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeResourceServerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeResourceServer']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeResourceServer']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeResourceServer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeResourceServer']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeResourceServerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeResourceServer'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeResourceServer<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeResourceServer']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeResourceServer']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeResourceServer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeResourceServer']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeResourceServerMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeRiskConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeRiskConfiguration',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeRiskConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeRiskConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeRiskConfiguration']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeRiskConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeRiskConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeRiskConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeRiskConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeRiskConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeRiskConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeRiskConfiguration']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeRiskConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeRiskConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeRiskConfiguration']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeRiskConfigurationMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserImportJobMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserImportJob',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserImportJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserImportJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserImportJob']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserImportJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserImportJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserImportJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserImportJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserImportJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserImportJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserImportJob']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserImportJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserImportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserImportJob']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserImportJobMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPool',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPool',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPool']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPool']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPool']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPool']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPool'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPool<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPool']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPool']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPool']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPool']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolClientMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolClient',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolClient',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolClientMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolClient']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolClient']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolClient']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolClient']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolClientMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolClient'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolClient<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolClient']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolClient']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolClient']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolClient']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolClientMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolDomainMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolDomain',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolDomain',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolDomain']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolDomain']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolDomain']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolDomain']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolDomain'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolDomain<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolDomain']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolDomain']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolDomain']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolDomainMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceForgetDeviceMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.ForgetDevice',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ForgetDevice',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceForgetDeviceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ForgetDevice']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ForgetDevice']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ForgetDevice']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ForgetDevice']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceForgetDeviceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.ForgetDevice'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceForgetDevice<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ForgetDevice']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ForgetDevice']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ForgetDevice']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ForgetDevice']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceForgetDeviceMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceForgotPasswordMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.ForgotPassword',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ForgotPassword',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceForgotPasswordMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ForgotPassword']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ForgotPassword']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ForgotPassword']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ForgotPassword']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceForgotPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.ForgotPassword'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceForgotPassword<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ForgotPassword']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ForgotPassword']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ForgotPassword']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ForgotPassword']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceForgotPasswordMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceGetCSVHeaderMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.GetCSVHeader',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetCSVHeader',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceGetCSVHeaderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetCSVHeader']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetCSVHeader']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetCSVHeader']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetCSVHeader']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceGetCSVHeaderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.GetCSVHeader'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceGetCSVHeader<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetCSVHeader']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetCSVHeader']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetCSVHeader']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetCSVHeader']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceGetCSVHeaderMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceGetDeviceMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.GetDevice',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetDevice',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceGetDeviceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetDevice']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetDevice']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetDevice']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetDevice']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceGetDeviceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.GetDevice'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceGetDevice<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetDevice']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetDevice']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetDevice']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetDevice']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceGetDeviceMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceGetGroupMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.GetGroup',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceGetGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetGroup']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceGetGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.GetGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceGetGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetGroup']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetGroup']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceGetGroupMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceGetIdentityProviderByIdentifierMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.GetIdentityProviderByIdentifier',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetIdentityProviderByIdentifier',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceGetIdentityProviderByIdentifierMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetIdentityProviderByIdentifier']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetIdentityProviderByIdentifier']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetIdentityProviderByIdentifier']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetIdentityProviderByIdentifier']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceGetIdentityProviderByIdentifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.GetIdentityProviderByIdentifier'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceGetIdentityProviderByIdentifier<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetIdentityProviderByIdentifier']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetIdentityProviderByIdentifier']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetIdentityProviderByIdentifier']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetIdentityProviderByIdentifier']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceGetIdentityProviderByIdentifierMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceGetLogDeliveryConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.GetLogDeliveryConfiguration',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetLogDeliveryConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceGetLogDeliveryConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetLogDeliveryConfiguration']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetLogDeliveryConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetLogDeliveryConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetLogDeliveryConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceGetLogDeliveryConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.GetLogDeliveryConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceGetLogDeliveryConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetLogDeliveryConfiguration']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetLogDeliveryConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetLogDeliveryConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetLogDeliveryConfiguration']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceGetLogDeliveryConfigurationMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceGetSigningCertificateMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.GetSigningCertificate',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetSigningCertificate',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceGetSigningCertificateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetSigningCertificate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetSigningCertificate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetSigningCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetSigningCertificate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceGetSigningCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.GetSigningCertificate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceGetSigningCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetSigningCertificate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetSigningCertificate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetSigningCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetSigningCertificate']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceGetSigningCertificateMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceGetUICustomizationMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.GetUICustomization',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetUICustomization',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceGetUICustomizationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUICustomization']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUICustomization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUICustomization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUICustomization']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceGetUICustomizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.GetUICustomization'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceGetUICustomization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUICustomization']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUICustomization']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUICustomization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUICustomization']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceGetUICustomizationMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceGetUserMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.GetUser',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetUser',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceGetUserMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUser']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUser']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUser']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUser']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceGetUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.GetUser'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceGetUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUser']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUser']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUser']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceGetUserMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceGetUserAttributeVerificationCodeMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserAttributeVerificationCode',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserAttributeVerificationCode',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceGetUserAttributeVerificationCodeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserAttributeVerificationCode']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserAttributeVerificationCode']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserAttributeVerificationCode']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserAttributeVerificationCode']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceGetUserAttributeVerificationCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserAttributeVerificationCode'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceGetUserAttributeVerificationCode<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserAttributeVerificationCode']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserAttributeVerificationCode']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserAttributeVerificationCode']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserAttributeVerificationCode']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceGetUserAttributeVerificationCodeMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceGetUserPoolMfaConfigMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserPoolMfaConfig',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserPoolMfaConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceGetUserPoolMfaConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserPoolMfaConfig']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserPoolMfaConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserPoolMfaConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserPoolMfaConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceGetUserPoolMfaConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserPoolMfaConfig'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceGetUserPoolMfaConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserPoolMfaConfig']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserPoolMfaConfig']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserPoolMfaConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserPoolMfaConfig']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceGetUserPoolMfaConfigMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceGlobalSignOutMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.GlobalSignOut',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.GlobalSignOut',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceGlobalSignOutMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GlobalSignOut']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GlobalSignOut']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GlobalSignOut']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GlobalSignOut']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceGlobalSignOutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.GlobalSignOut'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceGlobalSignOut<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GlobalSignOut']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GlobalSignOut']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GlobalSignOut']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GlobalSignOut']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceGlobalSignOutMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceInitiateAuthMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.InitiateAuth',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.InitiateAuth',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceInitiateAuthMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.InitiateAuth']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.InitiateAuth']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.InitiateAuth']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.InitiateAuth']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceInitiateAuthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.InitiateAuth'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceInitiateAuth<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.InitiateAuth']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.InitiateAuth']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.InitiateAuth']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.InitiateAuth']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceInitiateAuthMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceListDevicesMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.ListDevices',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListDevices',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceListDevicesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListDevices']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListDevices']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListDevices']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListDevices']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceListDevicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.ListDevices'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceListDevices<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListDevices']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListDevices']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListDevices']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListDevices']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceListDevicesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceListGroupsMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.ListGroups',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListGroups',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceListGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListGroups']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListGroups']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListGroups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListGroups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceListGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.ListGroups'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceListGroups<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListGroups']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListGroups']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListGroups']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceListGroupsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceListIdentityProvidersMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.ListIdentityProviders',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListIdentityProviders',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceListIdentityProvidersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListIdentityProviders']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListIdentityProviders']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListIdentityProviders']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListIdentityProviders']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceListIdentityProvidersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.ListIdentityProviders'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceListIdentityProviders<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListIdentityProviders']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListIdentityProviders']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListIdentityProviders']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListIdentityProviders']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceListIdentityProvidersMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceListResourceServersMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.ListResourceServers',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListResourceServers',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceListResourceServersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListResourceServers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListResourceServers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListResourceServers']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListResourceServers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceListResourceServersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.ListResourceServers'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceListResourceServers<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListResourceServers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListResourceServers']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListResourceServers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListResourceServers']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceListResourceServersMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.ListTagsForResource',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListTagsForResource']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListTagsForResource']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListTagsForResource']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceListTagsForResourceMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceListUserImportJobsMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserImportJobs',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserImportJobs',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceListUserImportJobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserImportJobs']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserImportJobs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserImportJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserImportJobs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceListUserImportJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserImportJobs'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceListUserImportJobs<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserImportJobs']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserImportJobs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserImportJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserImportJobs']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceListUserImportJobsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceListUserPoolClientsMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPoolClients',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPoolClients',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceListUserPoolClientsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPoolClients']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPoolClients']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPoolClients']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPoolClients']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceListUserPoolClientsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPoolClients'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceListUserPoolClients<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPoolClients']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPoolClients']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPoolClients']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPoolClients']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceListUserPoolClientsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceListUserPoolsMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPools',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPools',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceListUserPoolsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPools']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPools']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPools']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPools']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceListUserPoolsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPools'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceListUserPools<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPools']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPools']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPools']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPools']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceListUserPoolsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceListUsersMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsers',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsers',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceListUsersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsers']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceListUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsers'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceListUsers<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsers']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsers']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceListUsersMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceListUsersInGroupMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsersInGroup',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsersInGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceListUsersInGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsersInGroup']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsersInGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsersInGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsersInGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceListUsersInGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsersInGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceListUsersInGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsersInGroup']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsersInGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsersInGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsersInGroup']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceListUsersInGroupMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceResendConfirmationCodeMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.ResendConfirmationCode',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ResendConfirmationCode',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceResendConfirmationCodeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ResendConfirmationCode']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ResendConfirmationCode']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ResendConfirmationCode']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ResendConfirmationCode']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceResendConfirmationCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.ResendConfirmationCode'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceResendConfirmationCode<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ResendConfirmationCode']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ResendConfirmationCode']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ResendConfirmationCode']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ResendConfirmationCode']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceResendConfirmationCodeMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceRespondToAuthChallengeMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.RespondToAuthChallenge',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.RespondToAuthChallenge',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceRespondToAuthChallengeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.RespondToAuthChallenge']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.RespondToAuthChallenge']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.RespondToAuthChallenge']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.RespondToAuthChallenge']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceRespondToAuthChallengeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.RespondToAuthChallenge'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceRespondToAuthChallenge<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.RespondToAuthChallenge']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.RespondToAuthChallenge']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.RespondToAuthChallenge']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.RespondToAuthChallenge']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceRespondToAuthChallengeMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceRevokeTokenMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.RevokeToken',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.RevokeToken',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceRevokeTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.RevokeToken']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.RevokeToken']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.RevokeToken']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.RevokeToken']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceRevokeTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.RevokeToken'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceRevokeToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.RevokeToken']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.RevokeToken']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.RevokeToken']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.RevokeToken']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceRevokeTokenMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceSetLogDeliveryConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.SetLogDeliveryConfiguration',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.SetLogDeliveryConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceSetLogDeliveryConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetLogDeliveryConfiguration']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetLogDeliveryConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetLogDeliveryConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetLogDeliveryConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceSetLogDeliveryConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.SetLogDeliveryConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceSetLogDeliveryConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetLogDeliveryConfiguration']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetLogDeliveryConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetLogDeliveryConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetLogDeliveryConfiguration']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceSetLogDeliveryConfigurationMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceSetRiskConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.SetRiskConfiguration',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.SetRiskConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceSetRiskConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetRiskConfiguration']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetRiskConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetRiskConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetRiskConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceSetRiskConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.SetRiskConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceSetRiskConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetRiskConfiguration']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetRiskConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetRiskConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetRiskConfiguration']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceSetRiskConfigurationMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceSetUICustomizationMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.SetUICustomization',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.SetUICustomization',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceSetUICustomizationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUICustomization']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUICustomization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUICustomization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUICustomization']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceSetUICustomizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.SetUICustomization'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceSetUICustomization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUICustomization']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUICustomization']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUICustomization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUICustomization']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceSetUICustomizationMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceSetUserMFAPreferenceMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserMFAPreference',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserMFAPreference',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceSetUserMFAPreferenceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserMFAPreference']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserMFAPreference']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserMFAPreference']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserMFAPreference']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceSetUserMFAPreferenceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserMFAPreference'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceSetUserMFAPreference<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserMFAPreference']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserMFAPreference']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserMFAPreference']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserMFAPreference']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceSetUserMFAPreferenceMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceSetUserPoolMfaConfigMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserPoolMfaConfig',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserPoolMfaConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceSetUserPoolMfaConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserPoolMfaConfig']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserPoolMfaConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserPoolMfaConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserPoolMfaConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceSetUserPoolMfaConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserPoolMfaConfig'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceSetUserPoolMfaConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserPoolMfaConfig']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserPoolMfaConfig']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserPoolMfaConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserPoolMfaConfig']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceSetUserPoolMfaConfigMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceSetUserSettingsMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserSettings',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserSettings',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceSetUserSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserSettings']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserSettings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserSettings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserSettings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceSetUserSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserSettings'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceSetUserSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserSettings']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserSettings']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserSettings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserSettings']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceSetUserSettingsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceSignUpMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.SignUp',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.SignUp',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceSignUpMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SignUp']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SignUp']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SignUp']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SignUp']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceSignUpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.SignUp'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceSignUp<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SignUp']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SignUp']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SignUp']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SignUp']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceSignUpMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceStartUserImportJobMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.StartUserImportJob',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.StartUserImportJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceStartUserImportJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.StartUserImportJob']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.StartUserImportJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.StartUserImportJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.StartUserImportJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceStartUserImportJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.StartUserImportJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceStartUserImportJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.StartUserImportJob']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.StartUserImportJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.StartUserImportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.StartUserImportJob']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceStartUserImportJobMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceStopUserImportJobMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.StopUserImportJob',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.StopUserImportJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceStopUserImportJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.StopUserImportJob']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.StopUserImportJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.StopUserImportJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.StopUserImportJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceStopUserImportJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.StopUserImportJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceStopUserImportJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.StopUserImportJob']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.StopUserImportJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.StopUserImportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.StopUserImportJob']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceStopUserImportJobMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceTagResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.TagResource',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceTagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.TagResource']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.TagResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.TagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.TagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.TagResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.TagResource']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.TagResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.TagResource']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceTagResourceMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceUntagResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.UntagResource',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceUntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UntagResource']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UntagResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UntagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceUntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.UntagResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UntagResource']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UntagResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UntagResource']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceUntagResourceMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateAuthEventFeedbackMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateAuthEventFeedback',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateAuthEventFeedback',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateAuthEventFeedbackMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateAuthEventFeedback']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateAuthEventFeedback']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateAuthEventFeedback']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateAuthEventFeedback']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateAuthEventFeedbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateAuthEventFeedback'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateAuthEventFeedback<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateAuthEventFeedback']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateAuthEventFeedback']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateAuthEventFeedback']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateAuthEventFeedback']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateAuthEventFeedbackMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateDeviceStatusMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateDeviceStatus',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateDeviceStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateDeviceStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateDeviceStatus']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateDeviceStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateDeviceStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateDeviceStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateDeviceStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateDeviceStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateDeviceStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateDeviceStatus']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateDeviceStatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateDeviceStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateDeviceStatus']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateDeviceStatusMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateGroupMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateGroup',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateGroup']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateGroup']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateGroup']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateGroupMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateIdentityProviderMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateIdentityProvider',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateIdentityProvider',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateIdentityProviderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateIdentityProvider']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateIdentityProvider']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateIdentityProvider']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateIdentityProvider']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateIdentityProviderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateIdentityProvider'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateIdentityProvider<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateIdentityProvider']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateIdentityProvider']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateIdentityProvider']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateIdentityProvider']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateIdentityProviderMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateResourceServerMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateResourceServer',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateResourceServer',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateResourceServerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateResourceServer']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateResourceServer']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateResourceServer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateResourceServer']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateResourceServerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateResourceServer'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateResourceServer<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateResourceServer']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateResourceServer']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateResourceServer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateResourceServer']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateResourceServerMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserAttributesMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserAttributes',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserAttributes',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserAttributes']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserAttributes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserAttributes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserAttributes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserAttributes'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserAttributes']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserAttributes']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserAttributes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserAttributes']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserAttributesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPool',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPool',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPool']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPool']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPool']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPool']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPool'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPool<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPool']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPool']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPool']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPool']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolClientMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolClient',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolClient',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolClientMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolClient']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolClient']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolClient']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolClient']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolClientMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolClient'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolClient<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolClient']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolClient']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolClient']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolClient']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolClientMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolDomainMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolDomain',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolDomain',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolDomain']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolDomain']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolDomain']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolDomain']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolDomain'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolDomain<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolDomain']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolDomain']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolDomain']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolDomainMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceVerifySoftwareTokenMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.VerifySoftwareToken',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.VerifySoftwareToken',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceVerifySoftwareTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.VerifySoftwareToken']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.VerifySoftwareToken']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.VerifySoftwareToken']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.VerifySoftwareToken']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceVerifySoftwareTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.VerifySoftwareToken'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceVerifySoftwareToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.VerifySoftwareToken']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.VerifySoftwareToken']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.VerifySoftwareToken']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.VerifySoftwareToken']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceVerifySoftwareTokenMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceVerifyUserAttributeMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.VerifyUserAttribute',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.VerifyUserAttribute',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceVerifyUserAttributeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.VerifyUserAttribute']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.VerifyUserAttribute']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.VerifyUserAttribute']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.VerifyUserAttribute']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityProviderServiceVerifyUserAttributeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityProviderService.VerifyUserAttribute'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityProviderServiceVerifyUserAttribute<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.VerifyUserAttribute']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.VerifyUserAttribute']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.VerifyUserAttribute']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.VerifyUserAttribute']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSCognitoIdentityProviderServiceVerifyUserAttributeMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
