import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAddCustomAttributesKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AddCustomAttributes',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AddCustomAttributes',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceAddCustomAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AddCustomAttributes']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AddCustomAttributes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AddCustomAttributes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AddCustomAttributes']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceAddCustomAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AddCustomAttributes']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AddCustomAttributes']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AddCustomAttributes']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AddCustomAttributes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AddCustomAttributes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.AddCustomAttributes'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminAddUserToGroupKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminAddUserToGroup',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminAddUserToGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceAdminAddUserToGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminAddUserToGroup']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminAddUserToGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminAddUserToGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminAddUserToGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminAddUserToGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminAddUserToGroup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminAddUserToGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminAddUserToGroup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminAddUserToGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminAddUserToGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminAddUserToGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminConfirmSignUpKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminConfirmSignUp',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminConfirmSignUp',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceAdminConfirmSignUp<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminConfirmSignUp']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminConfirmSignUp']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminConfirmSignUp']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminConfirmSignUp']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminConfirmSignUpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminConfirmSignUp']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminConfirmSignUp']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminConfirmSignUp']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminConfirmSignUp']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminConfirmSignUp']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminConfirmSignUp'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminCreateUserKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminCreateUser',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminCreateUser',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceAdminCreateUser<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminCreateUser']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminCreateUser']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminCreateUser']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminCreateUser']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminCreateUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminCreateUser']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminCreateUser']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminCreateUser']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminCreateUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminCreateUser']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminCreateUser'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminDeleteUserKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUser',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUser',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceAdminDeleteUser<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUser']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUser']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUser']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUser']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminDeleteUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUser']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUser']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUser']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUser']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUser'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminDeleteUserAttributesKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUserAttributes',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUserAttributes',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceAdminDeleteUserAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUserAttributes']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUserAttributes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUserAttributes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUserAttributes']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminDeleteUserAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUserAttributes']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUserAttributes']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUserAttributes']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUserAttributes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUserAttributes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUserAttributes'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminDisableProviderForUserKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableProviderForUser',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableProviderForUser',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceAdminDisableProviderForUser<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableProviderForUser']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableProviderForUser']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableProviderForUser']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableProviderForUser']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminDisableProviderForUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableProviderForUser']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableProviderForUser']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableProviderForUser']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableProviderForUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableProviderForUser']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableProviderForUser'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminDisableUserKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableUser',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableUser',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceAdminDisableUser<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableUser']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableUser']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableUser']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableUser']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminDisableUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableUser']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableUser']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableUser']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableUser']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableUser'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminEnableUserKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminEnableUser',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminEnableUser',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceAdminEnableUser<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminEnableUser']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminEnableUser']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminEnableUser']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminEnableUser']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminEnableUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminEnableUser']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminEnableUser']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminEnableUser']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminEnableUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminEnableUser']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminEnableUser'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminForgetDeviceKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminForgetDevice',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminForgetDevice',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceAdminForgetDevice<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminForgetDevice']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminForgetDevice']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminForgetDevice']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminForgetDevice']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminForgetDeviceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminForgetDevice']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminForgetDevice']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminForgetDevice']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminForgetDevice']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminForgetDevice']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminForgetDevice'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminGetDeviceKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetDevice',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetDevice',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceAdminGetDevice<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetDevice']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetDevice']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetDevice']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetDevice']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminGetDeviceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetDevice']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetDevice']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetDevice']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetDevice']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetDevice']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetDevice'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminGetUserKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetUser',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetUser',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceAdminGetUser<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetUser']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetUser']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetUser']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetUser']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminGetUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetUser']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetUser']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetUser']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetUser']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetUser'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminInitiateAuthKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminInitiateAuth',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminInitiateAuth',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceAdminInitiateAuth<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminInitiateAuth']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminInitiateAuth']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminInitiateAuth']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminInitiateAuth']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminInitiateAuthKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminInitiateAuth']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminInitiateAuth']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminInitiateAuth']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminInitiateAuth']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminInitiateAuth']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminInitiateAuth'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminLinkProviderForUserKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminLinkProviderForUser',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminLinkProviderForUser',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceAdminLinkProviderForUser<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminLinkProviderForUser']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminLinkProviderForUser']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminLinkProviderForUser']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminLinkProviderForUser']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminLinkProviderForUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminLinkProviderForUser']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminLinkProviderForUser']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminLinkProviderForUser']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminLinkProviderForUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminLinkProviderForUser']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminLinkProviderForUser'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminListDevicesKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListDevices',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListDevices',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceAdminListDevices<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListDevices']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListDevices']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListDevices']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListDevices']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminListDevicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListDevices']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListDevices']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListDevices']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListDevices']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListDevices']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListDevices'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminListGroupsForUserKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListGroupsForUser',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListGroupsForUser',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceAdminListGroupsForUser<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListGroupsForUser']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListGroupsForUser']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListGroupsForUser']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListGroupsForUser']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminListGroupsForUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListGroupsForUser']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListGroupsForUser']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListGroupsForUser']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListGroupsForUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListGroupsForUser']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListGroupsForUser'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminListUserAuthEventsKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListUserAuthEvents',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListUserAuthEvents',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceAdminListUserAuthEvents<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListUserAuthEvents']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListUserAuthEvents']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListUserAuthEvents']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListUserAuthEvents']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminListUserAuthEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListUserAuthEvents']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListUserAuthEvents']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListUserAuthEvents']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListUserAuthEvents']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListUserAuthEvents']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListUserAuthEvents'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminRemoveUserFromGroupKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRemoveUserFromGroup',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRemoveUserFromGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceAdminRemoveUserFromGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRemoveUserFromGroup']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRemoveUserFromGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRemoveUserFromGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRemoveUserFromGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminRemoveUserFromGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRemoveUserFromGroup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRemoveUserFromGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRemoveUserFromGroup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRemoveUserFromGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRemoveUserFromGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRemoveUserFromGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminResetUserPasswordKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminResetUserPassword',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminResetUserPassword',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceAdminResetUserPassword<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminResetUserPassword']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminResetUserPassword']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminResetUserPassword']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminResetUserPassword']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminResetUserPasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminResetUserPassword']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminResetUserPassword']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminResetUserPassword']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminResetUserPassword']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminResetUserPassword']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminResetUserPassword'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminRespondToAuthChallengeKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRespondToAuthChallenge',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRespondToAuthChallenge',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceAdminRespondToAuthChallenge<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRespondToAuthChallenge']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRespondToAuthChallenge']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRespondToAuthChallenge']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRespondToAuthChallenge']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminRespondToAuthChallengeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRespondToAuthChallenge']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRespondToAuthChallenge']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRespondToAuthChallenge']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRespondToAuthChallenge']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRespondToAuthChallenge']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRespondToAuthChallenge'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserMFAPreferenceKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserMFAPreference',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserMFAPreference',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserMFAPreference<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserMFAPreference']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserMFAPreference']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserMFAPreference']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserMFAPreference']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserMFAPreferenceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserMFAPreference']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserMFAPreference']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserMFAPreference']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserMFAPreference']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserMFAPreference']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserMFAPreference'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserPasswordKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserPassword',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserPassword',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserPassword<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserPassword']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserPassword']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserPassword']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserPassword']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserPasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserPassword']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserPassword']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserPassword']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserPassword']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserPassword']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserPassword'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserSettingsKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserSettings',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserSettings',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserSettings']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserSettings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserSettings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserSettings']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserSettings']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserSettings']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserSettings']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserSettings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserSettings']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserSettings'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateAuthEventFeedbackKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateAuthEventFeedback',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateAuthEventFeedback',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateAuthEventFeedback<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateAuthEventFeedback']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateAuthEventFeedback']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateAuthEventFeedback']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateAuthEventFeedback']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateAuthEventFeedbackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateAuthEventFeedback']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateAuthEventFeedback']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateAuthEventFeedback']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateAuthEventFeedback']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateAuthEventFeedback']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateAuthEventFeedback'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateDeviceStatusKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateDeviceStatus',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateDeviceStatus',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateDeviceStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateDeviceStatus']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateDeviceStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateDeviceStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateDeviceStatus']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateDeviceStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateDeviceStatus']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateDeviceStatus']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateDeviceStatus']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateDeviceStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateDeviceStatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateDeviceStatus'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateUserAttributesKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateUserAttributes',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateUserAttributes',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateUserAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateUserAttributes']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateUserAttributes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateUserAttributes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateUserAttributes']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateUserAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateUserAttributes']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateUserAttributes']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateUserAttributes']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateUserAttributes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateUserAttributes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateUserAttributes'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminUserGlobalSignOutKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUserGlobalSignOut',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUserGlobalSignOut',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceAdminUserGlobalSignOut<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUserGlobalSignOut']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUserGlobalSignOut']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUserGlobalSignOut']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUserGlobalSignOut']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceAdminUserGlobalSignOutKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUserGlobalSignOut']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUserGlobalSignOut']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUserGlobalSignOut']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUserGlobalSignOut']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUserGlobalSignOut']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUserGlobalSignOut'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceAssociateSoftwareTokenKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.AssociateSoftwareToken',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AssociateSoftwareToken',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceAssociateSoftwareToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AssociateSoftwareToken']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AssociateSoftwareToken']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AssociateSoftwareToken']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AssociateSoftwareToken']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceAssociateSoftwareTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AssociateSoftwareToken']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AssociateSoftwareToken']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AssociateSoftwareToken']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AssociateSoftwareToken']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.AssociateSoftwareToken']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.AssociateSoftwareToken'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceChangePasswordKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.ChangePassword',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ChangePassword',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceChangePassword<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ChangePassword']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ChangePassword']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ChangePassword']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ChangePassword']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceChangePasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ChangePassword']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ChangePassword']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ChangePassword']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ChangePassword']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ChangePassword']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.ChangePassword'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceConfirmDeviceKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmDevice',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmDevice',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceConfirmDevice<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmDevice']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmDevice']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmDevice']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmDevice']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceConfirmDeviceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmDevice']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmDevice']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmDevice']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmDevice']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmDevice']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmDevice'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceConfirmForgotPasswordKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmForgotPassword',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmForgotPassword',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceConfirmForgotPassword<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmForgotPassword']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmForgotPassword']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmForgotPassword']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmForgotPassword']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceConfirmForgotPasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmForgotPassword']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmForgotPassword']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmForgotPassword']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmForgotPassword']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmForgotPassword']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmForgotPassword'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceConfirmSignUpKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmSignUp',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmSignUp',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceConfirmSignUp<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmSignUp']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmSignUp']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmSignUp']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmSignUp']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceConfirmSignUpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmSignUp']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmSignUp']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmSignUp']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmSignUp']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmSignUp']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmSignUp'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceCreateGroupKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.CreateGroup',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.CreateGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceCreateGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateGroup']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceCreateGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateGroup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateGroup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.CreateGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceCreateIdentityProviderKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.CreateIdentityProvider',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.CreateIdentityProvider',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceCreateIdentityProvider<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateIdentityProvider']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateIdentityProvider']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateIdentityProvider']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateIdentityProvider']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceCreateIdentityProviderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateIdentityProvider']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateIdentityProvider']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateIdentityProvider']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateIdentityProvider']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateIdentityProvider']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.CreateIdentityProvider'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceCreateResourceServerKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.CreateResourceServer',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.CreateResourceServer',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceCreateResourceServer<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateResourceServer']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateResourceServer']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateResourceServer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateResourceServer']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceCreateResourceServerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateResourceServer']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateResourceServer']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateResourceServer']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateResourceServer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateResourceServer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.CreateResourceServer'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceCreateUserImportJobKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserImportJob',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserImportJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceCreateUserImportJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserImportJob']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserImportJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserImportJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserImportJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceCreateUserImportJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserImportJob']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserImportJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserImportJob']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserImportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserImportJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserImportJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPool',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPool',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPool<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPool']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPool']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPool']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPool']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPool']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPool']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPool']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPool']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPool']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPool'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolClientKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolClient',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolClient',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolClient<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolClient']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolClient']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolClient']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolClient']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolClientKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolClient']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolClient']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolClient']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolClient']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolClient']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolClient'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolDomainKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolDomain',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolDomain',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolDomain<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolDomain']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolDomain']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolDomain']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolDomain']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolDomain']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolDomain']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolDomain']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolDomain']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolDomain'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteGroupKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteGroup',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceDeleteGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteGroup']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteGroup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteGroup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteIdentityProviderKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteIdentityProvider',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteIdentityProvider',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceDeleteIdentityProvider<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteIdentityProvider']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteIdentityProvider']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteIdentityProvider']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteIdentityProvider']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteIdentityProviderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteIdentityProvider']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteIdentityProvider']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteIdentityProvider']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteIdentityProvider']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteIdentityProvider']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteIdentityProvider'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteResourceServerKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteResourceServer',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteResourceServer',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceDeleteResourceServer<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteResourceServer']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteResourceServer']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteResourceServer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteResourceServer']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteResourceServerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteResourceServer']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteResourceServer']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteResourceServer']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteResourceServer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteResourceServer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteResourceServer'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUser',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUser',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceDeleteUser<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUser']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUser']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUser']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUser']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUser']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUser']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUser']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUser']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUser'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserAttributesKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserAttributes',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserAttributes',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserAttributes']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserAttributes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserAttributes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserAttributes']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserAttributes']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserAttributes']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserAttributes']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserAttributes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserAttributes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserAttributes'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPool',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPool',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPool<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPool']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPool']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPool']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPool']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPool']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPool']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPool']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPool']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPool']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPool'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolClientKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolClient',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolClient',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolClient<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolClient']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolClient']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolClient']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolClient']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolClientKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolClient']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolClient']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolClient']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolClient']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolClient']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolClient'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolDomainKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolDomain',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolDomain',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolDomain<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolDomain']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolDomain']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolDomain']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolDomain']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolDomain']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolDomain']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolDomain']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolDomain']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolDomain'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeIdentityProviderKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeIdentityProvider',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeIdentityProvider',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceDescribeIdentityProvider<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeIdentityProvider']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeIdentityProvider']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeIdentityProvider']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeIdentityProvider']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeIdentityProviderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeIdentityProvider']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeIdentityProvider']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeIdentityProvider']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeIdentityProvider']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeIdentityProvider']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeIdentityProvider'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeResourceServerKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeResourceServer',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeResourceServer',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceDescribeResourceServer<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeResourceServer']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeResourceServer']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeResourceServer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeResourceServer']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeResourceServerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeResourceServer']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeResourceServer']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeResourceServer']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeResourceServer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeResourceServer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeResourceServer'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeRiskConfigurationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeRiskConfiguration',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeRiskConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceDescribeRiskConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeRiskConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeRiskConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeRiskConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeRiskConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeRiskConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeRiskConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeRiskConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeRiskConfiguration']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeRiskConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeRiskConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeRiskConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserImportJobKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserImportJob',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserImportJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserImportJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserImportJob']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserImportJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserImportJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserImportJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserImportJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserImportJob']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserImportJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserImportJob']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserImportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserImportJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserImportJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPool',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPool',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPool<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPool']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPool']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPool']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPool']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPool']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPool']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPool']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPool']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPool']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPool'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolClientKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolClient',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolClient',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolClient<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolClient']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolClient']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolClient']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolClient']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolClientKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolClient']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolClient']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolClient']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolClient']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolClient']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolClient'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolDomainKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolDomain',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolDomain',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolDomain<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolDomain']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolDomain']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolDomain']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolDomain']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolDomain']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolDomain']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolDomain']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolDomain']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolDomain'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceForgetDeviceKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.ForgetDevice',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ForgetDevice',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceForgetDevice<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ForgetDevice']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ForgetDevice']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ForgetDevice']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ForgetDevice']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceForgetDeviceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ForgetDevice']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ForgetDevice']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ForgetDevice']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ForgetDevice']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ForgetDevice']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.ForgetDevice'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceForgotPasswordKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.ForgotPassword',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ForgotPassword',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceForgotPassword<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ForgotPassword']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ForgotPassword']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ForgotPassword']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ForgotPassword']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceForgotPasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ForgotPassword']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ForgotPassword']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ForgotPassword']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ForgotPassword']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ForgotPassword']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.ForgotPassword'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceGetCSVHeaderKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.GetCSVHeader',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetCSVHeader',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceGetCSVHeader<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetCSVHeader']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetCSVHeader']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetCSVHeader']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetCSVHeader']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceGetCSVHeaderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetCSVHeader']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetCSVHeader']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetCSVHeader']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetCSVHeader']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetCSVHeader']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.GetCSVHeader'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceGetDeviceKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.GetDevice',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetDevice',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceGetDevice<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetDevice']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetDevice']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetDevice']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetDevice']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceGetDeviceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetDevice']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetDevice']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetDevice']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetDevice']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetDevice']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.GetDevice'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceGetGroupKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.GetGroup',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceGetGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetGroup']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceGetGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetGroup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetGroup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.GetGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceGetIdentityProviderByIdentifierKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.GetIdentityProviderByIdentifier',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetIdentityProviderByIdentifier',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceGetIdentityProviderByIdentifier<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetIdentityProviderByIdentifier']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetIdentityProviderByIdentifier']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetIdentityProviderByIdentifier']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetIdentityProviderByIdentifier']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetAWSCognitoIdentityProviderServiceGetIdentityProviderByIdentifierKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetIdentityProviderByIdentifier']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetIdentityProviderByIdentifier']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetIdentityProviderByIdentifier']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetIdentityProviderByIdentifier']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetIdentityProviderByIdentifier']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.GetIdentityProviderByIdentifier'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceGetLogDeliveryConfigurationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.GetLogDeliveryConfiguration',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetLogDeliveryConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceGetLogDeliveryConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetLogDeliveryConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetLogDeliveryConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetLogDeliveryConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetLogDeliveryConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceGetLogDeliveryConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetLogDeliveryConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetLogDeliveryConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetLogDeliveryConfiguration']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetLogDeliveryConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetLogDeliveryConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.GetLogDeliveryConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceGetSigningCertificateKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.GetSigningCertificate',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetSigningCertificate',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceGetSigningCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetSigningCertificate']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetSigningCertificate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetSigningCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetSigningCertificate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceGetSigningCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetSigningCertificate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetSigningCertificate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetSigningCertificate']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetSigningCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetSigningCertificate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.GetSigningCertificate'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceGetUICustomizationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.GetUICustomization',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetUICustomization',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceGetUICustomization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUICustomization']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUICustomization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUICustomization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUICustomization']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceGetUICustomizationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUICustomization']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUICustomization']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUICustomization']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUICustomization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUICustomization']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.GetUICustomization'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceGetUserKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.GetUser',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetUser',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceGetUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUser']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUser']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUser']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUser']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceGetUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUser']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUser']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUser']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUser']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.GetUser'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceGetUserAttributeVerificationCodeKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserAttributeVerificationCode',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserAttributeVerificationCode',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceGetUserAttributeVerificationCode<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserAttributeVerificationCode']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserAttributeVerificationCode']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserAttributeVerificationCode']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserAttributeVerificationCode']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetAWSCognitoIdentityProviderServiceGetUserAttributeVerificationCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserAttributeVerificationCode']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserAttributeVerificationCode']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserAttributeVerificationCode']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserAttributeVerificationCode']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserAttributeVerificationCode']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserAttributeVerificationCode'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceGetUserPoolMfaConfigKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserPoolMfaConfig',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserPoolMfaConfig',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceGetUserPoolMfaConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserPoolMfaConfig']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserPoolMfaConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserPoolMfaConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserPoolMfaConfig']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceGetUserPoolMfaConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserPoolMfaConfig']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserPoolMfaConfig']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserPoolMfaConfig']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserPoolMfaConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserPoolMfaConfig']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserPoolMfaConfig'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceGlobalSignOutKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.GlobalSignOut',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.GlobalSignOut',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceGlobalSignOut<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GlobalSignOut']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GlobalSignOut']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GlobalSignOut']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GlobalSignOut']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceGlobalSignOutKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GlobalSignOut']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GlobalSignOut']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GlobalSignOut']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GlobalSignOut']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.GlobalSignOut']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.GlobalSignOut'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceInitiateAuthKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.InitiateAuth',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.InitiateAuth',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceInitiateAuth<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.InitiateAuth']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.InitiateAuth']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.InitiateAuth']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.InitiateAuth']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceInitiateAuthKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.InitiateAuth']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.InitiateAuth']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.InitiateAuth']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.InitiateAuth']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.InitiateAuth']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.InitiateAuth'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceListDevicesKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.ListDevices',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListDevices',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceListDevices<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListDevices']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListDevices']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListDevices']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListDevices']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceListDevicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListDevices']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListDevices']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListDevices']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListDevices']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListDevices']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.ListDevices'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceListGroupsKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.ListGroups',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListGroups',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceListGroups<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListGroups']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListGroups']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListGroups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListGroups']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceListGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListGroups']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListGroups']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListGroups']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListGroups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.ListGroups'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceListIdentityProvidersKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.ListIdentityProviders',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListIdentityProviders',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceListIdentityProviders<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListIdentityProviders']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListIdentityProviders']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListIdentityProviders']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListIdentityProviders']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceListIdentityProvidersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListIdentityProviders']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListIdentityProviders']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListIdentityProviders']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListIdentityProviders']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListIdentityProviders']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.ListIdentityProviders'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceListResourceServersKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.ListResourceServers',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListResourceServers',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceListResourceServers<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListResourceServers']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListResourceServers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListResourceServers']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListResourceServers']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceListResourceServersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListResourceServers']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListResourceServers']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListResourceServers']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListResourceServers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListResourceServers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.ListResourceServers'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceListTagsForResourceKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.ListTagsForResource',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListTagsForResource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListTagsForResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListTagsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListTagsForResource']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.ListTagsForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceListUserImportJobsKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserImportJobs',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserImportJobs',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceListUserImportJobs<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserImportJobs']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserImportJobs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserImportJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserImportJobs']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceListUserImportJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserImportJobs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserImportJobs']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserImportJobs']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserImportJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserImportJobs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserImportJobs'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceListUserPoolClientsKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPoolClients',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPoolClients',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceListUserPoolClients<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPoolClients']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPoolClients']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPoolClients']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPoolClients']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceListUserPoolClientsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPoolClients']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPoolClients']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPoolClients']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPoolClients']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPoolClients']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPoolClients'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceListUserPoolsKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPools',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPools',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceListUserPools<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPools']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPools']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPools']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPools']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceListUserPoolsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPools']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPools']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPools']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPools']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPools']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPools'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceListUsersKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsers',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsers',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceListUsers<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsers']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsers']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsers']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceListUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsers']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsers']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsers']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsers'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceListUsersInGroupKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsersInGroup',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsersInGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceListUsersInGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsersInGroup']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsersInGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsersInGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsersInGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceListUsersInGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsersInGroup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsersInGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsersInGroup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsersInGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsersInGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsersInGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceResendConfirmationCodeKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.ResendConfirmationCode',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ResendConfirmationCode',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceResendConfirmationCode<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ResendConfirmationCode']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ResendConfirmationCode']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ResendConfirmationCode']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ResendConfirmationCode']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceResendConfirmationCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ResendConfirmationCode']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ResendConfirmationCode']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ResendConfirmationCode']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ResendConfirmationCode']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.ResendConfirmationCode']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.ResendConfirmationCode'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceRespondToAuthChallengeKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.RespondToAuthChallenge',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.RespondToAuthChallenge',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceRespondToAuthChallenge<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.RespondToAuthChallenge']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.RespondToAuthChallenge']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.RespondToAuthChallenge']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.RespondToAuthChallenge']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceRespondToAuthChallengeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.RespondToAuthChallenge']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.RespondToAuthChallenge']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.RespondToAuthChallenge']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.RespondToAuthChallenge']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.RespondToAuthChallenge']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.RespondToAuthChallenge'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceRevokeTokenKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.RevokeToken',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.RevokeToken',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceRevokeToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.RevokeToken']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.RevokeToken']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.RevokeToken']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.RevokeToken']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceRevokeTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.RevokeToken']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.RevokeToken']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.RevokeToken']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.RevokeToken']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.RevokeToken']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.RevokeToken'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceSetLogDeliveryConfigurationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.SetLogDeliveryConfiguration',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.SetLogDeliveryConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceSetLogDeliveryConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetLogDeliveryConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetLogDeliveryConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetLogDeliveryConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetLogDeliveryConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceSetLogDeliveryConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetLogDeliveryConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetLogDeliveryConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetLogDeliveryConfiguration']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetLogDeliveryConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetLogDeliveryConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.SetLogDeliveryConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceSetRiskConfigurationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.SetRiskConfiguration',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.SetRiskConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceSetRiskConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetRiskConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetRiskConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetRiskConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetRiskConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceSetRiskConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetRiskConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetRiskConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetRiskConfiguration']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetRiskConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetRiskConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.SetRiskConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceSetUICustomizationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.SetUICustomization',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.SetUICustomization',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceSetUICustomization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUICustomization']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUICustomization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUICustomization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUICustomization']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceSetUICustomizationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUICustomization']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUICustomization']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUICustomization']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUICustomization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUICustomization']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.SetUICustomization'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceSetUserMFAPreferenceKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserMFAPreference',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserMFAPreference',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceSetUserMFAPreference<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserMFAPreference']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserMFAPreference']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserMFAPreference']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserMFAPreference']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceSetUserMFAPreferenceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserMFAPreference']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserMFAPreference']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserMFAPreference']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserMFAPreference']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserMFAPreference']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserMFAPreference'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceSetUserPoolMfaConfigKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserPoolMfaConfig',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserPoolMfaConfig',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceSetUserPoolMfaConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserPoolMfaConfig']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserPoolMfaConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserPoolMfaConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserPoolMfaConfig']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceSetUserPoolMfaConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserPoolMfaConfig']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserPoolMfaConfig']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserPoolMfaConfig']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserPoolMfaConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserPoolMfaConfig']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserPoolMfaConfig'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceSetUserSettingsKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserSettings',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserSettings',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceSetUserSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserSettings']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserSettings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserSettings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserSettings']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceSetUserSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserSettings']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserSettings']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserSettings']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserSettings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserSettings']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserSettings'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceSignUpKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.SignUp',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.SignUp',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceSignUp<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SignUp']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SignUp']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SignUp']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SignUp']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceSignUpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SignUp']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SignUp']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SignUp']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SignUp']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.SignUp']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.SignUp'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceStartUserImportJobKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.StartUserImportJob',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.StartUserImportJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceStartUserImportJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.StartUserImportJob']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.StartUserImportJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.StartUserImportJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.StartUserImportJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceStartUserImportJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.StartUserImportJob']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.StartUserImportJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.StartUserImportJob']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.StartUserImportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.StartUserImportJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.StartUserImportJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceStopUserImportJobKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.StopUserImportJob',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.StopUserImportJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceStopUserImportJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.StopUserImportJob']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.StopUserImportJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.StopUserImportJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.StopUserImportJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceStopUserImportJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.StopUserImportJob']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.StopUserImportJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.StopUserImportJob']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.StopUserImportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.StopUserImportJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.StopUserImportJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceTagResourceKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.TagResource',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.TagResource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.TagResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.TagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.TagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceTagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.TagResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.TagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.TagResource']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.TagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.TagResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceUntagResourceKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.UntagResource',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UntagResource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UntagResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UntagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceUntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UntagResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UntagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UntagResource']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.UntagResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateAuthEventFeedbackKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateAuthEventFeedback',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateAuthEventFeedback',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceUpdateAuthEventFeedback<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateAuthEventFeedback']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateAuthEventFeedback']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateAuthEventFeedback']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateAuthEventFeedback']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateAuthEventFeedbackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateAuthEventFeedback']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateAuthEventFeedback']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateAuthEventFeedback']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateAuthEventFeedback']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateAuthEventFeedback']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateAuthEventFeedback'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateDeviceStatusKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateDeviceStatus',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateDeviceStatus',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceUpdateDeviceStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateDeviceStatus']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateDeviceStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateDeviceStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateDeviceStatus']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateDeviceStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateDeviceStatus']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateDeviceStatus']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateDeviceStatus']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateDeviceStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateDeviceStatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateDeviceStatus'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateGroupKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateGroup',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceUpdateGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateGroup']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateGroup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateGroup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateIdentityProviderKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateIdentityProvider',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateIdentityProvider',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceUpdateIdentityProvider<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateIdentityProvider']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateIdentityProvider']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateIdentityProvider']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateIdentityProvider']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateIdentityProviderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateIdentityProvider']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateIdentityProvider']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateIdentityProvider']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateIdentityProvider']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateIdentityProvider']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateIdentityProvider'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateResourceServerKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateResourceServer',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateResourceServer',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceUpdateResourceServer<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateResourceServer']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateResourceServer']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateResourceServer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateResourceServer']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateResourceServerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateResourceServer']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateResourceServer']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateResourceServer']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateResourceServer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateResourceServer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateResourceServer'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserAttributesKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserAttributes',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserAttributes',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserAttributes']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserAttributes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserAttributes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserAttributes']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserAttributes']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserAttributes']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserAttributes']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserAttributes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserAttributes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserAttributes'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPool',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPool',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPool<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPool']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPool']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPool']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPool']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPool']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPool']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPool']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPool']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPool']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPool'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolClientKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolClient',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolClient',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolClient<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolClient']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolClient']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolClient']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolClient']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolClientKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolClient']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolClient']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolClient']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolClient']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolClient']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolClient'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolDomainKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolDomain',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolDomain',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolDomain<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolDomain']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolDomain']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolDomain']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolDomain']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolDomain']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolDomain']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolDomain']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolDomain']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolDomain'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceVerifySoftwareTokenKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.VerifySoftwareToken',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.VerifySoftwareToken',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceVerifySoftwareToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.VerifySoftwareToken']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.VerifySoftwareToken']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.VerifySoftwareToken']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.VerifySoftwareToken']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceVerifySoftwareTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.VerifySoftwareToken']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.VerifySoftwareToken']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.VerifySoftwareToken']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.VerifySoftwareToken']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.VerifySoftwareToken']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.VerifySoftwareToken'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityProviderServiceVerifyUserAttributeKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityProviderService.VerifyUserAttribute',
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.VerifyUserAttribute',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityProviderServiceVerifyUserAttribute<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.VerifyUserAttribute']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.VerifyUserAttribute']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.VerifyUserAttribute']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.VerifyUserAttribute']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityProviderServiceVerifyUserAttributeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.VerifyUserAttribute']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.VerifyUserAttribute']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.VerifyUserAttribute']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.VerifyUserAttribute']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityProviderService.VerifyUserAttribute']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityProviderService.VerifyUserAttribute'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
