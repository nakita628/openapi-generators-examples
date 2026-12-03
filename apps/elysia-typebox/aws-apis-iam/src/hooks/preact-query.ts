import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getActionAddClientIDToOpenIDConnectProviderKey() {
  return ['#Action=AddClientIDToOpenIDConnectProvider'] as const
}

export function getActionAddRoleToInstanceProfileKey() {
  return ['#Action=AddRoleToInstanceProfile'] as const
}

export function getActionAddUserToGroupKey() {
  return ['#Action=AddUserToGroup'] as const
}

export function getActionAttachGroupPolicyKey() {
  return ['#Action=AttachGroupPolicy'] as const
}

export function getActionAttachRolePolicyKey() {
  return ['#Action=AttachRolePolicy'] as const
}

export function getActionAttachUserPolicyKey() {
  return ['#Action=AttachUserPolicy'] as const
}

export function getActionChangePasswordKey() {
  return ['#Action=ChangePassword'] as const
}

export function getActionCreateAccessKeyKey() {
  return ['#Action=CreateAccessKey'] as const
}

export function getActionCreateAccountAliasKey() {
  return ['#Action=CreateAccountAlias'] as const
}

export function getActionCreateGroupKey() {
  return ['#Action=CreateGroup'] as const
}

export function getActionCreateInstanceProfileKey() {
  return ['#Action=CreateInstanceProfile'] as const
}

export function getActionCreateLoginProfileKey() {
  return ['#Action=CreateLoginProfile'] as const
}

export function getActionCreateOpenIDConnectProviderKey() {
  return ['#Action=CreateOpenIDConnectProvider'] as const
}

export function getActionCreatePolicyKey() {
  return ['#Action=CreatePolicy'] as const
}

export function getActionCreatePolicyVersionKey() {
  return ['#Action=CreatePolicyVersion'] as const
}

export function getActionCreateRoleKey() {
  return ['#Action=CreateRole'] as const
}

export function getActionCreateSAMLProviderKey() {
  return ['#Action=CreateSAMLProvider'] as const
}

export function getActionCreateServiceLinkedRoleKey() {
  return ['#Action=CreateServiceLinkedRole'] as const
}

export function getActionCreateServiceSpecificCredentialKey() {
  return ['#Action=CreateServiceSpecificCredential'] as const
}

export function getActionCreateUserKey() {
  return ['#Action=CreateUser'] as const
}

export function getActionCreateVirtualMFADeviceKey() {
  return ['#Action=CreateVirtualMFADevice'] as const
}

export function getActionDeactivateMFADeviceKey() {
  return ['#Action=DeactivateMFADevice'] as const
}

export function getActionDeleteAccessKeyKey() {
  return ['#Action=DeleteAccessKey'] as const
}

export function getActionDeleteAccountAliasKey() {
  return ['#Action=DeleteAccountAlias'] as const
}

export function getActionDeleteAccountPasswordPolicyKey() {
  return ['#Action=DeleteAccountPasswordPolicy'] as const
}

export function getActionDeleteGroupKey() {
  return ['#Action=DeleteGroup'] as const
}

export function getActionDeleteGroupPolicyKey() {
  return ['#Action=DeleteGroupPolicy'] as const
}

export function getActionDeleteInstanceProfileKey() {
  return ['#Action=DeleteInstanceProfile'] as const
}

export function getActionDeleteLoginProfileKey() {
  return ['#Action=DeleteLoginProfile'] as const
}

export function getActionDeleteOpenIDConnectProviderKey() {
  return ['#Action=DeleteOpenIDConnectProvider'] as const
}

export function getActionDeletePolicyKey() {
  return ['#Action=DeletePolicy'] as const
}

export function getActionDeletePolicyVersionKey() {
  return ['#Action=DeletePolicyVersion'] as const
}

export function getActionDeleteRoleKey() {
  return ['#Action=DeleteRole'] as const
}

export function getActionDeleteRolePermissionsBoundaryKey() {
  return ['#Action=DeleteRolePermissionsBoundary'] as const
}

export function getActionDeleteRolePolicyKey() {
  return ['#Action=DeleteRolePolicy'] as const
}

export function getActionDeleteSAMLProviderKey() {
  return ['#Action=DeleteSAMLProvider'] as const
}

export function getActionDeleteSSHPublicKeyKey() {
  return ['#Action=DeleteSSHPublicKey'] as const
}

export function getActionDeleteServerCertificateKey() {
  return ['#Action=DeleteServerCertificate'] as const
}

export function getActionDeleteServiceLinkedRoleKey() {
  return ['#Action=DeleteServiceLinkedRole'] as const
}

export function getActionDeleteServiceSpecificCredentialKey() {
  return ['#Action=DeleteServiceSpecificCredential'] as const
}

export function getActionDeleteSigningCertificateKey() {
  return ['#Action=DeleteSigningCertificate'] as const
}

export function getActionDeleteUserKey() {
  return ['#Action=DeleteUser'] as const
}

export function getActionDeleteUserPermissionsBoundaryKey() {
  return ['#Action=DeleteUserPermissionsBoundary'] as const
}

export function getActionDeleteUserPolicyKey() {
  return ['#Action=DeleteUserPolicy'] as const
}

export function getActionDeleteVirtualMFADeviceKey() {
  return ['#Action=DeleteVirtualMFADevice'] as const
}

export function getActionDetachGroupPolicyKey() {
  return ['#Action=DetachGroupPolicy'] as const
}

export function getActionDetachRolePolicyKey() {
  return ['#Action=DetachRolePolicy'] as const
}

export function getActionDetachUserPolicyKey() {
  return ['#Action=DetachUserPolicy'] as const
}

export function getActionEnableMFADeviceKey() {
  return ['#Action=EnableMFADevice'] as const
}

export function getActionGenerateCredentialReportKey() {
  return ['#Action=GenerateCredentialReport'] as const
}

export function getActionGenerateOrganizationsAccessReportKey() {
  return ['#Action=GenerateOrganizationsAccessReport'] as const
}

export function getActionGenerateServiceLastAccessedDetailsKey() {
  return ['#Action=GenerateServiceLastAccessedDetails'] as const
}

export function getActionGetAccessKeyLastUsedKey() {
  return ['#Action=GetAccessKeyLastUsed'] as const
}

export function getActionGetAccountAuthorizationDetailsKey() {
  return ['#Action=GetAccountAuthorizationDetails'] as const
}

export function getActionGetAccountPasswordPolicyKey() {
  return ['#Action=GetAccountPasswordPolicy'] as const
}

export function getActionGetAccountSummaryKey() {
  return ['#Action=GetAccountSummary'] as const
}

export function getActionGetContextKeysForCustomPolicyKey() {
  return ['#Action=GetContextKeysForCustomPolicy'] as const
}

export function getActionGetContextKeysForPrincipalPolicyKey() {
  return ['#Action=GetContextKeysForPrincipalPolicy'] as const
}

export function getActionGetCredentialReportKey() {
  return ['#Action=GetCredentialReport'] as const
}

export function getActionGetGroupKey() {
  return ['#Action=GetGroup'] as const
}

export function getActionGetGroupPolicyKey() {
  return ['#Action=GetGroupPolicy'] as const
}

export function getActionGetInstanceProfileKey() {
  return ['#Action=GetInstanceProfile'] as const
}

export function getActionGetLoginProfileKey() {
  return ['#Action=GetLoginProfile'] as const
}

export function getActionGetMFADeviceKey() {
  return ['#Action=GetMFADevice'] as const
}

export function getActionGetOpenIDConnectProviderKey() {
  return ['#Action=GetOpenIDConnectProvider'] as const
}

export function getActionGetOrganizationsAccessReportKey() {
  return ['#Action=GetOrganizationsAccessReport'] as const
}

export function getActionGetPolicyKey() {
  return ['#Action=GetPolicy'] as const
}

export function getActionGetPolicyVersionKey() {
  return ['#Action=GetPolicyVersion'] as const
}

export function getActionGetRoleKey() {
  return ['#Action=GetRole'] as const
}

export function getActionGetRolePolicyKey() {
  return ['#Action=GetRolePolicy'] as const
}

export function getActionGetSAMLProviderKey() {
  return ['#Action=GetSAMLProvider'] as const
}

export function getActionGetSSHPublicKeyKey() {
  return ['#Action=GetSSHPublicKey'] as const
}

export function getActionGetServerCertificateKey() {
  return ['#Action=GetServerCertificate'] as const
}

export function getActionGetServiceLastAccessedDetailsKey() {
  return ['#Action=GetServiceLastAccessedDetails'] as const
}

export function getActionGetServiceLastAccessedDetailsWithEntitiesKey() {
  return ['#Action=GetServiceLastAccessedDetailsWithEntities'] as const
}

export function getActionGetServiceLinkedRoleDeletionStatusKey() {
  return ['#Action=GetServiceLinkedRoleDeletionStatus'] as const
}

export function getActionGetUserKey() {
  return ['#Action=GetUser'] as const
}

export function getActionGetUserPolicyKey() {
  return ['#Action=GetUserPolicy'] as const
}

export function getActionListAccessKeysKey() {
  return ['#Action=ListAccessKeys'] as const
}

export function getActionListAccountAliasesKey() {
  return ['#Action=ListAccountAliases'] as const
}

export function getActionListAttachedGroupPoliciesKey() {
  return ['#Action=ListAttachedGroupPolicies'] as const
}

export function getActionListAttachedRolePoliciesKey() {
  return ['#Action=ListAttachedRolePolicies'] as const
}

export function getActionListAttachedUserPoliciesKey() {
  return ['#Action=ListAttachedUserPolicies'] as const
}

export function getActionListEntitiesForPolicyKey() {
  return ['#Action=ListEntitiesForPolicy'] as const
}

export function getActionListGroupPoliciesKey() {
  return ['#Action=ListGroupPolicies'] as const
}

export function getActionListGroupsKey() {
  return ['#Action=ListGroups'] as const
}

export function getActionListGroupsForUserKey() {
  return ['#Action=ListGroupsForUser'] as const
}

export function getActionListInstanceProfileTagsKey() {
  return ['#Action=ListInstanceProfileTags'] as const
}

export function getActionListInstanceProfilesKey() {
  return ['#Action=ListInstanceProfiles'] as const
}

export function getActionListInstanceProfilesForRoleKey() {
  return ['#Action=ListInstanceProfilesForRole'] as const
}

export function getActionListMFADeviceTagsKey() {
  return ['#Action=ListMFADeviceTags'] as const
}

export function getActionListMFADevicesKey() {
  return ['#Action=ListMFADevices'] as const
}

export function getActionListOpenIDConnectProviderTagsKey() {
  return ['#Action=ListOpenIDConnectProviderTags'] as const
}

export function getActionListOpenIDConnectProvidersKey() {
  return ['#Action=ListOpenIDConnectProviders'] as const
}

export function getActionListPoliciesKey() {
  return ['#Action=ListPolicies'] as const
}

export function getActionListPoliciesGrantingServiceAccessKey() {
  return ['#Action=ListPoliciesGrantingServiceAccess'] as const
}

export function getActionListPolicyTagsKey() {
  return ['#Action=ListPolicyTags'] as const
}

export function getActionListPolicyVersionsKey() {
  return ['#Action=ListPolicyVersions'] as const
}

export function getActionListRolePoliciesKey() {
  return ['#Action=ListRolePolicies'] as const
}

export function getActionListRoleTagsKey() {
  return ['#Action=ListRoleTags'] as const
}

export function getActionListRolesKey() {
  return ['#Action=ListRoles'] as const
}

export function getActionListSAMLProviderTagsKey() {
  return ['#Action=ListSAMLProviderTags'] as const
}

export function getActionListSAMLProvidersKey() {
  return ['#Action=ListSAMLProviders'] as const
}

export function getActionListSSHPublicKeysKey() {
  return ['#Action=ListSSHPublicKeys'] as const
}

export function getActionListServerCertificateTagsKey() {
  return ['#Action=ListServerCertificateTags'] as const
}

export function getActionListServerCertificatesKey() {
  return ['#Action=ListServerCertificates'] as const
}

export function getActionListServiceSpecificCredentialsKey() {
  return ['#Action=ListServiceSpecificCredentials'] as const
}

export function getActionListSigningCertificatesKey() {
  return ['#Action=ListSigningCertificates'] as const
}

export function getActionListUserPoliciesKey() {
  return ['#Action=ListUserPolicies'] as const
}

export function getActionListUserTagsKey() {
  return ['#Action=ListUserTags'] as const
}

export function getActionListUsersKey() {
  return ['#Action=ListUsers'] as const
}

export function getActionListVirtualMFADevicesKey() {
  return ['#Action=ListVirtualMFADevices'] as const
}

export function getActionPutGroupPolicyKey() {
  return ['#Action=PutGroupPolicy'] as const
}

export function getActionPutRolePermissionsBoundaryKey() {
  return ['#Action=PutRolePermissionsBoundary'] as const
}

export function getActionPutRolePolicyKey() {
  return ['#Action=PutRolePolicy'] as const
}

export function getActionPutUserPermissionsBoundaryKey() {
  return ['#Action=PutUserPermissionsBoundary'] as const
}

export function getActionPutUserPolicyKey() {
  return ['#Action=PutUserPolicy'] as const
}

export function getActionRemoveClientIDFromOpenIDConnectProviderKey() {
  return ['#Action=RemoveClientIDFromOpenIDConnectProvider'] as const
}

export function getActionRemoveRoleFromInstanceProfileKey() {
  return ['#Action=RemoveRoleFromInstanceProfile'] as const
}

export function getActionRemoveUserFromGroupKey() {
  return ['#Action=RemoveUserFromGroup'] as const
}

export function getActionResetServiceSpecificCredentialKey() {
  return ['#Action=ResetServiceSpecificCredential'] as const
}

export function getActionResyncMFADeviceKey() {
  return ['#Action=ResyncMFADevice'] as const
}

export function getActionSetDefaultPolicyVersionKey() {
  return ['#Action=SetDefaultPolicyVersion'] as const
}

export function getActionSetSecurityTokenServicePreferencesKey() {
  return ['#Action=SetSecurityTokenServicePreferences'] as const
}

export function getActionSimulateCustomPolicyKey() {
  return ['#Action=SimulateCustomPolicy'] as const
}

export function getActionSimulatePrincipalPolicyKey() {
  return ['#Action=SimulatePrincipalPolicy'] as const
}

export function getActionTagInstanceProfileKey() {
  return ['#Action=TagInstanceProfile'] as const
}

export function getActionTagMFADeviceKey() {
  return ['#Action=TagMFADevice'] as const
}

export function getActionTagOpenIDConnectProviderKey() {
  return ['#Action=TagOpenIDConnectProvider'] as const
}

export function getActionTagPolicyKey() {
  return ['#Action=TagPolicy'] as const
}

export function getActionTagRoleKey() {
  return ['#Action=TagRole'] as const
}

export function getActionTagSAMLProviderKey() {
  return ['#Action=TagSAMLProvider'] as const
}

export function getActionTagServerCertificateKey() {
  return ['#Action=TagServerCertificate'] as const
}

export function getActionTagUserKey() {
  return ['#Action=TagUser'] as const
}

export function getActionUntagInstanceProfileKey() {
  return ['#Action=UntagInstanceProfile'] as const
}

export function getActionUntagMFADeviceKey() {
  return ['#Action=UntagMFADevice'] as const
}

export function getActionUntagOpenIDConnectProviderKey() {
  return ['#Action=UntagOpenIDConnectProvider'] as const
}

export function getActionUntagPolicyKey() {
  return ['#Action=UntagPolicy'] as const
}

export function getActionUntagRoleKey() {
  return ['#Action=UntagRole'] as const
}

export function getActionUntagSAMLProviderKey() {
  return ['#Action=UntagSAMLProvider'] as const
}

export function getActionUntagServerCertificateKey() {
  return ['#Action=UntagServerCertificate'] as const
}

export function getActionUntagUserKey() {
  return ['#Action=UntagUser'] as const
}

export function getActionUpdateAccessKeyKey() {
  return ['#Action=UpdateAccessKey'] as const
}

export function getActionUpdateAccountPasswordPolicyKey() {
  return ['#Action=UpdateAccountPasswordPolicy'] as const
}

export function getActionUpdateAssumeRolePolicyKey() {
  return ['#Action=UpdateAssumeRolePolicy'] as const
}

export function getActionUpdateGroupKey() {
  return ['#Action=UpdateGroup'] as const
}

export function getActionUpdateLoginProfileKey() {
  return ['#Action=UpdateLoginProfile'] as const
}

export function getActionUpdateOpenIDConnectProviderThumbprintKey() {
  return ['#Action=UpdateOpenIDConnectProviderThumbprint'] as const
}

export function getActionUpdateRoleKey() {
  return ['#Action=UpdateRole'] as const
}

export function getActionUpdateRoleDescriptionKey() {
  return ['#Action=UpdateRoleDescription'] as const
}

export function getActionUpdateSAMLProviderKey() {
  return ['#Action=UpdateSAMLProvider'] as const
}

export function getActionUpdateSSHPublicKeyKey() {
  return ['#Action=UpdateSSHPublicKey'] as const
}

export function getActionUpdateServerCertificateKey() {
  return ['#Action=UpdateServerCertificate'] as const
}

export function getActionUpdateServiceSpecificCredentialKey() {
  return ['#Action=UpdateServiceSpecificCredential'] as const
}

export function getActionUpdateSigningCertificateKey() {
  return ['#Action=UpdateSigningCertificate'] as const
}

export function getActionUpdateUserKey() {
  return ['#Action=UpdateUser'] as const
}

export function getActionUploadSSHPublicKeyKey() {
  return ['#Action=UploadSSHPublicKey'] as const
}

export function getActionUploadServerCertificateKey() {
  return ['#Action=UploadServerCertificate'] as const
}

export function getActionUploadSigningCertificateKey() {
  return ['#Action=UploadSigningCertificate'] as const
}

export function getActionAddClientIDToOpenIDConnectProviderQueryKey(
  options: Parameters<(typeof client)['#Action=AddClientIDToOpenIDConnectProvider']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=AddClientIDToOpenIDConnectProvider',
    '/#Action=AddClientIDToOpenIDConnectProvider',
    keyArgs,
  ] as const
}

export function getActionAddClientIDToOpenIDConnectProviderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AddClientIDToOpenIDConnectProvider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=AddClientIDToOpenIDConnectProvider']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=AddClientIDToOpenIDConnectProvider']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AddClientIDToOpenIDConnectProvider']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionAddClientIDToOpenIDConnectProviderQueryKey>
  >({
    queryKey: getActionAddClientIDToOpenIDConnectProviderQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=AddClientIDToOpenIDConnectProvider'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionAddClientIDToOpenIDConnectProvider<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AddClientIDToOpenIDConnectProvider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=AddClientIDToOpenIDConnectProvider']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AddClientIDToOpenIDConnectProvider']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionAddClientIDToOpenIDConnectProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AddClientIDToOpenIDConnectProvider']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionAddClientIDToOpenIDConnectProviderQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionAddClientIDToOpenIDConnectProvider<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AddClientIDToOpenIDConnectProvider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=AddClientIDToOpenIDConnectProvider']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AddClientIDToOpenIDConnectProvider']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionAddClientIDToOpenIDConnectProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AddClientIDToOpenIDConnectProvider']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionAddClientIDToOpenIDConnectProviderQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionAddClientIDToOpenIDConnectProviderMutationKey() {
  return [
    '#Action=AddClientIDToOpenIDConnectProvider',
    '/#Action=AddClientIDToOpenIDConnectProvider',
    'POST',
  ] as const
}

export function getPostActionAddClientIDToOpenIDConnectProviderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=AddClientIDToOpenIDConnectProvider']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AddClientIDToOpenIDConnectProvider']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=AddClientIDToOpenIDConnectProvider']['post']>[0]
      options: Parameters<(typeof client)['#Action=AddClientIDToOpenIDConnectProvider']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionAddClientIDToOpenIDConnectProviderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=AddClientIDToOpenIDConnectProvider'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionAddClientIDToOpenIDConnectProvider<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=AddClientIDToOpenIDConnectProvider']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=AddClientIDToOpenIDConnectProvider']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=AddClientIDToOpenIDConnectProvider']['post']>[0]
          options: Parameters<
            (typeof client)['#Action=AddClientIDToOpenIDConnectProvider']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionAddClientIDToOpenIDConnectProviderMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionAddRoleToInstanceProfileQueryKey(
  options: Parameters<(typeof client)['#Action=AddRoleToInstanceProfile']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=AddRoleToInstanceProfile', '/#Action=AddRoleToInstanceProfile', keyArgs] as const
}

export function getActionAddRoleToInstanceProfileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AddRoleToInstanceProfile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AddRoleToInstanceProfile']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=AddRoleToInstanceProfile']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AddRoleToInstanceProfile']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionAddRoleToInstanceProfileQueryKey>
  >({
    queryKey: getActionAddRoleToInstanceProfileQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=AddRoleToInstanceProfile'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionAddRoleToInstanceProfile<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AddRoleToInstanceProfile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AddRoleToInstanceProfile']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AddRoleToInstanceProfile']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionAddRoleToInstanceProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AddRoleToInstanceProfile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionAddRoleToInstanceProfileQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionAddRoleToInstanceProfile<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AddRoleToInstanceProfile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AddRoleToInstanceProfile']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AddRoleToInstanceProfile']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionAddRoleToInstanceProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AddRoleToInstanceProfile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionAddRoleToInstanceProfileQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionAddRoleToInstanceProfileMutationKey() {
  return ['#Action=AddRoleToInstanceProfile', '/#Action=AddRoleToInstanceProfile', 'POST'] as const
}

export function getPostActionAddRoleToInstanceProfileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AddRoleToInstanceProfile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AddRoleToInstanceProfile']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=AddRoleToInstanceProfile']['post']>[0]
      options: Parameters<(typeof client)['#Action=AddRoleToInstanceProfile']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionAddRoleToInstanceProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=AddRoleToInstanceProfile'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionAddRoleToInstanceProfile<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AddRoleToInstanceProfile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AddRoleToInstanceProfile']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=AddRoleToInstanceProfile']['post']>[0]
          options: Parameters<(typeof client)['#Action=AddRoleToInstanceProfile']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionAddRoleToInstanceProfileMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionAddUserToGroupQueryKey(
  options: Parameters<(typeof client)['#Action=AddUserToGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=AddUserToGroup', '/#Action=AddUserToGroup', keyArgs] as const
}

export function getActionAddUserToGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AddUserToGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AddUserToGroup']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=AddUserToGroup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AddUserToGroup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionAddUserToGroupQueryKey>
  >({
    queryKey: getActionAddUserToGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=AddUserToGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionAddUserToGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AddUserToGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AddUserToGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AddUserToGroup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionAddUserToGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AddUserToGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionAddUserToGroupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionAddUserToGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AddUserToGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AddUserToGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AddUserToGroup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionAddUserToGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AddUserToGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionAddUserToGroupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionAddUserToGroupMutationKey() {
  return ['#Action=AddUserToGroup', '/#Action=AddUserToGroup', 'POST'] as const
}

export function getPostActionAddUserToGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AddUserToGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AddUserToGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=AddUserToGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=AddUserToGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionAddUserToGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=AddUserToGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionAddUserToGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AddUserToGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AddUserToGroup']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=AddUserToGroup']['post']>[0]
          options: Parameters<(typeof client)['#Action=AddUserToGroup']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionAddUserToGroupMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionAttachGroupPolicyQueryKey(
  options: Parameters<(typeof client)['#Action=AttachGroupPolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=AttachGroupPolicy', '/#Action=AttachGroupPolicy', keyArgs] as const
}

export function getActionAttachGroupPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AttachGroupPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AttachGroupPolicy']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=AttachGroupPolicy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AttachGroupPolicy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionAttachGroupPolicyQueryKey>
  >({
    queryKey: getActionAttachGroupPolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=AttachGroupPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionAttachGroupPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AttachGroupPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AttachGroupPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AttachGroupPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionAttachGroupPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AttachGroupPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionAttachGroupPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionAttachGroupPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AttachGroupPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AttachGroupPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AttachGroupPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionAttachGroupPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AttachGroupPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionAttachGroupPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionAttachGroupPolicyMutationKey() {
  return ['#Action=AttachGroupPolicy', '/#Action=AttachGroupPolicy', 'POST'] as const
}

export function getPostActionAttachGroupPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AttachGroupPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AttachGroupPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=AttachGroupPolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=AttachGroupPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionAttachGroupPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=AttachGroupPolicy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionAttachGroupPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AttachGroupPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AttachGroupPolicy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=AttachGroupPolicy']['post']>[0]
          options: Parameters<(typeof client)['#Action=AttachGroupPolicy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionAttachGroupPolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionAttachRolePolicyQueryKey(
  options: Parameters<(typeof client)['#Action=AttachRolePolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=AttachRolePolicy', '/#Action=AttachRolePolicy', keyArgs] as const
}

export function getActionAttachRolePolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AttachRolePolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AttachRolePolicy']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=AttachRolePolicy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AttachRolePolicy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionAttachRolePolicyQueryKey>
  >({
    queryKey: getActionAttachRolePolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=AttachRolePolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionAttachRolePolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AttachRolePolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AttachRolePolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AttachRolePolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionAttachRolePolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AttachRolePolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionAttachRolePolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionAttachRolePolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AttachRolePolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AttachRolePolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AttachRolePolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionAttachRolePolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AttachRolePolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionAttachRolePolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionAttachRolePolicyMutationKey() {
  return ['#Action=AttachRolePolicy', '/#Action=AttachRolePolicy', 'POST'] as const
}

export function getPostActionAttachRolePolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AttachRolePolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AttachRolePolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=AttachRolePolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=AttachRolePolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionAttachRolePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=AttachRolePolicy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionAttachRolePolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AttachRolePolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AttachRolePolicy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=AttachRolePolicy']['post']>[0]
          options: Parameters<(typeof client)['#Action=AttachRolePolicy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionAttachRolePolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionAttachUserPolicyQueryKey(
  options: Parameters<(typeof client)['#Action=AttachUserPolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=AttachUserPolicy', '/#Action=AttachUserPolicy', keyArgs] as const
}

export function getActionAttachUserPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AttachUserPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AttachUserPolicy']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=AttachUserPolicy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AttachUserPolicy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionAttachUserPolicyQueryKey>
  >({
    queryKey: getActionAttachUserPolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=AttachUserPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionAttachUserPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AttachUserPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AttachUserPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AttachUserPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionAttachUserPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AttachUserPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionAttachUserPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionAttachUserPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AttachUserPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AttachUserPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AttachUserPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionAttachUserPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AttachUserPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionAttachUserPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionAttachUserPolicyMutationKey() {
  return ['#Action=AttachUserPolicy', '/#Action=AttachUserPolicy', 'POST'] as const
}

export function getPostActionAttachUserPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AttachUserPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AttachUserPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=AttachUserPolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=AttachUserPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionAttachUserPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=AttachUserPolicy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionAttachUserPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AttachUserPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AttachUserPolicy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=AttachUserPolicy']['post']>[0]
          options: Parameters<(typeof client)['#Action=AttachUserPolicy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionAttachUserPolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionChangePasswordQueryKey(
  options: Parameters<(typeof client)['#Action=ChangePassword']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ChangePassword', '/#Action=ChangePassword', keyArgs] as const
}

export function getActionChangePasswordQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ChangePassword']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ChangePassword']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ChangePassword']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ChangePassword']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionChangePasswordQueryKey>
  >({
    queryKey: getActionChangePasswordQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ChangePassword'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionChangePassword<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ChangePassword']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ChangePassword']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ChangePassword']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionChangePasswordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ChangePassword']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionChangePasswordQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionChangePassword<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ChangePassword']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ChangePassword']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ChangePassword']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionChangePasswordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ChangePassword']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionChangePasswordQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionChangePasswordMutationKey() {
  return ['#Action=ChangePassword', '/#Action=ChangePassword', 'POST'] as const
}

export function getPostActionChangePasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ChangePassword']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ChangePassword']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ChangePassword']['post']>[0]
      options: Parameters<(typeof client)['#Action=ChangePassword']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionChangePasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ChangePassword'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionChangePassword<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ChangePassword']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ChangePassword']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ChangePassword']['post']>[0]
          options: Parameters<(typeof client)['#Action=ChangePassword']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionChangePasswordMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionCreateAccessKeyQueryKey(
  options: Parameters<(typeof client)['#Action=CreateAccessKey']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateAccessKey', '/#Action=CreateAccessKey', keyArgs] as const
}

export function getActionCreateAccessKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateAccessKey']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateAccessKey']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateAccessKey']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateAccessKey']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateAccessKeyQueryKey>
  >({
    queryKey: getActionCreateAccessKeyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateAccessKey'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreateAccessKey<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateAccessKey']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateAccessKey']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateAccessKey']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateAccessKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateAccessKey']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionCreateAccessKeyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionCreateAccessKey<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateAccessKey']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateAccessKey']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateAccessKey']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateAccessKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateAccessKey']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionCreateAccessKeyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionCreateAccessKeyMutationKey() {
  return ['#Action=CreateAccessKey', '/#Action=CreateAccessKey', 'POST'] as const
}

export function getPostActionCreateAccessKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateAccessKey']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateAccessKey']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateAccessKey']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateAccessKey']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateAccessKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateAccessKey'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateAccessKey<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateAccessKey']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateAccessKey']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateAccessKey']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateAccessKey']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateAccessKeyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionCreateAccountAliasQueryKey(
  options: Parameters<(typeof client)['#Action=CreateAccountAlias']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateAccountAlias', '/#Action=CreateAccountAlias', keyArgs] as const
}

export function getActionCreateAccountAliasQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateAccountAlias']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateAccountAlias']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateAccountAlias']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateAccountAlias']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateAccountAliasQueryKey>
  >({
    queryKey: getActionCreateAccountAliasQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateAccountAlias'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreateAccountAlias<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateAccountAlias']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateAccountAlias']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateAccountAlias']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateAccountAliasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateAccountAlias']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionCreateAccountAliasQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionCreateAccountAlias<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateAccountAlias']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateAccountAlias']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateAccountAlias']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateAccountAliasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateAccountAlias']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionCreateAccountAliasQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionCreateAccountAliasMutationKey() {
  return ['#Action=CreateAccountAlias', '/#Action=CreateAccountAlias', 'POST'] as const
}

export function getPostActionCreateAccountAliasMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateAccountAlias']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateAccountAlias']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateAccountAlias']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateAccountAlias']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateAccountAliasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateAccountAlias'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateAccountAlias<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateAccountAlias']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateAccountAlias']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateAccountAlias']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateAccountAlias']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateAccountAliasMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionCreateGroupQueryKey(
  options: Parameters<(typeof client)['#Action=CreateGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateGroup', '/#Action=CreateGroup', keyArgs] as const
}

export function getActionCreateGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateGroup']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateGroup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateGroup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateGroupQueryKey>
  >({
    queryKey: getActionCreateGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreateGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateGroup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionCreateGroupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionCreateGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateGroup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionCreateGroupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionCreateGroupMutationKey() {
  return ['#Action=CreateGroup', '/#Action=CreateGroup', 'POST'] as const
}

export function getPostActionCreateGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateGroup']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateGroup']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateGroup']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateGroupMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionCreateInstanceProfileQueryKey(
  options: Parameters<(typeof client)['#Action=CreateInstanceProfile']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateInstanceProfile', '/#Action=CreateInstanceProfile', keyArgs] as const
}

export function getActionCreateInstanceProfileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateInstanceProfile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateInstanceProfile']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateInstanceProfile']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateInstanceProfile']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateInstanceProfileQueryKey>
  >({
    queryKey: getActionCreateInstanceProfileQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateInstanceProfile'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreateInstanceProfile<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateInstanceProfile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateInstanceProfile']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateInstanceProfile']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateInstanceProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateInstanceProfile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionCreateInstanceProfileQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionCreateInstanceProfile<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateInstanceProfile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateInstanceProfile']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateInstanceProfile']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateInstanceProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateInstanceProfile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionCreateInstanceProfileQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionCreateInstanceProfileMutationKey() {
  return ['#Action=CreateInstanceProfile', '/#Action=CreateInstanceProfile', 'POST'] as const
}

export function getPostActionCreateInstanceProfileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateInstanceProfile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateInstanceProfile']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateInstanceProfile']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateInstanceProfile']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateInstanceProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateInstanceProfile'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateInstanceProfile<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateInstanceProfile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateInstanceProfile']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateInstanceProfile']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateInstanceProfile']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateInstanceProfileMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionCreateLoginProfileQueryKey(
  options: Parameters<(typeof client)['#Action=CreateLoginProfile']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateLoginProfile', '/#Action=CreateLoginProfile', keyArgs] as const
}

export function getActionCreateLoginProfileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoginProfile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoginProfile']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateLoginProfile']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateLoginProfile']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateLoginProfileQueryKey>
  >({
    queryKey: getActionCreateLoginProfileQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateLoginProfile'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreateLoginProfile<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoginProfile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoginProfile']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateLoginProfile']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateLoginProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateLoginProfile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionCreateLoginProfileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionCreateLoginProfile<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoginProfile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoginProfile']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateLoginProfile']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateLoginProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateLoginProfile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionCreateLoginProfileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionCreateLoginProfileMutationKey() {
  return ['#Action=CreateLoginProfile', '/#Action=CreateLoginProfile', 'POST'] as const
}

export function getPostActionCreateLoginProfileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoginProfile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateLoginProfile']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateLoginProfile']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateLoginProfile']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateLoginProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateLoginProfile'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateLoginProfile<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoginProfile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateLoginProfile']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateLoginProfile']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateLoginProfile']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateLoginProfileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionCreateOpenIDConnectProviderQueryKey(
  options: Parameters<(typeof client)['#Action=CreateOpenIDConnectProvider']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=CreateOpenIDConnectProvider',
    '/#Action=CreateOpenIDConnectProvider',
    keyArgs,
  ] as const
}

export function getActionCreateOpenIDConnectProviderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateOpenIDConnectProvider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateOpenIDConnectProvider']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateOpenIDConnectProvider']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateOpenIDConnectProvider']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateOpenIDConnectProviderQueryKey>
  >({
    queryKey: getActionCreateOpenIDConnectProviderQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateOpenIDConnectProvider'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreateOpenIDConnectProvider<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateOpenIDConnectProvider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateOpenIDConnectProvider']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateOpenIDConnectProvider']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateOpenIDConnectProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateOpenIDConnectProvider']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionCreateOpenIDConnectProviderQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionCreateOpenIDConnectProvider<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateOpenIDConnectProvider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateOpenIDConnectProvider']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateOpenIDConnectProvider']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateOpenIDConnectProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateOpenIDConnectProvider']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionCreateOpenIDConnectProviderQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionCreateOpenIDConnectProviderMutationKey() {
  return [
    '#Action=CreateOpenIDConnectProvider',
    '/#Action=CreateOpenIDConnectProvider',
    'POST',
  ] as const
}

export function getPostActionCreateOpenIDConnectProviderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateOpenIDConnectProvider']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateOpenIDConnectProvider']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateOpenIDConnectProvider']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateOpenIDConnectProvider']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateOpenIDConnectProviderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateOpenIDConnectProvider'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateOpenIDConnectProvider<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateOpenIDConnectProvider']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateOpenIDConnectProvider']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateOpenIDConnectProvider']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateOpenIDConnectProvider']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateOpenIDConnectProviderMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionCreatePolicyQueryKey(
  options: Parameters<(typeof client)['#Action=CreatePolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreatePolicy', '/#Action=CreatePolicy', keyArgs] as const
}

export function getActionCreatePolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreatePolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreatePolicy']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreatePolicy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreatePolicy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreatePolicyQueryKey>
  >({
    queryKey: getActionCreatePolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreatePolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreatePolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreatePolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreatePolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreatePolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreatePolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreatePolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionCreatePolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionCreatePolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreatePolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreatePolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreatePolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreatePolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreatePolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionCreatePolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionCreatePolicyMutationKey() {
  return ['#Action=CreatePolicy', '/#Action=CreatePolicy', 'POST'] as const
}

export function getPostActionCreatePolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreatePolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreatePolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreatePolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreatePolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreatePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreatePolicy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreatePolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreatePolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreatePolicy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreatePolicy']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreatePolicy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreatePolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionCreatePolicyVersionQueryKey(
  options: Parameters<(typeof client)['#Action=CreatePolicyVersion']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreatePolicyVersion', '/#Action=CreatePolicyVersion', keyArgs] as const
}

export function getActionCreatePolicyVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreatePolicyVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreatePolicyVersion']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreatePolicyVersion']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreatePolicyVersion']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreatePolicyVersionQueryKey>
  >({
    queryKey: getActionCreatePolicyVersionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreatePolicyVersion'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreatePolicyVersion<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreatePolicyVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreatePolicyVersion']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreatePolicyVersion']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreatePolicyVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreatePolicyVersion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionCreatePolicyVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionCreatePolicyVersion<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreatePolicyVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreatePolicyVersion']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreatePolicyVersion']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreatePolicyVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreatePolicyVersion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionCreatePolicyVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionCreatePolicyVersionMutationKey() {
  return ['#Action=CreatePolicyVersion', '/#Action=CreatePolicyVersion', 'POST'] as const
}

export function getPostActionCreatePolicyVersionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreatePolicyVersion']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreatePolicyVersion']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreatePolicyVersion']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreatePolicyVersion']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreatePolicyVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreatePolicyVersion'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreatePolicyVersion<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreatePolicyVersion']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreatePolicyVersion']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreatePolicyVersion']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreatePolicyVersion']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreatePolicyVersionMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionCreateRoleQueryKey(
  options: Parameters<(typeof client)['#Action=CreateRole']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateRole', '/#Action=CreateRole', keyArgs] as const
}

export function getActionCreateRoleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateRole']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateRole']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateRole']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateRole']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateRoleQueryKey>
  >({
    queryKey: getActionCreateRoleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateRole'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreateRole<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateRole']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateRole']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateRole']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateRoleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateRole']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionCreateRoleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionCreateRole<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateRole']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateRole']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateRole']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateRoleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateRole']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionCreateRoleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionCreateRoleMutationKey() {
  return ['#Action=CreateRole', '/#Action=CreateRole', 'POST'] as const
}

export function getPostActionCreateRoleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateRole']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateRole']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateRole']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateRole']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateRoleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateRole'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateRole<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateRole']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateRole']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateRole']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateRole']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateRoleMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionCreateSAMLProviderQueryKey(
  options: Parameters<(typeof client)['#Action=CreateSAMLProvider']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateSAMLProvider', '/#Action=CreateSAMLProvider', keyArgs] as const
}

export function getActionCreateSAMLProviderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateSAMLProvider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateSAMLProvider']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateSAMLProvider']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateSAMLProvider']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateSAMLProviderQueryKey>
  >({
    queryKey: getActionCreateSAMLProviderQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateSAMLProvider'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreateSAMLProvider<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateSAMLProvider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateSAMLProvider']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateSAMLProvider']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateSAMLProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateSAMLProvider']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionCreateSAMLProviderQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionCreateSAMLProvider<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateSAMLProvider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateSAMLProvider']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateSAMLProvider']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateSAMLProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateSAMLProvider']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionCreateSAMLProviderQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionCreateSAMLProviderMutationKey() {
  return ['#Action=CreateSAMLProvider', '/#Action=CreateSAMLProvider', 'POST'] as const
}

export function getPostActionCreateSAMLProviderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateSAMLProvider']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateSAMLProvider']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateSAMLProvider']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateSAMLProvider']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateSAMLProviderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateSAMLProvider'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateSAMLProvider<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateSAMLProvider']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateSAMLProvider']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateSAMLProvider']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateSAMLProvider']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateSAMLProviderMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionCreateServiceLinkedRoleQueryKey(
  options: Parameters<(typeof client)['#Action=CreateServiceLinkedRole']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateServiceLinkedRole', '/#Action=CreateServiceLinkedRole', keyArgs] as const
}

export function getActionCreateServiceLinkedRoleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateServiceLinkedRole']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateServiceLinkedRole']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateServiceLinkedRole']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateServiceLinkedRole']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateServiceLinkedRoleQueryKey>
  >({
    queryKey: getActionCreateServiceLinkedRoleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateServiceLinkedRole'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreateServiceLinkedRole<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateServiceLinkedRole']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateServiceLinkedRole']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateServiceLinkedRole']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateServiceLinkedRoleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateServiceLinkedRole']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionCreateServiceLinkedRoleQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionCreateServiceLinkedRole<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateServiceLinkedRole']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateServiceLinkedRole']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateServiceLinkedRole']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateServiceLinkedRoleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateServiceLinkedRole']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionCreateServiceLinkedRoleQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionCreateServiceLinkedRoleMutationKey() {
  return ['#Action=CreateServiceLinkedRole', '/#Action=CreateServiceLinkedRole', 'POST'] as const
}

export function getPostActionCreateServiceLinkedRoleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateServiceLinkedRole']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateServiceLinkedRole']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateServiceLinkedRole']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateServiceLinkedRole']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateServiceLinkedRoleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateServiceLinkedRole'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateServiceLinkedRole<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateServiceLinkedRole']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateServiceLinkedRole']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateServiceLinkedRole']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateServiceLinkedRole']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateServiceLinkedRoleMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionCreateServiceSpecificCredentialQueryKey(
  options: Parameters<(typeof client)['#Action=CreateServiceSpecificCredential']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=CreateServiceSpecificCredential',
    '/#Action=CreateServiceSpecificCredential',
    keyArgs,
  ] as const
}

export function getActionCreateServiceSpecificCredentialQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateServiceSpecificCredential']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateServiceSpecificCredential']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateServiceSpecificCredential']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateServiceSpecificCredential']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateServiceSpecificCredentialQueryKey>
  >({
    queryKey: getActionCreateServiceSpecificCredentialQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateServiceSpecificCredential'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreateServiceSpecificCredential<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateServiceSpecificCredential']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateServiceSpecificCredential']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateServiceSpecificCredential']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateServiceSpecificCredentialQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateServiceSpecificCredential']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionCreateServiceSpecificCredentialQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionCreateServiceSpecificCredential<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateServiceSpecificCredential']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateServiceSpecificCredential']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateServiceSpecificCredential']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateServiceSpecificCredentialQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateServiceSpecificCredential']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionCreateServiceSpecificCredentialQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionCreateServiceSpecificCredentialMutationKey() {
  return [
    '#Action=CreateServiceSpecificCredential',
    '/#Action=CreateServiceSpecificCredential',
    'POST',
  ] as const
}

export function getPostActionCreateServiceSpecificCredentialMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=CreateServiceSpecificCredential']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateServiceSpecificCredential']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateServiceSpecificCredential']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateServiceSpecificCredential']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateServiceSpecificCredentialMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateServiceSpecificCredential'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateServiceSpecificCredential<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=CreateServiceSpecificCredential']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateServiceSpecificCredential']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateServiceSpecificCredential']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateServiceSpecificCredential']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateServiceSpecificCredentialMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionCreateUserQueryKey(
  options: Parameters<(typeof client)['#Action=CreateUser']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateUser', '/#Action=CreateUser', keyArgs] as const
}

export function getActionCreateUserQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateUser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateUser']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateUser']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateUser']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateUserQueryKey>
  >({
    queryKey: getActionCreateUserQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateUser'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreateUser<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateUser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateUser']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateUser']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateUser']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionCreateUserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionCreateUser<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateUser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateUser']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateUser']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateUser']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionCreateUserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionCreateUserMutationKey() {
  return ['#Action=CreateUser', '/#Action=CreateUser', 'POST'] as const
}

export function getPostActionCreateUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateUser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateUser']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateUser']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateUser'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateUser<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateUser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateUser']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateUser']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateUser']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateUserMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionCreateVirtualMFADeviceQueryKey(
  options: Parameters<(typeof client)['#Action=CreateVirtualMFADevice']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateVirtualMFADevice', '/#Action=CreateVirtualMFADevice', keyArgs] as const
}

export function getActionCreateVirtualMFADeviceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateVirtualMFADevice']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateVirtualMFADevice']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateVirtualMFADevice']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateVirtualMFADevice']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateVirtualMFADeviceQueryKey>
  >({
    queryKey: getActionCreateVirtualMFADeviceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateVirtualMFADevice'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreateVirtualMFADevice<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateVirtualMFADevice']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateVirtualMFADevice']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateVirtualMFADevice']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateVirtualMFADeviceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateVirtualMFADevice']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionCreateVirtualMFADeviceQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionCreateVirtualMFADevice<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateVirtualMFADevice']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateVirtualMFADevice']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateVirtualMFADevice']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateVirtualMFADeviceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateVirtualMFADevice']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionCreateVirtualMFADeviceQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionCreateVirtualMFADeviceMutationKey() {
  return ['#Action=CreateVirtualMFADevice', '/#Action=CreateVirtualMFADevice', 'POST'] as const
}

export function getPostActionCreateVirtualMFADeviceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateVirtualMFADevice']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateVirtualMFADevice']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateVirtualMFADevice']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateVirtualMFADevice']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateVirtualMFADeviceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateVirtualMFADevice'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateVirtualMFADevice<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateVirtualMFADevice']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateVirtualMFADevice']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateVirtualMFADevice']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateVirtualMFADevice']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateVirtualMFADeviceMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeactivateMFADeviceQueryKey(
  options: Parameters<(typeof client)['#Action=DeactivateMFADevice']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeactivateMFADevice', '/#Action=DeactivateMFADevice', keyArgs] as const
}

export function getActionDeactivateMFADeviceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeactivateMFADevice']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeactivateMFADevice']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeactivateMFADevice']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeactivateMFADevice']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeactivateMFADeviceQueryKey>
  >({
    queryKey: getActionDeactivateMFADeviceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeactivateMFADevice'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeactivateMFADevice<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeactivateMFADevice']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeactivateMFADevice']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeactivateMFADevice']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeactivateMFADeviceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeactivateMFADevice']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDeactivateMFADeviceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDeactivateMFADevice<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeactivateMFADevice']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeactivateMFADevice']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeactivateMFADevice']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeactivateMFADeviceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeactivateMFADevice']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDeactivateMFADeviceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDeactivateMFADeviceMutationKey() {
  return ['#Action=DeactivateMFADevice', '/#Action=DeactivateMFADevice', 'POST'] as const
}

export function getPostActionDeactivateMFADeviceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeactivateMFADevice']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeactivateMFADevice']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeactivateMFADevice']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeactivateMFADevice']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeactivateMFADeviceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeactivateMFADevice'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeactivateMFADevice<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeactivateMFADevice']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeactivateMFADevice']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeactivateMFADevice']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeactivateMFADevice']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeactivateMFADeviceMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteAccessKeyQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteAccessKey']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteAccessKey', '/#Action=DeleteAccessKey', keyArgs] as const
}

export function getActionDeleteAccessKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAccessKey']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAccessKey']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteAccessKey']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteAccessKey']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteAccessKeyQueryKey>
  >({
    queryKey: getActionDeleteAccessKeyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteAccessKey'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteAccessKey<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAccessKey']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAccessKey']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteAccessKey']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteAccessKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteAccessKey']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDeleteAccessKeyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDeleteAccessKey<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAccessKey']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAccessKey']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteAccessKey']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteAccessKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteAccessKey']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDeleteAccessKeyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDeleteAccessKeyMutationKey() {
  return ['#Action=DeleteAccessKey', '/#Action=DeleteAccessKey', 'POST'] as const
}

export function getPostActionDeleteAccessKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAccessKey']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteAccessKey']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteAccessKey']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteAccessKey']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteAccessKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteAccessKey'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteAccessKey<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAccessKey']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteAccessKey']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteAccessKey']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteAccessKey']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteAccessKeyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteAccountAliasQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteAccountAlias']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteAccountAlias', '/#Action=DeleteAccountAlias', keyArgs] as const
}

export function getActionDeleteAccountAliasQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAccountAlias']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAccountAlias']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteAccountAlias']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteAccountAlias']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteAccountAliasQueryKey>
  >({
    queryKey: getActionDeleteAccountAliasQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteAccountAlias'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteAccountAlias<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAccountAlias']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAccountAlias']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteAccountAlias']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteAccountAliasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteAccountAlias']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDeleteAccountAliasQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDeleteAccountAlias<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAccountAlias']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAccountAlias']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteAccountAlias']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteAccountAliasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteAccountAlias']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDeleteAccountAliasQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDeleteAccountAliasMutationKey() {
  return ['#Action=DeleteAccountAlias', '/#Action=DeleteAccountAlias', 'POST'] as const
}

export function getPostActionDeleteAccountAliasMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAccountAlias']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteAccountAlias']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteAccountAlias']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteAccountAlias']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteAccountAliasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteAccountAlias'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteAccountAlias<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAccountAlias']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteAccountAlias']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteAccountAlias']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteAccountAlias']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteAccountAliasMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteAccountPasswordPolicyQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteAccountPasswordPolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DeleteAccountPasswordPolicy',
    '/#Action=DeleteAccountPasswordPolicy',
    keyArgs,
  ] as const
}

export function getActionDeleteAccountPasswordPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAccountPasswordPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAccountPasswordPolicy']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteAccountPasswordPolicy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteAccountPasswordPolicy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteAccountPasswordPolicyQueryKey>
  >({
    queryKey: getActionDeleteAccountPasswordPolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteAccountPasswordPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteAccountPasswordPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAccountPasswordPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAccountPasswordPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteAccountPasswordPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteAccountPasswordPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteAccountPasswordPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDeleteAccountPasswordPolicyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDeleteAccountPasswordPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAccountPasswordPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAccountPasswordPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteAccountPasswordPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteAccountPasswordPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteAccountPasswordPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDeleteAccountPasswordPolicyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDeleteAccountPasswordPolicyMutationKey() {
  return [
    '#Action=DeleteAccountPasswordPolicy',
    '/#Action=DeleteAccountPasswordPolicy',
    'POST',
  ] as const
}

export function getPostActionDeleteAccountPasswordPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAccountPasswordPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteAccountPasswordPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['#Action=DeleteAccountPasswordPolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteAccountPasswordPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteAccountPasswordPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteAccountPasswordPolicy'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteAccountPasswordPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAccountPasswordPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteAccountPasswordPolicy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['#Action=DeleteAccountPasswordPolicy']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteAccountPasswordPolicy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteAccountPasswordPolicyMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteGroupQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteGroup', '/#Action=DeleteGroup', keyArgs] as const
}

export function getActionDeleteGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteGroup']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteGroup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteGroup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteGroupQueryKey>
  >({
    queryKey: getActionDeleteGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteGroup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDeleteGroupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDeleteGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteGroup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDeleteGroupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDeleteGroupMutationKey() {
  return ['#Action=DeleteGroup', '/#Action=DeleteGroup', 'POST'] as const
}

export function getPostActionDeleteGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteGroup']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteGroup']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteGroup']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteGroupMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteGroupPolicyQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteGroupPolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteGroupPolicy', '/#Action=DeleteGroupPolicy', keyArgs] as const
}

export function getActionDeleteGroupPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteGroupPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteGroupPolicy']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteGroupPolicy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteGroupPolicy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteGroupPolicyQueryKey>
  >({
    queryKey: getActionDeleteGroupPolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteGroupPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteGroupPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteGroupPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteGroupPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteGroupPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteGroupPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteGroupPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDeleteGroupPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDeleteGroupPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteGroupPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteGroupPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteGroupPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteGroupPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteGroupPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDeleteGroupPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDeleteGroupPolicyMutationKey() {
  return ['#Action=DeleteGroupPolicy', '/#Action=DeleteGroupPolicy', 'POST'] as const
}

export function getPostActionDeleteGroupPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteGroupPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteGroupPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteGroupPolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteGroupPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteGroupPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteGroupPolicy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteGroupPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteGroupPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteGroupPolicy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteGroupPolicy']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteGroupPolicy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteGroupPolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteInstanceProfileQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteInstanceProfile']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteInstanceProfile', '/#Action=DeleteInstanceProfile', keyArgs] as const
}

export function getActionDeleteInstanceProfileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteInstanceProfile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteInstanceProfile']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteInstanceProfile']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteInstanceProfile']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteInstanceProfileQueryKey>
  >({
    queryKey: getActionDeleteInstanceProfileQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteInstanceProfile'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteInstanceProfile<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteInstanceProfile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteInstanceProfile']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteInstanceProfile']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteInstanceProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteInstanceProfile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDeleteInstanceProfileQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDeleteInstanceProfile<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteInstanceProfile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteInstanceProfile']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteInstanceProfile']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteInstanceProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteInstanceProfile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDeleteInstanceProfileQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDeleteInstanceProfileMutationKey() {
  return ['#Action=DeleteInstanceProfile', '/#Action=DeleteInstanceProfile', 'POST'] as const
}

export function getPostActionDeleteInstanceProfileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteInstanceProfile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteInstanceProfile']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteInstanceProfile']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteInstanceProfile']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteInstanceProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteInstanceProfile'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteInstanceProfile<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteInstanceProfile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteInstanceProfile']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteInstanceProfile']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteInstanceProfile']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteInstanceProfileMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteLoginProfileQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteLoginProfile']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteLoginProfile', '/#Action=DeleteLoginProfile', keyArgs] as const
}

export function getActionDeleteLoginProfileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoginProfile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoginProfile']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteLoginProfile']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteLoginProfile']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteLoginProfileQueryKey>
  >({
    queryKey: getActionDeleteLoginProfileQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteLoginProfile'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteLoginProfile<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoginProfile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoginProfile']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteLoginProfile']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteLoginProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteLoginProfile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDeleteLoginProfileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDeleteLoginProfile<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoginProfile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoginProfile']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteLoginProfile']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteLoginProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteLoginProfile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDeleteLoginProfileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDeleteLoginProfileMutationKey() {
  return ['#Action=DeleteLoginProfile', '/#Action=DeleteLoginProfile', 'POST'] as const
}

export function getPostActionDeleteLoginProfileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoginProfile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteLoginProfile']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteLoginProfile']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteLoginProfile']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteLoginProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteLoginProfile'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteLoginProfile<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoginProfile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteLoginProfile']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteLoginProfile']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteLoginProfile']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteLoginProfileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteOpenIDConnectProviderQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteOpenIDConnectProvider']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DeleteOpenIDConnectProvider',
    '/#Action=DeleteOpenIDConnectProvider',
    keyArgs,
  ] as const
}

export function getActionDeleteOpenIDConnectProviderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteOpenIDConnectProvider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteOpenIDConnectProvider']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteOpenIDConnectProvider']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteOpenIDConnectProvider']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteOpenIDConnectProviderQueryKey>
  >({
    queryKey: getActionDeleteOpenIDConnectProviderQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteOpenIDConnectProvider'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteOpenIDConnectProvider<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteOpenIDConnectProvider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteOpenIDConnectProvider']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteOpenIDConnectProvider']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteOpenIDConnectProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteOpenIDConnectProvider']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDeleteOpenIDConnectProviderQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDeleteOpenIDConnectProvider<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteOpenIDConnectProvider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteOpenIDConnectProvider']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteOpenIDConnectProvider']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteOpenIDConnectProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteOpenIDConnectProvider']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDeleteOpenIDConnectProviderQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDeleteOpenIDConnectProviderMutationKey() {
  return [
    '#Action=DeleteOpenIDConnectProvider',
    '/#Action=DeleteOpenIDConnectProvider',
    'POST',
  ] as const
}

export function getPostActionDeleteOpenIDConnectProviderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteOpenIDConnectProvider']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteOpenIDConnectProvider']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteOpenIDConnectProvider']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteOpenIDConnectProvider']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteOpenIDConnectProviderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteOpenIDConnectProvider'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteOpenIDConnectProvider<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteOpenIDConnectProvider']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteOpenIDConnectProvider']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteOpenIDConnectProvider']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteOpenIDConnectProvider']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteOpenIDConnectProviderMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeletePolicyQueryKey(
  options: Parameters<(typeof client)['#Action=DeletePolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeletePolicy', '/#Action=DeletePolicy', keyArgs] as const
}

export function getActionDeletePolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeletePolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeletePolicy']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeletePolicy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeletePolicy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeletePolicyQueryKey>
  >({
    queryKey: getActionDeletePolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeletePolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeletePolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeletePolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeletePolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeletePolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeletePolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeletePolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDeletePolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDeletePolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeletePolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeletePolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeletePolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeletePolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeletePolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDeletePolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDeletePolicyMutationKey() {
  return ['#Action=DeletePolicy', '/#Action=DeletePolicy', 'POST'] as const
}

export function getPostActionDeletePolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeletePolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeletePolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeletePolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeletePolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeletePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeletePolicy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeletePolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeletePolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeletePolicy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeletePolicy']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeletePolicy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeletePolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeletePolicyVersionQueryKey(
  options: Parameters<(typeof client)['#Action=DeletePolicyVersion']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeletePolicyVersion', '/#Action=DeletePolicyVersion', keyArgs] as const
}

export function getActionDeletePolicyVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeletePolicyVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeletePolicyVersion']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeletePolicyVersion']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeletePolicyVersion']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeletePolicyVersionQueryKey>
  >({
    queryKey: getActionDeletePolicyVersionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeletePolicyVersion'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeletePolicyVersion<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeletePolicyVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeletePolicyVersion']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeletePolicyVersion']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeletePolicyVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeletePolicyVersion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDeletePolicyVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDeletePolicyVersion<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeletePolicyVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeletePolicyVersion']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeletePolicyVersion']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeletePolicyVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeletePolicyVersion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDeletePolicyVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDeletePolicyVersionMutationKey() {
  return ['#Action=DeletePolicyVersion', '/#Action=DeletePolicyVersion', 'POST'] as const
}

export function getPostActionDeletePolicyVersionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeletePolicyVersion']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeletePolicyVersion']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeletePolicyVersion']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeletePolicyVersion']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeletePolicyVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeletePolicyVersion'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeletePolicyVersion<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeletePolicyVersion']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeletePolicyVersion']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeletePolicyVersion']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeletePolicyVersion']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeletePolicyVersionMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteRoleQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteRole']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteRole', '/#Action=DeleteRole', keyArgs] as const
}

export function getActionDeleteRoleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteRole']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteRole']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteRole']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteRole']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteRoleQueryKey>
  >({
    queryKey: getActionDeleteRoleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteRole'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteRole<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteRole']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteRole']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteRole']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteRoleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteRole']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDeleteRoleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDeleteRole<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteRole']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteRole']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteRole']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteRoleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteRole']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDeleteRoleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDeleteRoleMutationKey() {
  return ['#Action=DeleteRole', '/#Action=DeleteRole', 'POST'] as const
}

export function getPostActionDeleteRoleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteRole']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteRole']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteRole']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteRole']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteRoleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteRole'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteRole<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteRole']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteRole']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteRole']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteRole']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteRoleMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteRolePermissionsBoundaryQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteRolePermissionsBoundary']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DeleteRolePermissionsBoundary',
    '/#Action=DeleteRolePermissionsBoundary',
    keyArgs,
  ] as const
}

export function getActionDeleteRolePermissionsBoundaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteRolePermissionsBoundary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteRolePermissionsBoundary']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteRolePermissionsBoundary']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteRolePermissionsBoundary']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteRolePermissionsBoundaryQueryKey>
  >({
    queryKey: getActionDeleteRolePermissionsBoundaryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteRolePermissionsBoundary'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteRolePermissionsBoundary<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteRolePermissionsBoundary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteRolePermissionsBoundary']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteRolePermissionsBoundary']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteRolePermissionsBoundaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteRolePermissionsBoundary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDeleteRolePermissionsBoundaryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDeleteRolePermissionsBoundary<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteRolePermissionsBoundary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteRolePermissionsBoundary']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteRolePermissionsBoundary']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteRolePermissionsBoundaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteRolePermissionsBoundary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDeleteRolePermissionsBoundaryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDeleteRolePermissionsBoundaryMutationKey() {
  return [
    '#Action=DeleteRolePermissionsBoundary',
    '/#Action=DeleteRolePermissionsBoundary',
    'POST',
  ] as const
}

export function getPostActionDeleteRolePermissionsBoundaryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteRolePermissionsBoundary']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteRolePermissionsBoundary']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteRolePermissionsBoundary']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteRolePermissionsBoundary']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteRolePermissionsBoundaryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteRolePermissionsBoundary'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteRolePermissionsBoundary<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteRolePermissionsBoundary']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteRolePermissionsBoundary']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteRolePermissionsBoundary']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteRolePermissionsBoundary']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteRolePermissionsBoundaryMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteRolePolicyQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteRolePolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteRolePolicy', '/#Action=DeleteRolePolicy', keyArgs] as const
}

export function getActionDeleteRolePolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteRolePolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteRolePolicy']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteRolePolicy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteRolePolicy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteRolePolicyQueryKey>
  >({
    queryKey: getActionDeleteRolePolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteRolePolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteRolePolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteRolePolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteRolePolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteRolePolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteRolePolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteRolePolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDeleteRolePolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDeleteRolePolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteRolePolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteRolePolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteRolePolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteRolePolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteRolePolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDeleteRolePolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDeleteRolePolicyMutationKey() {
  return ['#Action=DeleteRolePolicy', '/#Action=DeleteRolePolicy', 'POST'] as const
}

export function getPostActionDeleteRolePolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteRolePolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteRolePolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteRolePolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteRolePolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteRolePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteRolePolicy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteRolePolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteRolePolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteRolePolicy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteRolePolicy']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteRolePolicy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteRolePolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteSAMLProviderQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteSAMLProvider']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteSAMLProvider', '/#Action=DeleteSAMLProvider', keyArgs] as const
}

export function getActionDeleteSAMLProviderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSAMLProvider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSAMLProvider']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteSAMLProvider']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteSAMLProvider']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteSAMLProviderQueryKey>
  >({
    queryKey: getActionDeleteSAMLProviderQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteSAMLProvider'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteSAMLProvider<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSAMLProvider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSAMLProvider']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteSAMLProvider']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteSAMLProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteSAMLProvider']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDeleteSAMLProviderQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDeleteSAMLProvider<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSAMLProvider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSAMLProvider']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteSAMLProvider']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteSAMLProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteSAMLProvider']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDeleteSAMLProviderQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDeleteSAMLProviderMutationKey() {
  return ['#Action=DeleteSAMLProvider', '/#Action=DeleteSAMLProvider', 'POST'] as const
}

export function getPostActionDeleteSAMLProviderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSAMLProvider']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteSAMLProvider']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteSAMLProvider']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteSAMLProvider']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteSAMLProviderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteSAMLProvider'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteSAMLProvider<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSAMLProvider']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteSAMLProvider']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteSAMLProvider']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteSAMLProvider']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteSAMLProviderMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteSSHPublicKeyQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteSSHPublicKey']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteSSHPublicKey', '/#Action=DeleteSSHPublicKey', keyArgs] as const
}

export function getActionDeleteSSHPublicKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSSHPublicKey']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSSHPublicKey']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteSSHPublicKey']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteSSHPublicKey']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteSSHPublicKeyQueryKey>
  >({
    queryKey: getActionDeleteSSHPublicKeyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteSSHPublicKey'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteSSHPublicKey<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSSHPublicKey']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSSHPublicKey']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteSSHPublicKey']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteSSHPublicKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteSSHPublicKey']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDeleteSSHPublicKeyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDeleteSSHPublicKey<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSSHPublicKey']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSSHPublicKey']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteSSHPublicKey']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteSSHPublicKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteSSHPublicKey']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDeleteSSHPublicKeyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDeleteSSHPublicKeyMutationKey() {
  return ['#Action=DeleteSSHPublicKey', '/#Action=DeleteSSHPublicKey', 'POST'] as const
}

export function getPostActionDeleteSSHPublicKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSSHPublicKey']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteSSHPublicKey']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteSSHPublicKey']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteSSHPublicKey']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteSSHPublicKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteSSHPublicKey'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteSSHPublicKey<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSSHPublicKey']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteSSHPublicKey']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteSSHPublicKey']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteSSHPublicKey']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteSSHPublicKeyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteServerCertificateQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteServerCertificate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteServerCertificate', '/#Action=DeleteServerCertificate', keyArgs] as const
}

export function getActionDeleteServerCertificateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteServerCertificate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteServerCertificate']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteServerCertificate']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteServerCertificate']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteServerCertificateQueryKey>
  >({
    queryKey: getActionDeleteServerCertificateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteServerCertificate'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteServerCertificate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteServerCertificate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteServerCertificate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteServerCertificate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteServerCertificateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteServerCertificate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDeleteServerCertificateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDeleteServerCertificate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteServerCertificate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteServerCertificate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteServerCertificate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteServerCertificateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteServerCertificate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDeleteServerCertificateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDeleteServerCertificateMutationKey() {
  return ['#Action=DeleteServerCertificate', '/#Action=DeleteServerCertificate', 'POST'] as const
}

export function getPostActionDeleteServerCertificateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteServerCertificate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteServerCertificate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteServerCertificate']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteServerCertificate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteServerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteServerCertificate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteServerCertificate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteServerCertificate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteServerCertificate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteServerCertificate']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteServerCertificate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteServerCertificateMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteServiceLinkedRoleQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteServiceLinkedRole']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteServiceLinkedRole', '/#Action=DeleteServiceLinkedRole', keyArgs] as const
}

export function getActionDeleteServiceLinkedRoleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteServiceLinkedRole']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteServiceLinkedRole']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteServiceLinkedRole']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteServiceLinkedRole']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteServiceLinkedRoleQueryKey>
  >({
    queryKey: getActionDeleteServiceLinkedRoleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteServiceLinkedRole'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteServiceLinkedRole<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteServiceLinkedRole']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteServiceLinkedRole']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteServiceLinkedRole']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteServiceLinkedRoleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteServiceLinkedRole']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDeleteServiceLinkedRoleQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDeleteServiceLinkedRole<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteServiceLinkedRole']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteServiceLinkedRole']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteServiceLinkedRole']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteServiceLinkedRoleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteServiceLinkedRole']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDeleteServiceLinkedRoleQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDeleteServiceLinkedRoleMutationKey() {
  return ['#Action=DeleteServiceLinkedRole', '/#Action=DeleteServiceLinkedRole', 'POST'] as const
}

export function getPostActionDeleteServiceLinkedRoleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteServiceLinkedRole']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteServiceLinkedRole']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteServiceLinkedRole']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteServiceLinkedRole']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteServiceLinkedRoleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteServiceLinkedRole'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteServiceLinkedRole<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteServiceLinkedRole']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteServiceLinkedRole']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteServiceLinkedRole']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteServiceLinkedRole']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteServiceLinkedRoleMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteServiceSpecificCredentialQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteServiceSpecificCredential']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DeleteServiceSpecificCredential',
    '/#Action=DeleteServiceSpecificCredential',
    keyArgs,
  ] as const
}

export function getActionDeleteServiceSpecificCredentialQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteServiceSpecificCredential']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteServiceSpecificCredential']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteServiceSpecificCredential']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteServiceSpecificCredential']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteServiceSpecificCredentialQueryKey>
  >({
    queryKey: getActionDeleteServiceSpecificCredentialQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteServiceSpecificCredential'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteServiceSpecificCredential<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteServiceSpecificCredential']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteServiceSpecificCredential']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteServiceSpecificCredential']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteServiceSpecificCredentialQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteServiceSpecificCredential']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDeleteServiceSpecificCredentialQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDeleteServiceSpecificCredential<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteServiceSpecificCredential']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteServiceSpecificCredential']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteServiceSpecificCredential']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteServiceSpecificCredentialQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteServiceSpecificCredential']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDeleteServiceSpecificCredentialQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDeleteServiceSpecificCredentialMutationKey() {
  return [
    '#Action=DeleteServiceSpecificCredential',
    '/#Action=DeleteServiceSpecificCredential',
    'POST',
  ] as const
}

export function getPostActionDeleteServiceSpecificCredentialMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DeleteServiceSpecificCredential']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteServiceSpecificCredential']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteServiceSpecificCredential']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteServiceSpecificCredential']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteServiceSpecificCredentialMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteServiceSpecificCredential'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteServiceSpecificCredential<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DeleteServiceSpecificCredential']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteServiceSpecificCredential']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteServiceSpecificCredential']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteServiceSpecificCredential']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteServiceSpecificCredentialMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteSigningCertificateQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteSigningCertificate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteSigningCertificate', '/#Action=DeleteSigningCertificate', keyArgs] as const
}

export function getActionDeleteSigningCertificateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSigningCertificate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSigningCertificate']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteSigningCertificate']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteSigningCertificate']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteSigningCertificateQueryKey>
  >({
    queryKey: getActionDeleteSigningCertificateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteSigningCertificate'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteSigningCertificate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSigningCertificate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSigningCertificate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteSigningCertificate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteSigningCertificateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteSigningCertificate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDeleteSigningCertificateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDeleteSigningCertificate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSigningCertificate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSigningCertificate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteSigningCertificate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteSigningCertificateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteSigningCertificate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDeleteSigningCertificateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDeleteSigningCertificateMutationKey() {
  return ['#Action=DeleteSigningCertificate', '/#Action=DeleteSigningCertificate', 'POST'] as const
}

export function getPostActionDeleteSigningCertificateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSigningCertificate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteSigningCertificate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteSigningCertificate']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteSigningCertificate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteSigningCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteSigningCertificate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteSigningCertificate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSigningCertificate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteSigningCertificate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteSigningCertificate']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteSigningCertificate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteSigningCertificateMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteUserQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteUser']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteUser', '/#Action=DeleteUser', keyArgs] as const
}

export function getActionDeleteUserQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUser']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteUser']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteUser']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteUserQueryKey>
  >({
    queryKey: getActionDeleteUserQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteUser'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteUser<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUser']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteUser']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteUser']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDeleteUserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDeleteUser<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUser']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteUser']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteUser']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDeleteUserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDeleteUserMutationKey() {
  return ['#Action=DeleteUser', '/#Action=DeleteUser', 'POST'] as const
}

export function getPostActionDeleteUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteUser']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteUser']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteUser'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteUser<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteUser']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteUser']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteUser']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteUserMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteUserPermissionsBoundaryQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteUserPermissionsBoundary']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DeleteUserPermissionsBoundary',
    '/#Action=DeleteUserPermissionsBoundary',
    keyArgs,
  ] as const
}

export function getActionDeleteUserPermissionsBoundaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUserPermissionsBoundary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUserPermissionsBoundary']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteUserPermissionsBoundary']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteUserPermissionsBoundary']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteUserPermissionsBoundaryQueryKey>
  >({
    queryKey: getActionDeleteUserPermissionsBoundaryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteUserPermissionsBoundary'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteUserPermissionsBoundary<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUserPermissionsBoundary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUserPermissionsBoundary']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteUserPermissionsBoundary']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteUserPermissionsBoundaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteUserPermissionsBoundary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDeleteUserPermissionsBoundaryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDeleteUserPermissionsBoundary<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUserPermissionsBoundary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUserPermissionsBoundary']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteUserPermissionsBoundary']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteUserPermissionsBoundaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteUserPermissionsBoundary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDeleteUserPermissionsBoundaryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDeleteUserPermissionsBoundaryMutationKey() {
  return [
    '#Action=DeleteUserPermissionsBoundary',
    '/#Action=DeleteUserPermissionsBoundary',
    'POST',
  ] as const
}

export function getPostActionDeleteUserPermissionsBoundaryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUserPermissionsBoundary']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteUserPermissionsBoundary']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteUserPermissionsBoundary']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteUserPermissionsBoundary']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteUserPermissionsBoundaryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteUserPermissionsBoundary'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteUserPermissionsBoundary<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUserPermissionsBoundary']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteUserPermissionsBoundary']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteUserPermissionsBoundary']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteUserPermissionsBoundary']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteUserPermissionsBoundaryMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteUserPolicyQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteUserPolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteUserPolicy', '/#Action=DeleteUserPolicy', keyArgs] as const
}

export function getActionDeleteUserPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUserPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUserPolicy']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteUserPolicy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteUserPolicy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteUserPolicyQueryKey>
  >({
    queryKey: getActionDeleteUserPolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteUserPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteUserPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUserPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUserPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteUserPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteUserPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteUserPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDeleteUserPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDeleteUserPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUserPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUserPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteUserPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteUserPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteUserPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDeleteUserPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDeleteUserPolicyMutationKey() {
  return ['#Action=DeleteUserPolicy', '/#Action=DeleteUserPolicy', 'POST'] as const
}

export function getPostActionDeleteUserPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUserPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteUserPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteUserPolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteUserPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteUserPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteUserPolicy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteUserPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUserPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteUserPolicy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteUserPolicy']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteUserPolicy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteUserPolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteVirtualMFADeviceQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteVirtualMFADevice']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteVirtualMFADevice', '/#Action=DeleteVirtualMFADevice', keyArgs] as const
}

export function getActionDeleteVirtualMFADeviceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteVirtualMFADevice']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteVirtualMFADevice']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteVirtualMFADevice']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteVirtualMFADevice']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteVirtualMFADeviceQueryKey>
  >({
    queryKey: getActionDeleteVirtualMFADeviceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteVirtualMFADevice'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteVirtualMFADevice<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteVirtualMFADevice']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteVirtualMFADevice']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteVirtualMFADevice']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteVirtualMFADeviceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteVirtualMFADevice']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDeleteVirtualMFADeviceQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDeleteVirtualMFADevice<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteVirtualMFADevice']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteVirtualMFADevice']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteVirtualMFADevice']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteVirtualMFADeviceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteVirtualMFADevice']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDeleteVirtualMFADeviceQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDeleteVirtualMFADeviceMutationKey() {
  return ['#Action=DeleteVirtualMFADevice', '/#Action=DeleteVirtualMFADevice', 'POST'] as const
}

export function getPostActionDeleteVirtualMFADeviceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteVirtualMFADevice']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteVirtualMFADevice']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteVirtualMFADevice']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteVirtualMFADevice']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteVirtualMFADeviceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteVirtualMFADevice'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteVirtualMFADevice<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteVirtualMFADevice']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteVirtualMFADevice']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteVirtualMFADevice']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteVirtualMFADevice']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteVirtualMFADeviceMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDetachGroupPolicyQueryKey(
  options: Parameters<(typeof client)['#Action=DetachGroupPolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DetachGroupPolicy', '/#Action=DetachGroupPolicy', keyArgs] as const
}

export function getActionDetachGroupPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DetachGroupPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetachGroupPolicy']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DetachGroupPolicy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DetachGroupPolicy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDetachGroupPolicyQueryKey>
  >({
    queryKey: getActionDetachGroupPolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DetachGroupPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDetachGroupPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DetachGroupPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetachGroupPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DetachGroupPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDetachGroupPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DetachGroupPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDetachGroupPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDetachGroupPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DetachGroupPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetachGroupPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DetachGroupPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDetachGroupPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DetachGroupPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDetachGroupPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDetachGroupPolicyMutationKey() {
  return ['#Action=DetachGroupPolicy', '/#Action=DetachGroupPolicy', 'POST'] as const
}

export function getPostActionDetachGroupPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetachGroupPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DetachGroupPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DetachGroupPolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=DetachGroupPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDetachGroupPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DetachGroupPolicy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDetachGroupPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetachGroupPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DetachGroupPolicy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DetachGroupPolicy']['post']>[0]
          options: Parameters<(typeof client)['#Action=DetachGroupPolicy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDetachGroupPolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDetachRolePolicyQueryKey(
  options: Parameters<(typeof client)['#Action=DetachRolePolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DetachRolePolicy', '/#Action=DetachRolePolicy', keyArgs] as const
}

export function getActionDetachRolePolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DetachRolePolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetachRolePolicy']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DetachRolePolicy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DetachRolePolicy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDetachRolePolicyQueryKey>
  >({
    queryKey: getActionDetachRolePolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DetachRolePolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDetachRolePolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DetachRolePolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetachRolePolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DetachRolePolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDetachRolePolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DetachRolePolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDetachRolePolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDetachRolePolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DetachRolePolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetachRolePolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DetachRolePolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDetachRolePolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DetachRolePolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDetachRolePolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDetachRolePolicyMutationKey() {
  return ['#Action=DetachRolePolicy', '/#Action=DetachRolePolicy', 'POST'] as const
}

export function getPostActionDetachRolePolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetachRolePolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DetachRolePolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DetachRolePolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=DetachRolePolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDetachRolePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DetachRolePolicy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDetachRolePolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetachRolePolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DetachRolePolicy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DetachRolePolicy']['post']>[0]
          options: Parameters<(typeof client)['#Action=DetachRolePolicy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDetachRolePolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDetachUserPolicyQueryKey(
  options: Parameters<(typeof client)['#Action=DetachUserPolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DetachUserPolicy', '/#Action=DetachUserPolicy', keyArgs] as const
}

export function getActionDetachUserPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DetachUserPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetachUserPolicy']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DetachUserPolicy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DetachUserPolicy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDetachUserPolicyQueryKey>
  >({
    queryKey: getActionDetachUserPolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DetachUserPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDetachUserPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DetachUserPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetachUserPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DetachUserPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDetachUserPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DetachUserPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDetachUserPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDetachUserPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DetachUserPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetachUserPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DetachUserPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDetachUserPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DetachUserPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDetachUserPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDetachUserPolicyMutationKey() {
  return ['#Action=DetachUserPolicy', '/#Action=DetachUserPolicy', 'POST'] as const
}

export function getPostActionDetachUserPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetachUserPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DetachUserPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DetachUserPolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=DetachUserPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDetachUserPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DetachUserPolicy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDetachUserPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetachUserPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DetachUserPolicy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DetachUserPolicy']['post']>[0]
          options: Parameters<(typeof client)['#Action=DetachUserPolicy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDetachUserPolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionEnableMFADeviceQueryKey(
  options: Parameters<(typeof client)['#Action=EnableMFADevice']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=EnableMFADevice', '/#Action=EnableMFADevice', keyArgs] as const
}

export function getActionEnableMFADeviceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=EnableMFADevice']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=EnableMFADevice']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=EnableMFADevice']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=EnableMFADevice']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionEnableMFADeviceQueryKey>
  >({
    queryKey: getActionEnableMFADeviceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=EnableMFADevice'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionEnableMFADevice<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=EnableMFADevice']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=EnableMFADevice']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=EnableMFADevice']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionEnableMFADeviceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=EnableMFADevice']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionEnableMFADeviceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionEnableMFADevice<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=EnableMFADevice']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=EnableMFADevice']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=EnableMFADevice']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionEnableMFADeviceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=EnableMFADevice']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionEnableMFADeviceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionEnableMFADeviceMutationKey() {
  return ['#Action=EnableMFADevice', '/#Action=EnableMFADevice', 'POST'] as const
}

export function getPostActionEnableMFADeviceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=EnableMFADevice']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=EnableMFADevice']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=EnableMFADevice']['post']>[0]
      options: Parameters<(typeof client)['#Action=EnableMFADevice']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionEnableMFADeviceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=EnableMFADevice'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionEnableMFADevice<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=EnableMFADevice']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=EnableMFADevice']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=EnableMFADevice']['post']>[0]
          options: Parameters<(typeof client)['#Action=EnableMFADevice']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionEnableMFADeviceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionGenerateCredentialReportQueryKey(
  options: Parameters<(typeof client)['#Action=GenerateCredentialReport']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GenerateCredentialReport', '/#Action=GenerateCredentialReport', keyArgs] as const
}

export function getActionGenerateCredentialReportQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GenerateCredentialReport']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GenerateCredentialReport']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GenerateCredentialReport']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GenerateCredentialReport']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGenerateCredentialReportQueryKey>
  >({
    queryKey: getActionGenerateCredentialReportQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GenerateCredentialReport'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGenerateCredentialReport<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GenerateCredentialReport']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GenerateCredentialReport']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GenerateCredentialReport']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGenerateCredentialReportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GenerateCredentialReport']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionGenerateCredentialReportQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionGenerateCredentialReport<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GenerateCredentialReport']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GenerateCredentialReport']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GenerateCredentialReport']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGenerateCredentialReportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GenerateCredentialReport']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionGenerateCredentialReportQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionGenerateCredentialReportMutationKey() {
  return ['#Action=GenerateCredentialReport', '/#Action=GenerateCredentialReport', 'POST'] as const
}

export function getPostActionGenerateCredentialReportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GenerateCredentialReport']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GenerateCredentialReport']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['#Action=GenerateCredentialReport']['post']>[0]
      options: Parameters<(typeof client)['#Action=GenerateCredentialReport']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGenerateCredentialReportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GenerateCredentialReport'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGenerateCredentialReport<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GenerateCredentialReport']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GenerateCredentialReport']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['#Action=GenerateCredentialReport']['post']>[0]
          options: Parameters<(typeof client)['#Action=GenerateCredentialReport']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGenerateCredentialReportMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionGenerateOrganizationsAccessReportQueryKey(
  options: Parameters<(typeof client)['#Action=GenerateOrganizationsAccessReport']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=GenerateOrganizationsAccessReport',
    '/#Action=GenerateOrganizationsAccessReport',
    keyArgs,
  ] as const
}

export function getActionGenerateOrganizationsAccessReportQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GenerateOrganizationsAccessReport']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GenerateOrganizationsAccessReport']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GenerateOrganizationsAccessReport']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GenerateOrganizationsAccessReport']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGenerateOrganizationsAccessReportQueryKey>
  >({
    queryKey: getActionGenerateOrganizationsAccessReportQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GenerateOrganizationsAccessReport'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGenerateOrganizationsAccessReport<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GenerateOrganizationsAccessReport']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GenerateOrganizationsAccessReport']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GenerateOrganizationsAccessReport']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGenerateOrganizationsAccessReportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GenerateOrganizationsAccessReport']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionGenerateOrganizationsAccessReportQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionGenerateOrganizationsAccessReport<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GenerateOrganizationsAccessReport']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GenerateOrganizationsAccessReport']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GenerateOrganizationsAccessReport']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGenerateOrganizationsAccessReportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GenerateOrganizationsAccessReport']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionGenerateOrganizationsAccessReportQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionGenerateOrganizationsAccessReportMutationKey() {
  return [
    '#Action=GenerateOrganizationsAccessReport',
    '/#Action=GenerateOrganizationsAccessReport',
    'POST',
  ] as const
}

export function getPostActionGenerateOrganizationsAccessReportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GenerateOrganizationsAccessReport']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GenerateOrganizationsAccessReport']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GenerateOrganizationsAccessReport']['post']>[0]
      options: Parameters<(typeof client)['#Action=GenerateOrganizationsAccessReport']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGenerateOrganizationsAccessReportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GenerateOrganizationsAccessReport'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGenerateOrganizationsAccessReport<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GenerateOrganizationsAccessReport']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GenerateOrganizationsAccessReport']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=GenerateOrganizationsAccessReport']['post']>[0]
          options: Parameters<
            (typeof client)['#Action=GenerateOrganizationsAccessReport']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGenerateOrganizationsAccessReportMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionGenerateServiceLastAccessedDetailsQueryKey(
  options: Parameters<(typeof client)['#Action=GenerateServiceLastAccessedDetails']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=GenerateServiceLastAccessedDetails',
    '/#Action=GenerateServiceLastAccessedDetails',
    keyArgs,
  ] as const
}

export function getActionGenerateServiceLastAccessedDetailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GenerateServiceLastAccessedDetails']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GenerateServiceLastAccessedDetails']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GenerateServiceLastAccessedDetails']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GenerateServiceLastAccessedDetails']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGenerateServiceLastAccessedDetailsQueryKey>
  >({
    queryKey: getActionGenerateServiceLastAccessedDetailsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GenerateServiceLastAccessedDetails'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGenerateServiceLastAccessedDetails<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GenerateServiceLastAccessedDetails']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GenerateServiceLastAccessedDetails']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GenerateServiceLastAccessedDetails']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGenerateServiceLastAccessedDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GenerateServiceLastAccessedDetails']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionGenerateServiceLastAccessedDetailsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionGenerateServiceLastAccessedDetails<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GenerateServiceLastAccessedDetails']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GenerateServiceLastAccessedDetails']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GenerateServiceLastAccessedDetails']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGenerateServiceLastAccessedDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GenerateServiceLastAccessedDetails']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionGenerateServiceLastAccessedDetailsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionGenerateServiceLastAccessedDetailsMutationKey() {
  return [
    '#Action=GenerateServiceLastAccessedDetails',
    '/#Action=GenerateServiceLastAccessedDetails',
    'POST',
  ] as const
}

export function getPostActionGenerateServiceLastAccessedDetailsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GenerateServiceLastAccessedDetails']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GenerateServiceLastAccessedDetails']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GenerateServiceLastAccessedDetails']['post']>[0]
      options: Parameters<(typeof client)['#Action=GenerateServiceLastAccessedDetails']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGenerateServiceLastAccessedDetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GenerateServiceLastAccessedDetails'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGenerateServiceLastAccessedDetails<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GenerateServiceLastAccessedDetails']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=GenerateServiceLastAccessedDetails']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=GenerateServiceLastAccessedDetails']['post']>[0]
          options: Parameters<
            (typeof client)['#Action=GenerateServiceLastAccessedDetails']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGenerateServiceLastAccessedDetailsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionGetAccessKeyLastUsedQueryKey(
  options: Parameters<(typeof client)['#Action=GetAccessKeyLastUsed']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetAccessKeyLastUsed', '/#Action=GetAccessKeyLastUsed', keyArgs] as const
}

export function getActionGetAccessKeyLastUsedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetAccessKeyLastUsed']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetAccessKeyLastUsed']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetAccessKeyLastUsed']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetAccessKeyLastUsed']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetAccessKeyLastUsedQueryKey>
  >({
    queryKey: getActionGetAccessKeyLastUsedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetAccessKeyLastUsed'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetAccessKeyLastUsed<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetAccessKeyLastUsed']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetAccessKeyLastUsed']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetAccessKeyLastUsed']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetAccessKeyLastUsedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetAccessKeyLastUsed']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionGetAccessKeyLastUsedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionGetAccessKeyLastUsed<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetAccessKeyLastUsed']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetAccessKeyLastUsed']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetAccessKeyLastUsed']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetAccessKeyLastUsedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetAccessKeyLastUsed']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionGetAccessKeyLastUsedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionGetAccessKeyLastUsedMutationKey() {
  return ['#Action=GetAccessKeyLastUsed', '/#Action=GetAccessKeyLastUsed', 'POST'] as const
}

export function getPostActionGetAccessKeyLastUsedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetAccessKeyLastUsed']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetAccessKeyLastUsed']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetAccessKeyLastUsed']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetAccessKeyLastUsed']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetAccessKeyLastUsedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetAccessKeyLastUsed'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetAccessKeyLastUsed<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetAccessKeyLastUsed']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetAccessKeyLastUsed']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=GetAccessKeyLastUsed']['post']>[0]
          options: Parameters<(typeof client)['#Action=GetAccessKeyLastUsed']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetAccessKeyLastUsedMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionGetAccountAuthorizationDetailsQueryKey(
  options: Parameters<(typeof client)['#Action=GetAccountAuthorizationDetails']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=GetAccountAuthorizationDetails',
    '/#Action=GetAccountAuthorizationDetails',
    keyArgs,
  ] as const
}

export function getActionGetAccountAuthorizationDetailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetAccountAuthorizationDetails']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetAccountAuthorizationDetails']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetAccountAuthorizationDetails']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetAccountAuthorizationDetails']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetAccountAuthorizationDetailsQueryKey>
  >({
    queryKey: getActionGetAccountAuthorizationDetailsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetAccountAuthorizationDetails'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetAccountAuthorizationDetails<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetAccountAuthorizationDetails']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetAccountAuthorizationDetails']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetAccountAuthorizationDetails']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetAccountAuthorizationDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetAccountAuthorizationDetails']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionGetAccountAuthorizationDetailsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionGetAccountAuthorizationDetails<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetAccountAuthorizationDetails']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetAccountAuthorizationDetails']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetAccountAuthorizationDetails']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetAccountAuthorizationDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetAccountAuthorizationDetails']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionGetAccountAuthorizationDetailsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionGetAccountAuthorizationDetailsMutationKey() {
  return [
    '#Action=GetAccountAuthorizationDetails',
    '/#Action=GetAccountAuthorizationDetails',
    'POST',
  ] as const
}

export function getPostActionGetAccountAuthorizationDetailsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetAccountAuthorizationDetails']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetAccountAuthorizationDetails']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetAccountAuthorizationDetails']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetAccountAuthorizationDetails']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetAccountAuthorizationDetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetAccountAuthorizationDetails'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetAccountAuthorizationDetails<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetAccountAuthorizationDetails']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetAccountAuthorizationDetails']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=GetAccountAuthorizationDetails']['post']>[0]
          options: Parameters<(typeof client)['#Action=GetAccountAuthorizationDetails']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetAccountAuthorizationDetailsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionGetAccountPasswordPolicyQueryKey(
  options: Parameters<(typeof client)['#Action=GetAccountPasswordPolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetAccountPasswordPolicy', '/#Action=GetAccountPasswordPolicy', keyArgs] as const
}

export function getActionGetAccountPasswordPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetAccountPasswordPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetAccountPasswordPolicy']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetAccountPasswordPolicy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetAccountPasswordPolicy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetAccountPasswordPolicyQueryKey>
  >({
    queryKey: getActionGetAccountPasswordPolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetAccountPasswordPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetAccountPasswordPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetAccountPasswordPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetAccountPasswordPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetAccountPasswordPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetAccountPasswordPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetAccountPasswordPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionGetAccountPasswordPolicyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionGetAccountPasswordPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetAccountPasswordPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetAccountPasswordPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetAccountPasswordPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetAccountPasswordPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetAccountPasswordPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionGetAccountPasswordPolicyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionGetAccountPasswordPolicyMutationKey() {
  return ['#Action=GetAccountPasswordPolicy', '/#Action=GetAccountPasswordPolicy', 'POST'] as const
}

export function getPostActionGetAccountPasswordPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetAccountPasswordPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetAccountPasswordPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['#Action=GetAccountPasswordPolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetAccountPasswordPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetAccountPasswordPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetAccountPasswordPolicy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetAccountPasswordPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetAccountPasswordPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetAccountPasswordPolicy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['#Action=GetAccountPasswordPolicy']['post']>[0]
          options: Parameters<(typeof client)['#Action=GetAccountPasswordPolicy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetAccountPasswordPolicyMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionGetAccountSummaryQueryKey(
  options: Parameters<(typeof client)['#Action=GetAccountSummary']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetAccountSummary', '/#Action=GetAccountSummary', keyArgs] as const
}

export function getActionGetAccountSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetAccountSummary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetAccountSummary']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetAccountSummary']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetAccountSummary']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetAccountSummaryQueryKey>
  >({
    queryKey: getActionGetAccountSummaryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetAccountSummary'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetAccountSummary<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetAccountSummary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetAccountSummary']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetAccountSummary']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetAccountSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetAccountSummary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionGetAccountSummaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionGetAccountSummary<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetAccountSummary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetAccountSummary']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetAccountSummary']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetAccountSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetAccountSummary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionGetAccountSummaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionGetAccountSummaryMutationKey() {
  return ['#Action=GetAccountSummary', '/#Action=GetAccountSummary', 'POST'] as const
}

export function getPostActionGetAccountSummaryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetAccountSummary']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetAccountSummary']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['#Action=GetAccountSummary']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetAccountSummary']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetAccountSummaryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetAccountSummary'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetAccountSummary<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetAccountSummary']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetAccountSummary']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['#Action=GetAccountSummary']['post']>[0]
          options: Parameters<(typeof client)['#Action=GetAccountSummary']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetAccountSummaryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionGetContextKeysForCustomPolicyQueryKey(
  options: Parameters<(typeof client)['#Action=GetContextKeysForCustomPolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=GetContextKeysForCustomPolicy',
    '/#Action=GetContextKeysForCustomPolicy',
    keyArgs,
  ] as const
}

export function getActionGetContextKeysForCustomPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetContextKeysForCustomPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetContextKeysForCustomPolicy']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetContextKeysForCustomPolicy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetContextKeysForCustomPolicy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetContextKeysForCustomPolicyQueryKey>
  >({
    queryKey: getActionGetContextKeysForCustomPolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetContextKeysForCustomPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetContextKeysForCustomPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetContextKeysForCustomPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetContextKeysForCustomPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetContextKeysForCustomPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetContextKeysForCustomPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetContextKeysForCustomPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionGetContextKeysForCustomPolicyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionGetContextKeysForCustomPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetContextKeysForCustomPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetContextKeysForCustomPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetContextKeysForCustomPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetContextKeysForCustomPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetContextKeysForCustomPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionGetContextKeysForCustomPolicyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionGetContextKeysForCustomPolicyMutationKey() {
  return [
    '#Action=GetContextKeysForCustomPolicy',
    '/#Action=GetContextKeysForCustomPolicy',
    'POST',
  ] as const
}

export function getPostActionGetContextKeysForCustomPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetContextKeysForCustomPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetContextKeysForCustomPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetContextKeysForCustomPolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetContextKeysForCustomPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetContextKeysForCustomPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetContextKeysForCustomPolicy'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetContextKeysForCustomPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetContextKeysForCustomPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetContextKeysForCustomPolicy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=GetContextKeysForCustomPolicy']['post']>[0]
          options: Parameters<(typeof client)['#Action=GetContextKeysForCustomPolicy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetContextKeysForCustomPolicyMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionGetContextKeysForPrincipalPolicyQueryKey(
  options: Parameters<(typeof client)['#Action=GetContextKeysForPrincipalPolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=GetContextKeysForPrincipalPolicy',
    '/#Action=GetContextKeysForPrincipalPolicy',
    keyArgs,
  ] as const
}

export function getActionGetContextKeysForPrincipalPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetContextKeysForPrincipalPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetContextKeysForPrincipalPolicy']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetContextKeysForPrincipalPolicy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetContextKeysForPrincipalPolicy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetContextKeysForPrincipalPolicyQueryKey>
  >({
    queryKey: getActionGetContextKeysForPrincipalPolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetContextKeysForPrincipalPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetContextKeysForPrincipalPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetContextKeysForPrincipalPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetContextKeysForPrincipalPolicy']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetContextKeysForPrincipalPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetContextKeysForPrincipalPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetContextKeysForPrincipalPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionGetContextKeysForPrincipalPolicyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionGetContextKeysForPrincipalPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetContextKeysForPrincipalPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetContextKeysForPrincipalPolicy']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetContextKeysForPrincipalPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetContextKeysForPrincipalPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetContextKeysForPrincipalPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionGetContextKeysForPrincipalPolicyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionGetContextKeysForPrincipalPolicyMutationKey() {
  return [
    '#Action=GetContextKeysForPrincipalPolicy',
    '/#Action=GetContextKeysForPrincipalPolicy',
    'POST',
  ] as const
}

export function getPostActionGetContextKeysForPrincipalPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetContextKeysForPrincipalPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetContextKeysForPrincipalPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetContextKeysForPrincipalPolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetContextKeysForPrincipalPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetContextKeysForPrincipalPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetContextKeysForPrincipalPolicy'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetContextKeysForPrincipalPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetContextKeysForPrincipalPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetContextKeysForPrincipalPolicy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=GetContextKeysForPrincipalPolicy']['post']>[0]
          options: Parameters<
            (typeof client)['#Action=GetContextKeysForPrincipalPolicy']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetContextKeysForPrincipalPolicyMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionGetCredentialReportQueryKey(
  options: Parameters<(typeof client)['#Action=GetCredentialReport']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetCredentialReport', '/#Action=GetCredentialReport', keyArgs] as const
}

export function getActionGetCredentialReportQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetCredentialReport']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetCredentialReport']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetCredentialReport']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetCredentialReport']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetCredentialReportQueryKey>
  >({
    queryKey: getActionGetCredentialReportQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetCredentialReport'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetCredentialReport<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetCredentialReport']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetCredentialReport']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetCredentialReport']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetCredentialReportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetCredentialReport']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionGetCredentialReportQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionGetCredentialReport<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetCredentialReport']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetCredentialReport']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetCredentialReport']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetCredentialReportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetCredentialReport']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionGetCredentialReportQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionGetCredentialReportMutationKey() {
  return ['#Action=GetCredentialReport', '/#Action=GetCredentialReport', 'POST'] as const
}

export function getPostActionGetCredentialReportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetCredentialReport']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetCredentialReport']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['#Action=GetCredentialReport']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetCredentialReport']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetCredentialReportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetCredentialReport'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetCredentialReport<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetCredentialReport']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetCredentialReport']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['#Action=GetCredentialReport']['post']>[0]
          options: Parameters<(typeof client)['#Action=GetCredentialReport']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetCredentialReportMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionGetGroupQueryKey(
  options: Parameters<(typeof client)['#Action=GetGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetGroup', '/#Action=GetGroup', keyArgs] as const
}

export function getActionGetGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=GetGroup']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['#Action=GetGroup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetGroup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetGroupQueryKey>
  >({
    queryKey: getActionGetGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=GetGroup']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetGroup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionGetGroupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionGetGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=GetGroup']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetGroup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionGetGroupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionGetGroupMutationKey() {
  return ['#Action=GetGroup', '/#Action=GetGroup', 'POST'] as const
}

export function getPostActionGetGroupMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=GetGroup']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetGroup<
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=GetGroup']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetGroup']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=GetGroup']['post']>[0]
          options: Parameters<(typeof client)['#Action=GetGroup']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetGroupMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionGetGroupPolicyQueryKey(
  options: Parameters<(typeof client)['#Action=GetGroupPolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetGroupPolicy', '/#Action=GetGroupPolicy', keyArgs] as const
}

export function getActionGetGroupPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetGroupPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetGroupPolicy']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetGroupPolicy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetGroupPolicy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetGroupPolicyQueryKey>
  >({
    queryKey: getActionGetGroupPolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetGroupPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetGroupPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetGroupPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetGroupPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetGroupPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetGroupPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetGroupPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionGetGroupPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionGetGroupPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetGroupPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetGroupPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetGroupPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetGroupPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetGroupPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionGetGroupPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionGetGroupPolicyMutationKey() {
  return ['#Action=GetGroupPolicy', '/#Action=GetGroupPolicy', 'POST'] as const
}

export function getPostActionGetGroupPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetGroupPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetGroupPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetGroupPolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetGroupPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetGroupPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetGroupPolicy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetGroupPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetGroupPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetGroupPolicy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=GetGroupPolicy']['post']>[0]
          options: Parameters<(typeof client)['#Action=GetGroupPolicy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetGroupPolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionGetInstanceProfileQueryKey(
  options: Parameters<(typeof client)['#Action=GetInstanceProfile']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetInstanceProfile', '/#Action=GetInstanceProfile', keyArgs] as const
}

export function getActionGetInstanceProfileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetInstanceProfile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetInstanceProfile']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetInstanceProfile']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetInstanceProfile']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetInstanceProfileQueryKey>
  >({
    queryKey: getActionGetInstanceProfileQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetInstanceProfile'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetInstanceProfile<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetInstanceProfile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetInstanceProfile']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetInstanceProfile']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetInstanceProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetInstanceProfile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionGetInstanceProfileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionGetInstanceProfile<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetInstanceProfile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetInstanceProfile']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetInstanceProfile']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetInstanceProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetInstanceProfile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionGetInstanceProfileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionGetInstanceProfileMutationKey() {
  return ['#Action=GetInstanceProfile', '/#Action=GetInstanceProfile', 'POST'] as const
}

export function getPostActionGetInstanceProfileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetInstanceProfile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetInstanceProfile']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetInstanceProfile']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetInstanceProfile']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetInstanceProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetInstanceProfile'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetInstanceProfile<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetInstanceProfile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetInstanceProfile']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=GetInstanceProfile']['post']>[0]
          options: Parameters<(typeof client)['#Action=GetInstanceProfile']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetInstanceProfileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionGetLoginProfileQueryKey(
  options: Parameters<(typeof client)['#Action=GetLoginProfile']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetLoginProfile', '/#Action=GetLoginProfile', keyArgs] as const
}

export function getActionGetLoginProfileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetLoginProfile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetLoginProfile']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetLoginProfile']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetLoginProfile']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetLoginProfileQueryKey>
  >({
    queryKey: getActionGetLoginProfileQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetLoginProfile'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetLoginProfile<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetLoginProfile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetLoginProfile']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetLoginProfile']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetLoginProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetLoginProfile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionGetLoginProfileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionGetLoginProfile<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetLoginProfile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetLoginProfile']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetLoginProfile']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetLoginProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetLoginProfile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionGetLoginProfileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionGetLoginProfileMutationKey() {
  return ['#Action=GetLoginProfile', '/#Action=GetLoginProfile', 'POST'] as const
}

export function getPostActionGetLoginProfileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetLoginProfile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetLoginProfile']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetLoginProfile']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetLoginProfile']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetLoginProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetLoginProfile'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetLoginProfile<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetLoginProfile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetLoginProfile']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=GetLoginProfile']['post']>[0]
          options: Parameters<(typeof client)['#Action=GetLoginProfile']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetLoginProfileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionGetMFADeviceQueryKey(
  options: Parameters<(typeof client)['#Action=GetMFADevice']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetMFADevice', '/#Action=GetMFADevice', keyArgs] as const
}

export function getActionGetMFADeviceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetMFADevice']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetMFADevice']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetMFADevice']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetMFADevice']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetMFADeviceQueryKey>
  >({
    queryKey: getActionGetMFADeviceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetMFADevice'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetMFADevice<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetMFADevice']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetMFADevice']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetMFADevice']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetMFADeviceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetMFADevice']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionGetMFADeviceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionGetMFADevice<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetMFADevice']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetMFADevice']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetMFADevice']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetMFADeviceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetMFADevice']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionGetMFADeviceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionGetMFADeviceMutationKey() {
  return ['#Action=GetMFADevice', '/#Action=GetMFADevice', 'POST'] as const
}

export function getPostActionGetMFADeviceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetMFADevice']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetMFADevice']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetMFADevice']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetMFADevice']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetMFADeviceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetMFADevice'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetMFADevice<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetMFADevice']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetMFADevice']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=GetMFADevice']['post']>[0]
          options: Parameters<(typeof client)['#Action=GetMFADevice']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetMFADeviceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionGetOpenIDConnectProviderQueryKey(
  options: Parameters<(typeof client)['#Action=GetOpenIDConnectProvider']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetOpenIDConnectProvider', '/#Action=GetOpenIDConnectProvider', keyArgs] as const
}

export function getActionGetOpenIDConnectProviderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetOpenIDConnectProvider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetOpenIDConnectProvider']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetOpenIDConnectProvider']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetOpenIDConnectProvider']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetOpenIDConnectProviderQueryKey>
  >({
    queryKey: getActionGetOpenIDConnectProviderQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetOpenIDConnectProvider'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetOpenIDConnectProvider<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetOpenIDConnectProvider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetOpenIDConnectProvider']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetOpenIDConnectProvider']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetOpenIDConnectProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetOpenIDConnectProvider']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionGetOpenIDConnectProviderQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionGetOpenIDConnectProvider<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetOpenIDConnectProvider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetOpenIDConnectProvider']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetOpenIDConnectProvider']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetOpenIDConnectProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetOpenIDConnectProvider']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionGetOpenIDConnectProviderQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionGetOpenIDConnectProviderMutationKey() {
  return ['#Action=GetOpenIDConnectProvider', '/#Action=GetOpenIDConnectProvider', 'POST'] as const
}

export function getPostActionGetOpenIDConnectProviderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetOpenIDConnectProvider']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetOpenIDConnectProvider']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetOpenIDConnectProvider']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetOpenIDConnectProvider']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetOpenIDConnectProviderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetOpenIDConnectProvider'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetOpenIDConnectProvider<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetOpenIDConnectProvider']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetOpenIDConnectProvider']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=GetOpenIDConnectProvider']['post']>[0]
          options: Parameters<(typeof client)['#Action=GetOpenIDConnectProvider']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetOpenIDConnectProviderMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionGetOrganizationsAccessReportQueryKey(
  options: Parameters<(typeof client)['#Action=GetOrganizationsAccessReport']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=GetOrganizationsAccessReport',
    '/#Action=GetOrganizationsAccessReport',
    keyArgs,
  ] as const
}

export function getActionGetOrganizationsAccessReportQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetOrganizationsAccessReport']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetOrganizationsAccessReport']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetOrganizationsAccessReport']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetOrganizationsAccessReport']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetOrganizationsAccessReportQueryKey>
  >({
    queryKey: getActionGetOrganizationsAccessReportQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetOrganizationsAccessReport'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetOrganizationsAccessReport<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetOrganizationsAccessReport']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetOrganizationsAccessReport']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetOrganizationsAccessReport']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetOrganizationsAccessReportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetOrganizationsAccessReport']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionGetOrganizationsAccessReportQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionGetOrganizationsAccessReport<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetOrganizationsAccessReport']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetOrganizationsAccessReport']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetOrganizationsAccessReport']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetOrganizationsAccessReportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetOrganizationsAccessReport']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionGetOrganizationsAccessReportQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionGetOrganizationsAccessReportMutationKey() {
  return [
    '#Action=GetOrganizationsAccessReport',
    '/#Action=GetOrganizationsAccessReport',
    'POST',
  ] as const
}

export function getPostActionGetOrganizationsAccessReportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetOrganizationsAccessReport']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetOrganizationsAccessReport']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetOrganizationsAccessReport']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetOrganizationsAccessReport']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetOrganizationsAccessReportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetOrganizationsAccessReport'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetOrganizationsAccessReport<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetOrganizationsAccessReport']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetOrganizationsAccessReport']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=GetOrganizationsAccessReport']['post']>[0]
          options: Parameters<(typeof client)['#Action=GetOrganizationsAccessReport']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetOrganizationsAccessReportMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionGetPolicyQueryKey(
  options: Parameters<(typeof client)['#Action=GetPolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetPolicy', '/#Action=GetPolicy', keyArgs] as const
}

export function getActionGetPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=GetPolicy']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['#Action=GetPolicy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetPolicy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetPolicyQueryKey>
  >({
    queryKey: getActionGetPolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=GetPolicy']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionGetPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionGetPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=GetPolicy']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionGetPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionGetPolicyMutationKey() {
  return ['#Action=GetPolicy', '/#Action=GetPolicy', 'POST'] as const
}

export function getPostActionGetPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetPolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetPolicy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetPolicy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=GetPolicy']['post']>[0]
          options: Parameters<(typeof client)['#Action=GetPolicy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetPolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionGetPolicyVersionQueryKey(
  options: Parameters<(typeof client)['#Action=GetPolicyVersion']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetPolicyVersion', '/#Action=GetPolicyVersion', keyArgs] as const
}

export function getActionGetPolicyVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetPolicyVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetPolicyVersion']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetPolicyVersion']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetPolicyVersion']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetPolicyVersionQueryKey>
  >({
    queryKey: getActionGetPolicyVersionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetPolicyVersion'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetPolicyVersion<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetPolicyVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetPolicyVersion']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetPolicyVersion']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetPolicyVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetPolicyVersion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionGetPolicyVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionGetPolicyVersion<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetPolicyVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetPolicyVersion']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetPolicyVersion']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetPolicyVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetPolicyVersion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionGetPolicyVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionGetPolicyVersionMutationKey() {
  return ['#Action=GetPolicyVersion', '/#Action=GetPolicyVersion', 'POST'] as const
}

export function getPostActionGetPolicyVersionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetPolicyVersion']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetPolicyVersion']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetPolicyVersion']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetPolicyVersion']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetPolicyVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetPolicyVersion'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetPolicyVersion<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetPolicyVersion']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetPolicyVersion']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=GetPolicyVersion']['post']>[0]
          options: Parameters<(typeof client)['#Action=GetPolicyVersion']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetPolicyVersionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionGetRoleQueryKey(
  options: Parameters<(typeof client)['#Action=GetRole']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetRole', '/#Action=GetRole', keyArgs] as const
}

export function getActionGetRoleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetRole']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=GetRole']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['#Action=GetRole']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetRole']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetRoleQueryKey>
  >({
    queryKey: getActionGetRoleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetRole'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetRole<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetRole']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=GetRole']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetRole']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetRoleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetRole']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionGetRoleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionGetRole<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetRole']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=GetRole']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetRole']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetRoleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetRole']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionGetRoleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionGetRoleMutationKey() {
  return ['#Action=GetRole', '/#Action=GetRole', 'POST'] as const
}

export function getPostActionGetRoleMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=GetRole']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetRole']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetRole']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetRole']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetRoleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetRole'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetRole<
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=GetRole']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetRole']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=GetRole']['post']>[0]
          options: Parameters<(typeof client)['#Action=GetRole']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetRoleMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionGetRolePolicyQueryKey(
  options: Parameters<(typeof client)['#Action=GetRolePolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetRolePolicy', '/#Action=GetRolePolicy', keyArgs] as const
}

export function getActionGetRolePolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetRolePolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetRolePolicy']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetRolePolicy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetRolePolicy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetRolePolicyQueryKey>
  >({
    queryKey: getActionGetRolePolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetRolePolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetRolePolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetRolePolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetRolePolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetRolePolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetRolePolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetRolePolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionGetRolePolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionGetRolePolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetRolePolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetRolePolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetRolePolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetRolePolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetRolePolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionGetRolePolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionGetRolePolicyMutationKey() {
  return ['#Action=GetRolePolicy', '/#Action=GetRolePolicy', 'POST'] as const
}

export function getPostActionGetRolePolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetRolePolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetRolePolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetRolePolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetRolePolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetRolePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetRolePolicy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetRolePolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetRolePolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetRolePolicy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=GetRolePolicy']['post']>[0]
          options: Parameters<(typeof client)['#Action=GetRolePolicy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetRolePolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionGetSAMLProviderQueryKey(
  options: Parameters<(typeof client)['#Action=GetSAMLProvider']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetSAMLProvider', '/#Action=GetSAMLProvider', keyArgs] as const
}

export function getActionGetSAMLProviderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetSAMLProvider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSAMLProvider']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetSAMLProvider']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetSAMLProvider']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetSAMLProviderQueryKey>
  >({
    queryKey: getActionGetSAMLProviderQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetSAMLProvider'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetSAMLProvider<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetSAMLProvider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSAMLProvider']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetSAMLProvider']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetSAMLProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetSAMLProvider']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionGetSAMLProviderQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionGetSAMLProvider<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetSAMLProvider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSAMLProvider']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetSAMLProvider']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetSAMLProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetSAMLProvider']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionGetSAMLProviderQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionGetSAMLProviderMutationKey() {
  return ['#Action=GetSAMLProvider', '/#Action=GetSAMLProvider', 'POST'] as const
}

export function getPostActionGetSAMLProviderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSAMLProvider']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetSAMLProvider']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetSAMLProvider']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetSAMLProvider']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetSAMLProviderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetSAMLProvider'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetSAMLProvider<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSAMLProvider']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetSAMLProvider']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=GetSAMLProvider']['post']>[0]
          options: Parameters<(typeof client)['#Action=GetSAMLProvider']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetSAMLProviderMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionGetSSHPublicKeyQueryKey(
  options: Parameters<(typeof client)['#Action=GetSSHPublicKey']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetSSHPublicKey', '/#Action=GetSSHPublicKey', keyArgs] as const
}

export function getActionGetSSHPublicKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetSSHPublicKey']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSSHPublicKey']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetSSHPublicKey']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetSSHPublicKey']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetSSHPublicKeyQueryKey>
  >({
    queryKey: getActionGetSSHPublicKeyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetSSHPublicKey'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetSSHPublicKey<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetSSHPublicKey']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSSHPublicKey']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetSSHPublicKey']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetSSHPublicKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetSSHPublicKey']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionGetSSHPublicKeyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionGetSSHPublicKey<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetSSHPublicKey']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSSHPublicKey']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetSSHPublicKey']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetSSHPublicKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetSSHPublicKey']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionGetSSHPublicKeyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionGetSSHPublicKeyMutationKey() {
  return ['#Action=GetSSHPublicKey', '/#Action=GetSSHPublicKey', 'POST'] as const
}

export function getPostActionGetSSHPublicKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSSHPublicKey']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetSSHPublicKey']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetSSHPublicKey']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetSSHPublicKey']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetSSHPublicKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetSSHPublicKey'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetSSHPublicKey<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSSHPublicKey']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetSSHPublicKey']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=GetSSHPublicKey']['post']>[0]
          options: Parameters<(typeof client)['#Action=GetSSHPublicKey']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetSSHPublicKeyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionGetServerCertificateQueryKey(
  options: Parameters<(typeof client)['#Action=GetServerCertificate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetServerCertificate', '/#Action=GetServerCertificate', keyArgs] as const
}

export function getActionGetServerCertificateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetServerCertificate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetServerCertificate']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetServerCertificate']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetServerCertificate']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetServerCertificateQueryKey>
  >({
    queryKey: getActionGetServerCertificateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetServerCertificate'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetServerCertificate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetServerCertificate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetServerCertificate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetServerCertificate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetServerCertificateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetServerCertificate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionGetServerCertificateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionGetServerCertificate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetServerCertificate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetServerCertificate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetServerCertificate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetServerCertificateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetServerCertificate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionGetServerCertificateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionGetServerCertificateMutationKey() {
  return ['#Action=GetServerCertificate', '/#Action=GetServerCertificate', 'POST'] as const
}

export function getPostActionGetServerCertificateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetServerCertificate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetServerCertificate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetServerCertificate']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetServerCertificate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetServerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetServerCertificate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetServerCertificate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetServerCertificate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetServerCertificate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=GetServerCertificate']['post']>[0]
          options: Parameters<(typeof client)['#Action=GetServerCertificate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetServerCertificateMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionGetServiceLastAccessedDetailsQueryKey(
  options: Parameters<(typeof client)['#Action=GetServiceLastAccessedDetails']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=GetServiceLastAccessedDetails',
    '/#Action=GetServiceLastAccessedDetails',
    keyArgs,
  ] as const
}

export function getActionGetServiceLastAccessedDetailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetServiceLastAccessedDetails']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetServiceLastAccessedDetails']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetServiceLastAccessedDetails']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetServiceLastAccessedDetails']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetServiceLastAccessedDetailsQueryKey>
  >({
    queryKey: getActionGetServiceLastAccessedDetailsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetServiceLastAccessedDetails'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetServiceLastAccessedDetails<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetServiceLastAccessedDetails']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetServiceLastAccessedDetails']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetServiceLastAccessedDetails']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetServiceLastAccessedDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetServiceLastAccessedDetails']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionGetServiceLastAccessedDetailsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionGetServiceLastAccessedDetails<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetServiceLastAccessedDetails']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetServiceLastAccessedDetails']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetServiceLastAccessedDetails']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetServiceLastAccessedDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetServiceLastAccessedDetails']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionGetServiceLastAccessedDetailsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionGetServiceLastAccessedDetailsMutationKey() {
  return [
    '#Action=GetServiceLastAccessedDetails',
    '/#Action=GetServiceLastAccessedDetails',
    'POST',
  ] as const
}

export function getPostActionGetServiceLastAccessedDetailsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetServiceLastAccessedDetails']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetServiceLastAccessedDetails']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetServiceLastAccessedDetails']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetServiceLastAccessedDetails']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetServiceLastAccessedDetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetServiceLastAccessedDetails'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetServiceLastAccessedDetails<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetServiceLastAccessedDetails']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetServiceLastAccessedDetails']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=GetServiceLastAccessedDetails']['post']>[0]
          options: Parameters<(typeof client)['#Action=GetServiceLastAccessedDetails']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetServiceLastAccessedDetailsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionGetServiceLastAccessedDetailsWithEntitiesQueryKey(
  options: Parameters<
    (typeof client)['#Action=GetServiceLastAccessedDetailsWithEntities']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=GetServiceLastAccessedDetailsWithEntities',
    '/#Action=GetServiceLastAccessedDetailsWithEntities',
    keyArgs,
  ] as const
}

export function getActionGetServiceLastAccessedDetailsWithEntitiesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['#Action=GetServiceLastAccessedDetailsWithEntities']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetServiceLastAccessedDetailsWithEntities']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client)['#Action=GetServiceLastAccessedDetailsWithEntities']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=GetServiceLastAccessedDetailsWithEntities']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetServiceLastAccessedDetailsWithEntitiesQueryKey>
  >({
    queryKey: getActionGetServiceLastAccessedDetailsWithEntitiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetServiceLastAccessedDetailsWithEntities'].get(
        { ...options, fetch: { ...options.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  })
}

export function useActionGetServiceLastAccessedDetailsWithEntities<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['#Action=GetServiceLastAccessedDetailsWithEntities']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetServiceLastAccessedDetailsWithEntities']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=GetServiceLastAccessedDetailsWithEntities']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetServiceLastAccessedDetailsWithEntitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['#Action=GetServiceLastAccessedDetailsWithEntities']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionGetServiceLastAccessedDetailsWithEntitiesQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionGetServiceLastAccessedDetailsWithEntities<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['#Action=GetServiceLastAccessedDetailsWithEntities']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetServiceLastAccessedDetailsWithEntities']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=GetServiceLastAccessedDetailsWithEntities']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetServiceLastAccessedDetailsWithEntitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['#Action=GetServiceLastAccessedDetailsWithEntities']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionGetServiceLastAccessedDetailsWithEntitiesQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionGetServiceLastAccessedDetailsWithEntitiesMutationKey() {
  return [
    '#Action=GetServiceLastAccessedDetailsWithEntities',
    '/#Action=GetServiceLastAccessedDetailsWithEntities',
    'POST',
  ] as const
}

export function getPostActionGetServiceLastAccessedDetailsWithEntitiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetServiceLastAccessedDetailsWithEntities']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=GetServiceLastAccessedDetailsWithEntities']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#Action=GetServiceLastAccessedDetailsWithEntities']['post']
      >[0]
      options: Parameters<
        (typeof client)['#Action=GetServiceLastAccessedDetailsWithEntities']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetServiceLastAccessedDetailsWithEntitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#Action=GetServiceLastAccessedDetailsWithEntities'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetServiceLastAccessedDetailsWithEntities<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetServiceLastAccessedDetailsWithEntities']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=GetServiceLastAccessedDetailsWithEntities']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#Action=GetServiceLastAccessedDetailsWithEntities']['post']
          >[0]
          options: Parameters<
            (typeof client)['#Action=GetServiceLastAccessedDetailsWithEntities']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetServiceLastAccessedDetailsWithEntitiesMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionGetServiceLinkedRoleDeletionStatusQueryKey(
  options: Parameters<(typeof client)['#Action=GetServiceLinkedRoleDeletionStatus']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=GetServiceLinkedRoleDeletionStatus',
    '/#Action=GetServiceLinkedRoleDeletionStatus',
    keyArgs,
  ] as const
}

export function getActionGetServiceLinkedRoleDeletionStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetServiceLinkedRoleDeletionStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetServiceLinkedRoleDeletionStatus']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetServiceLinkedRoleDeletionStatus']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetServiceLinkedRoleDeletionStatus']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetServiceLinkedRoleDeletionStatusQueryKey>
  >({
    queryKey: getActionGetServiceLinkedRoleDeletionStatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetServiceLinkedRoleDeletionStatus'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetServiceLinkedRoleDeletionStatus<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetServiceLinkedRoleDeletionStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetServiceLinkedRoleDeletionStatus']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetServiceLinkedRoleDeletionStatus']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetServiceLinkedRoleDeletionStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetServiceLinkedRoleDeletionStatus']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionGetServiceLinkedRoleDeletionStatusQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionGetServiceLinkedRoleDeletionStatus<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetServiceLinkedRoleDeletionStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetServiceLinkedRoleDeletionStatus']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetServiceLinkedRoleDeletionStatus']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetServiceLinkedRoleDeletionStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetServiceLinkedRoleDeletionStatus']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionGetServiceLinkedRoleDeletionStatusQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionGetServiceLinkedRoleDeletionStatusMutationKey() {
  return [
    '#Action=GetServiceLinkedRoleDeletionStatus',
    '/#Action=GetServiceLinkedRoleDeletionStatus',
    'POST',
  ] as const
}

export function getPostActionGetServiceLinkedRoleDeletionStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetServiceLinkedRoleDeletionStatus']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetServiceLinkedRoleDeletionStatus']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetServiceLinkedRoleDeletionStatus']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetServiceLinkedRoleDeletionStatus']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetServiceLinkedRoleDeletionStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetServiceLinkedRoleDeletionStatus'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetServiceLinkedRoleDeletionStatus<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetServiceLinkedRoleDeletionStatus']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=GetServiceLinkedRoleDeletionStatus']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=GetServiceLinkedRoleDeletionStatus']['post']>[0]
          options: Parameters<
            (typeof client)['#Action=GetServiceLinkedRoleDeletionStatus']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetServiceLinkedRoleDeletionStatusMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionGetUserQueryKey(
  options: Parameters<(typeof client)['#Action=GetUser']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetUser', '/#Action=GetUser', keyArgs] as const
}

export function getActionGetUserQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetUser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=GetUser']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['#Action=GetUser']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetUser']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetUserQueryKey>
  >({
    queryKey: getActionGetUserQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetUser'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetUser<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetUser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=GetUser']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetUser']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetUser']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionGetUserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionGetUser<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetUser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=GetUser']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetUser']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetUser']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionGetUserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionGetUserMutationKey() {
  return ['#Action=GetUser', '/#Action=GetUser', 'POST'] as const
}

export function getPostActionGetUserMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=GetUser']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetUser']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetUser']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetUser'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetUser<
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=GetUser']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetUser']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=GetUser']['post']>[0]
          options: Parameters<(typeof client)['#Action=GetUser']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetUserMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionGetUserPolicyQueryKey(
  options: Parameters<(typeof client)['#Action=GetUserPolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetUserPolicy', '/#Action=GetUserPolicy', keyArgs] as const
}

export function getActionGetUserPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetUserPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetUserPolicy']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetUserPolicy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetUserPolicy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetUserPolicyQueryKey>
  >({
    queryKey: getActionGetUserPolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetUserPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetUserPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetUserPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetUserPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetUserPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetUserPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetUserPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionGetUserPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionGetUserPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetUserPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetUserPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetUserPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetUserPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetUserPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionGetUserPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionGetUserPolicyMutationKey() {
  return ['#Action=GetUserPolicy', '/#Action=GetUserPolicy', 'POST'] as const
}

export function getPostActionGetUserPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetUserPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetUserPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetUserPolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetUserPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetUserPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetUserPolicy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetUserPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetUserPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetUserPolicy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=GetUserPolicy']['post']>[0]
          options: Parameters<(typeof client)['#Action=GetUserPolicy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetUserPolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionListAccessKeysQueryKey(
  options: Parameters<(typeof client)['#Action=ListAccessKeys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListAccessKeys', '/#Action=ListAccessKeys', keyArgs] as const
}

export function getActionListAccessKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListAccessKeys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListAccessKeys']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListAccessKeys']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListAccessKeys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListAccessKeysQueryKey>
  >({
    queryKey: getActionListAccessKeysQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListAccessKeys'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListAccessKeys<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListAccessKeys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListAccessKeys']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListAccessKeys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListAccessKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListAccessKeys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionListAccessKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionListAccessKeys<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListAccessKeys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListAccessKeys']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListAccessKeys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListAccessKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListAccessKeys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionListAccessKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionListAccessKeysMutationKey() {
  return ['#Action=ListAccessKeys', '/#Action=ListAccessKeys', 'POST'] as const
}

export function getPostActionListAccessKeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListAccessKeys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListAccessKeys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListAccessKeys']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListAccessKeys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListAccessKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListAccessKeys'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListAccessKeys<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListAccessKeys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListAccessKeys']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListAccessKeys']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListAccessKeys']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListAccessKeysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionListAccountAliasesQueryKey(
  options: Parameters<(typeof client)['#Action=ListAccountAliases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListAccountAliases', '/#Action=ListAccountAliases', keyArgs] as const
}

export function getActionListAccountAliasesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListAccountAliases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListAccountAliases']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListAccountAliases']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListAccountAliases']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListAccountAliasesQueryKey>
  >({
    queryKey: getActionListAccountAliasesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListAccountAliases'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListAccountAliases<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListAccountAliases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListAccountAliases']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListAccountAliases']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListAccountAliasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListAccountAliases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionListAccountAliasesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionListAccountAliases<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListAccountAliases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListAccountAliases']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListAccountAliases']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListAccountAliasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListAccountAliases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionListAccountAliasesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionListAccountAliasesMutationKey() {
  return ['#Action=ListAccountAliases', '/#Action=ListAccountAliases', 'POST'] as const
}

export function getPostActionListAccountAliasesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListAccountAliases']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListAccountAliases']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListAccountAliases']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListAccountAliases']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListAccountAliasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListAccountAliases'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListAccountAliases<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListAccountAliases']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListAccountAliases']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListAccountAliases']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListAccountAliases']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListAccountAliasesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionListAttachedGroupPoliciesQueryKey(
  options: Parameters<(typeof client)['#Action=ListAttachedGroupPolicies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ListAttachedGroupPolicies',
    '/#Action=ListAttachedGroupPolicies',
    keyArgs,
  ] as const
}

export function getActionListAttachedGroupPoliciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListAttachedGroupPolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListAttachedGroupPolicies']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListAttachedGroupPolicies']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListAttachedGroupPolicies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListAttachedGroupPoliciesQueryKey>
  >({
    queryKey: getActionListAttachedGroupPoliciesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListAttachedGroupPolicies'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListAttachedGroupPolicies<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListAttachedGroupPolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListAttachedGroupPolicies']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListAttachedGroupPolicies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListAttachedGroupPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListAttachedGroupPolicies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionListAttachedGroupPoliciesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionListAttachedGroupPolicies<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListAttachedGroupPolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListAttachedGroupPolicies']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListAttachedGroupPolicies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListAttachedGroupPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListAttachedGroupPolicies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionListAttachedGroupPoliciesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionListAttachedGroupPoliciesMutationKey() {
  return [
    '#Action=ListAttachedGroupPolicies',
    '/#Action=ListAttachedGroupPolicies',
    'POST',
  ] as const
}

export function getPostActionListAttachedGroupPoliciesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListAttachedGroupPolicies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListAttachedGroupPolicies']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListAttachedGroupPolicies']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListAttachedGroupPolicies']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListAttachedGroupPoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListAttachedGroupPolicies'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListAttachedGroupPolicies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListAttachedGroupPolicies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListAttachedGroupPolicies']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListAttachedGroupPolicies']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListAttachedGroupPolicies']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListAttachedGroupPoliciesMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionListAttachedRolePoliciesQueryKey(
  options: Parameters<(typeof client)['#Action=ListAttachedRolePolicies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListAttachedRolePolicies', '/#Action=ListAttachedRolePolicies', keyArgs] as const
}

export function getActionListAttachedRolePoliciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListAttachedRolePolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListAttachedRolePolicies']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListAttachedRolePolicies']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListAttachedRolePolicies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListAttachedRolePoliciesQueryKey>
  >({
    queryKey: getActionListAttachedRolePoliciesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListAttachedRolePolicies'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListAttachedRolePolicies<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListAttachedRolePolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListAttachedRolePolicies']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListAttachedRolePolicies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListAttachedRolePoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListAttachedRolePolicies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionListAttachedRolePoliciesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionListAttachedRolePolicies<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListAttachedRolePolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListAttachedRolePolicies']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListAttachedRolePolicies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListAttachedRolePoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListAttachedRolePolicies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionListAttachedRolePoliciesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionListAttachedRolePoliciesMutationKey() {
  return ['#Action=ListAttachedRolePolicies', '/#Action=ListAttachedRolePolicies', 'POST'] as const
}

export function getPostActionListAttachedRolePoliciesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListAttachedRolePolicies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListAttachedRolePolicies']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListAttachedRolePolicies']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListAttachedRolePolicies']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListAttachedRolePoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListAttachedRolePolicies'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListAttachedRolePolicies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListAttachedRolePolicies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListAttachedRolePolicies']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListAttachedRolePolicies']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListAttachedRolePolicies']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListAttachedRolePoliciesMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionListAttachedUserPoliciesQueryKey(
  options: Parameters<(typeof client)['#Action=ListAttachedUserPolicies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListAttachedUserPolicies', '/#Action=ListAttachedUserPolicies', keyArgs] as const
}

export function getActionListAttachedUserPoliciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListAttachedUserPolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListAttachedUserPolicies']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListAttachedUserPolicies']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListAttachedUserPolicies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListAttachedUserPoliciesQueryKey>
  >({
    queryKey: getActionListAttachedUserPoliciesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListAttachedUserPolicies'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListAttachedUserPolicies<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListAttachedUserPolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListAttachedUserPolicies']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListAttachedUserPolicies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListAttachedUserPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListAttachedUserPolicies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionListAttachedUserPoliciesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionListAttachedUserPolicies<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListAttachedUserPolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListAttachedUserPolicies']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListAttachedUserPolicies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListAttachedUserPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListAttachedUserPolicies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionListAttachedUserPoliciesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionListAttachedUserPoliciesMutationKey() {
  return ['#Action=ListAttachedUserPolicies', '/#Action=ListAttachedUserPolicies', 'POST'] as const
}

export function getPostActionListAttachedUserPoliciesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListAttachedUserPolicies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListAttachedUserPolicies']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListAttachedUserPolicies']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListAttachedUserPolicies']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListAttachedUserPoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListAttachedUserPolicies'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListAttachedUserPolicies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListAttachedUserPolicies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListAttachedUserPolicies']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListAttachedUserPolicies']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListAttachedUserPolicies']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListAttachedUserPoliciesMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionListEntitiesForPolicyQueryKey(
  options: Parameters<(typeof client)['#Action=ListEntitiesForPolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListEntitiesForPolicy', '/#Action=ListEntitiesForPolicy', keyArgs] as const
}

export function getActionListEntitiesForPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListEntitiesForPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListEntitiesForPolicy']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListEntitiesForPolicy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListEntitiesForPolicy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListEntitiesForPolicyQueryKey>
  >({
    queryKey: getActionListEntitiesForPolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListEntitiesForPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListEntitiesForPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListEntitiesForPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListEntitiesForPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListEntitiesForPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListEntitiesForPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListEntitiesForPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionListEntitiesForPolicyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionListEntitiesForPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListEntitiesForPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListEntitiesForPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListEntitiesForPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListEntitiesForPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListEntitiesForPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionListEntitiesForPolicyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionListEntitiesForPolicyMutationKey() {
  return ['#Action=ListEntitiesForPolicy', '/#Action=ListEntitiesForPolicy', 'POST'] as const
}

export function getPostActionListEntitiesForPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListEntitiesForPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListEntitiesForPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListEntitiesForPolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListEntitiesForPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListEntitiesForPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListEntitiesForPolicy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListEntitiesForPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListEntitiesForPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListEntitiesForPolicy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListEntitiesForPolicy']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListEntitiesForPolicy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListEntitiesForPolicyMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionListGroupPoliciesQueryKey(
  options: Parameters<(typeof client)['#Action=ListGroupPolicies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListGroupPolicies', '/#Action=ListGroupPolicies', keyArgs] as const
}

export function getActionListGroupPoliciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListGroupPolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListGroupPolicies']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListGroupPolicies']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListGroupPolicies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListGroupPoliciesQueryKey>
  >({
    queryKey: getActionListGroupPoliciesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListGroupPolicies'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListGroupPolicies<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListGroupPolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListGroupPolicies']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListGroupPolicies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListGroupPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListGroupPolicies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionListGroupPoliciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionListGroupPolicies<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListGroupPolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListGroupPolicies']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListGroupPolicies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListGroupPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListGroupPolicies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionListGroupPoliciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionListGroupPoliciesMutationKey() {
  return ['#Action=ListGroupPolicies', '/#Action=ListGroupPolicies', 'POST'] as const
}

export function getPostActionListGroupPoliciesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListGroupPolicies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListGroupPolicies']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListGroupPolicies']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListGroupPolicies']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListGroupPoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListGroupPolicies'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListGroupPolicies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListGroupPolicies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListGroupPolicies']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListGroupPolicies']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListGroupPolicies']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListGroupPoliciesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionListGroupsQueryKey(
  options: Parameters<(typeof client)['#Action=ListGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListGroups', '/#Action=ListGroups', keyArgs] as const
}

export function getActionListGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListGroups']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListGroups']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListGroups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListGroupsQueryKey>
  >({
    queryKey: getActionListGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListGroups'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListGroups']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListGroups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListGroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionListGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionListGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListGroups']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListGroups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListGroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionListGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionListGroupsMutationKey() {
  return ['#Action=ListGroups', '/#Action=ListGroups', 'POST'] as const
}

export function getPostActionListGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListGroups']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListGroups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListGroups'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListGroups']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListGroups']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListGroups']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionListGroupsForUserQueryKey(
  options: Parameters<(typeof client)['#Action=ListGroupsForUser']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListGroupsForUser', '/#Action=ListGroupsForUser', keyArgs] as const
}

export function getActionListGroupsForUserQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListGroupsForUser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListGroupsForUser']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListGroupsForUser']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListGroupsForUser']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListGroupsForUserQueryKey>
  >({
    queryKey: getActionListGroupsForUserQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListGroupsForUser'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListGroupsForUser<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListGroupsForUser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListGroupsForUser']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListGroupsForUser']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListGroupsForUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListGroupsForUser']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionListGroupsForUserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionListGroupsForUser<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListGroupsForUser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListGroupsForUser']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListGroupsForUser']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListGroupsForUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListGroupsForUser']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionListGroupsForUserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionListGroupsForUserMutationKey() {
  return ['#Action=ListGroupsForUser', '/#Action=ListGroupsForUser', 'POST'] as const
}

export function getPostActionListGroupsForUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListGroupsForUser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListGroupsForUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListGroupsForUser']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListGroupsForUser']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListGroupsForUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListGroupsForUser'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListGroupsForUser<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListGroupsForUser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListGroupsForUser']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListGroupsForUser']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListGroupsForUser']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListGroupsForUserMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionListInstanceProfileTagsQueryKey(
  options: Parameters<(typeof client)['#Action=ListInstanceProfileTags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListInstanceProfileTags', '/#Action=ListInstanceProfileTags', keyArgs] as const
}

export function getActionListInstanceProfileTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListInstanceProfileTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListInstanceProfileTags']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListInstanceProfileTags']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListInstanceProfileTags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListInstanceProfileTagsQueryKey>
  >({
    queryKey: getActionListInstanceProfileTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListInstanceProfileTags'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListInstanceProfileTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListInstanceProfileTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListInstanceProfileTags']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListInstanceProfileTags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListInstanceProfileTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListInstanceProfileTags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionListInstanceProfileTagsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionListInstanceProfileTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListInstanceProfileTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListInstanceProfileTags']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListInstanceProfileTags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListInstanceProfileTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListInstanceProfileTags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionListInstanceProfileTagsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionListInstanceProfileTagsMutationKey() {
  return ['#Action=ListInstanceProfileTags', '/#Action=ListInstanceProfileTags', 'POST'] as const
}

export function getPostActionListInstanceProfileTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListInstanceProfileTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListInstanceProfileTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListInstanceProfileTags']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListInstanceProfileTags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListInstanceProfileTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListInstanceProfileTags'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListInstanceProfileTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListInstanceProfileTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListInstanceProfileTags']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListInstanceProfileTags']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListInstanceProfileTags']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListInstanceProfileTagsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionListInstanceProfilesQueryKey(
  options: Parameters<(typeof client)['#Action=ListInstanceProfiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListInstanceProfiles', '/#Action=ListInstanceProfiles', keyArgs] as const
}

export function getActionListInstanceProfilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListInstanceProfiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListInstanceProfiles']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListInstanceProfiles']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListInstanceProfiles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListInstanceProfilesQueryKey>
  >({
    queryKey: getActionListInstanceProfilesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListInstanceProfiles'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListInstanceProfiles<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListInstanceProfiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListInstanceProfiles']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListInstanceProfiles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListInstanceProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListInstanceProfiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionListInstanceProfilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionListInstanceProfiles<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListInstanceProfiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListInstanceProfiles']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListInstanceProfiles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListInstanceProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListInstanceProfiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionListInstanceProfilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionListInstanceProfilesMutationKey() {
  return ['#Action=ListInstanceProfiles', '/#Action=ListInstanceProfiles', 'POST'] as const
}

export function getPostActionListInstanceProfilesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListInstanceProfiles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListInstanceProfiles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListInstanceProfiles']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListInstanceProfiles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListInstanceProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListInstanceProfiles'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListInstanceProfiles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListInstanceProfiles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListInstanceProfiles']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListInstanceProfiles']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListInstanceProfiles']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListInstanceProfilesMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionListInstanceProfilesForRoleQueryKey(
  options: Parameters<(typeof client)['#Action=ListInstanceProfilesForRole']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ListInstanceProfilesForRole',
    '/#Action=ListInstanceProfilesForRole',
    keyArgs,
  ] as const
}

export function getActionListInstanceProfilesForRoleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListInstanceProfilesForRole']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListInstanceProfilesForRole']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListInstanceProfilesForRole']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListInstanceProfilesForRole']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListInstanceProfilesForRoleQueryKey>
  >({
    queryKey: getActionListInstanceProfilesForRoleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListInstanceProfilesForRole'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListInstanceProfilesForRole<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListInstanceProfilesForRole']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListInstanceProfilesForRole']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListInstanceProfilesForRole']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListInstanceProfilesForRoleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListInstanceProfilesForRole']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionListInstanceProfilesForRoleQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionListInstanceProfilesForRole<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListInstanceProfilesForRole']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListInstanceProfilesForRole']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListInstanceProfilesForRole']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListInstanceProfilesForRoleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListInstanceProfilesForRole']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionListInstanceProfilesForRoleQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionListInstanceProfilesForRoleMutationKey() {
  return [
    '#Action=ListInstanceProfilesForRole',
    '/#Action=ListInstanceProfilesForRole',
    'POST',
  ] as const
}

export function getPostActionListInstanceProfilesForRoleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListInstanceProfilesForRole']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListInstanceProfilesForRole']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListInstanceProfilesForRole']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListInstanceProfilesForRole']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListInstanceProfilesForRoleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListInstanceProfilesForRole'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListInstanceProfilesForRole<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListInstanceProfilesForRole']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListInstanceProfilesForRole']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListInstanceProfilesForRole']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListInstanceProfilesForRole']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListInstanceProfilesForRoleMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionListMFADeviceTagsQueryKey(
  options: Parameters<(typeof client)['#Action=ListMFADeviceTags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListMFADeviceTags', '/#Action=ListMFADeviceTags', keyArgs] as const
}

export function getActionListMFADeviceTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListMFADeviceTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListMFADeviceTags']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListMFADeviceTags']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListMFADeviceTags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListMFADeviceTagsQueryKey>
  >({
    queryKey: getActionListMFADeviceTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListMFADeviceTags'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListMFADeviceTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListMFADeviceTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListMFADeviceTags']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListMFADeviceTags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListMFADeviceTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListMFADeviceTags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionListMFADeviceTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionListMFADeviceTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListMFADeviceTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListMFADeviceTags']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListMFADeviceTags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListMFADeviceTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListMFADeviceTags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionListMFADeviceTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionListMFADeviceTagsMutationKey() {
  return ['#Action=ListMFADeviceTags', '/#Action=ListMFADeviceTags', 'POST'] as const
}

export function getPostActionListMFADeviceTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListMFADeviceTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListMFADeviceTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListMFADeviceTags']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListMFADeviceTags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListMFADeviceTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListMFADeviceTags'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListMFADeviceTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListMFADeviceTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListMFADeviceTags']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListMFADeviceTags']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListMFADeviceTags']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListMFADeviceTagsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionListMFADevicesQueryKey(
  options: Parameters<(typeof client)['#Action=ListMFADevices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListMFADevices', '/#Action=ListMFADevices', keyArgs] as const
}

export function getActionListMFADevicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListMFADevices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListMFADevices']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListMFADevices']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListMFADevices']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListMFADevicesQueryKey>
  >({
    queryKey: getActionListMFADevicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListMFADevices'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListMFADevices<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListMFADevices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListMFADevices']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListMFADevices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListMFADevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListMFADevices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionListMFADevicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionListMFADevices<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListMFADevices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListMFADevices']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListMFADevices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListMFADevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListMFADevices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionListMFADevicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionListMFADevicesMutationKey() {
  return ['#Action=ListMFADevices', '/#Action=ListMFADevices', 'POST'] as const
}

export function getPostActionListMFADevicesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListMFADevices']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListMFADevices']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListMFADevices']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListMFADevices']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListMFADevicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListMFADevices'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListMFADevices<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListMFADevices']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListMFADevices']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListMFADevices']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListMFADevices']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListMFADevicesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionListOpenIDConnectProviderTagsQueryKey(
  options: Parameters<(typeof client)['#Action=ListOpenIDConnectProviderTags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ListOpenIDConnectProviderTags',
    '/#Action=ListOpenIDConnectProviderTags',
    keyArgs,
  ] as const
}

export function getActionListOpenIDConnectProviderTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListOpenIDConnectProviderTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListOpenIDConnectProviderTags']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListOpenIDConnectProviderTags']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListOpenIDConnectProviderTags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListOpenIDConnectProviderTagsQueryKey>
  >({
    queryKey: getActionListOpenIDConnectProviderTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListOpenIDConnectProviderTags'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListOpenIDConnectProviderTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListOpenIDConnectProviderTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListOpenIDConnectProviderTags']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListOpenIDConnectProviderTags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListOpenIDConnectProviderTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListOpenIDConnectProviderTags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionListOpenIDConnectProviderTagsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionListOpenIDConnectProviderTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListOpenIDConnectProviderTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListOpenIDConnectProviderTags']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListOpenIDConnectProviderTags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListOpenIDConnectProviderTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListOpenIDConnectProviderTags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionListOpenIDConnectProviderTagsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionListOpenIDConnectProviderTagsMutationKey() {
  return [
    '#Action=ListOpenIDConnectProviderTags',
    '/#Action=ListOpenIDConnectProviderTags',
    'POST',
  ] as const
}

export function getPostActionListOpenIDConnectProviderTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListOpenIDConnectProviderTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListOpenIDConnectProviderTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListOpenIDConnectProviderTags']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListOpenIDConnectProviderTags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListOpenIDConnectProviderTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListOpenIDConnectProviderTags'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListOpenIDConnectProviderTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListOpenIDConnectProviderTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListOpenIDConnectProviderTags']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListOpenIDConnectProviderTags']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListOpenIDConnectProviderTags']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListOpenIDConnectProviderTagsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionListOpenIDConnectProvidersQueryKey(
  options: Parameters<(typeof client)['#Action=ListOpenIDConnectProviders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ListOpenIDConnectProviders',
    '/#Action=ListOpenIDConnectProviders',
    keyArgs,
  ] as const
}

export function getActionListOpenIDConnectProvidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListOpenIDConnectProviders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListOpenIDConnectProviders']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListOpenIDConnectProviders']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListOpenIDConnectProviders']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListOpenIDConnectProvidersQueryKey>
  >({
    queryKey: getActionListOpenIDConnectProvidersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListOpenIDConnectProviders'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListOpenIDConnectProviders<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListOpenIDConnectProviders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListOpenIDConnectProviders']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListOpenIDConnectProviders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListOpenIDConnectProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListOpenIDConnectProviders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionListOpenIDConnectProvidersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionListOpenIDConnectProviders<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListOpenIDConnectProviders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListOpenIDConnectProviders']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListOpenIDConnectProviders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListOpenIDConnectProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListOpenIDConnectProviders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionListOpenIDConnectProvidersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionListOpenIDConnectProvidersMutationKey() {
  return [
    '#Action=ListOpenIDConnectProviders',
    '/#Action=ListOpenIDConnectProviders',
    'POST',
  ] as const
}

export function getPostActionListOpenIDConnectProvidersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListOpenIDConnectProviders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListOpenIDConnectProviders']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListOpenIDConnectProviders']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListOpenIDConnectProviders']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListOpenIDConnectProvidersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListOpenIDConnectProviders'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListOpenIDConnectProviders<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListOpenIDConnectProviders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListOpenIDConnectProviders']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListOpenIDConnectProviders']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListOpenIDConnectProviders']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListOpenIDConnectProvidersMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionListPoliciesQueryKey(
  options: Parameters<(typeof client)['#Action=ListPolicies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListPolicies', '/#Action=ListPolicies', keyArgs] as const
}

export function getActionListPoliciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListPolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListPolicies']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListPolicies']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListPolicies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListPoliciesQueryKey>
  >({
    queryKey: getActionListPoliciesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListPolicies'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListPolicies<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListPolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListPolicies']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListPolicies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListPolicies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionListPoliciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionListPolicies<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListPolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListPolicies']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListPolicies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListPolicies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionListPoliciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionListPoliciesMutationKey() {
  return ['#Action=ListPolicies', '/#Action=ListPolicies', 'POST'] as const
}

export function getPostActionListPoliciesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListPolicies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListPolicies']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListPolicies']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListPolicies']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListPoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListPolicies'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListPolicies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListPolicies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListPolicies']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListPolicies']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListPolicies']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListPoliciesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionListPoliciesGrantingServiceAccessQueryKey(
  options: Parameters<(typeof client)['#Action=ListPoliciesGrantingServiceAccess']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ListPoliciesGrantingServiceAccess',
    '/#Action=ListPoliciesGrantingServiceAccess',
    keyArgs,
  ] as const
}

export function getActionListPoliciesGrantingServiceAccessQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListPoliciesGrantingServiceAccess']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ListPoliciesGrantingServiceAccess']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListPoliciesGrantingServiceAccess']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListPoliciesGrantingServiceAccess']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListPoliciesGrantingServiceAccessQueryKey>
  >({
    queryKey: getActionListPoliciesGrantingServiceAccessQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListPoliciesGrantingServiceAccess'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListPoliciesGrantingServiceAccess<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListPoliciesGrantingServiceAccess']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ListPoliciesGrantingServiceAccess']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListPoliciesGrantingServiceAccess']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListPoliciesGrantingServiceAccessQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListPoliciesGrantingServiceAccess']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionListPoliciesGrantingServiceAccessQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionListPoliciesGrantingServiceAccess<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListPoliciesGrantingServiceAccess']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ListPoliciesGrantingServiceAccess']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListPoliciesGrantingServiceAccess']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListPoliciesGrantingServiceAccessQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListPoliciesGrantingServiceAccess']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionListPoliciesGrantingServiceAccessQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionListPoliciesGrantingServiceAccessMutationKey() {
  return [
    '#Action=ListPoliciesGrantingServiceAccess',
    '/#Action=ListPoliciesGrantingServiceAccess',
    'POST',
  ] as const
}

export function getPostActionListPoliciesGrantingServiceAccessMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ListPoliciesGrantingServiceAccess']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListPoliciesGrantingServiceAccess']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListPoliciesGrantingServiceAccess']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListPoliciesGrantingServiceAccess']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListPoliciesGrantingServiceAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListPoliciesGrantingServiceAccess'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListPoliciesGrantingServiceAccess<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ListPoliciesGrantingServiceAccess']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListPoliciesGrantingServiceAccess']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListPoliciesGrantingServiceAccess']['post']>[0]
          options: Parameters<
            (typeof client)['#Action=ListPoliciesGrantingServiceAccess']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListPoliciesGrantingServiceAccessMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionListPolicyTagsQueryKey(
  options: Parameters<(typeof client)['#Action=ListPolicyTags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListPolicyTags', '/#Action=ListPolicyTags', keyArgs] as const
}

export function getActionListPolicyTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListPolicyTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListPolicyTags']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListPolicyTags']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListPolicyTags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListPolicyTagsQueryKey>
  >({
    queryKey: getActionListPolicyTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListPolicyTags'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListPolicyTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListPolicyTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListPolicyTags']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListPolicyTags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListPolicyTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListPolicyTags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionListPolicyTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionListPolicyTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListPolicyTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListPolicyTags']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListPolicyTags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListPolicyTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListPolicyTags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionListPolicyTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionListPolicyTagsMutationKey() {
  return ['#Action=ListPolicyTags', '/#Action=ListPolicyTags', 'POST'] as const
}

export function getPostActionListPolicyTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListPolicyTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListPolicyTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListPolicyTags']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListPolicyTags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListPolicyTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListPolicyTags'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListPolicyTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListPolicyTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListPolicyTags']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListPolicyTags']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListPolicyTags']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListPolicyTagsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionListPolicyVersionsQueryKey(
  options: Parameters<(typeof client)['#Action=ListPolicyVersions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListPolicyVersions', '/#Action=ListPolicyVersions', keyArgs] as const
}

export function getActionListPolicyVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListPolicyVersions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListPolicyVersions']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListPolicyVersions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListPolicyVersions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListPolicyVersionsQueryKey>
  >({
    queryKey: getActionListPolicyVersionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListPolicyVersions'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListPolicyVersions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListPolicyVersions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListPolicyVersions']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListPolicyVersions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListPolicyVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListPolicyVersions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionListPolicyVersionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionListPolicyVersions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListPolicyVersions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListPolicyVersions']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListPolicyVersions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListPolicyVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListPolicyVersions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionListPolicyVersionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionListPolicyVersionsMutationKey() {
  return ['#Action=ListPolicyVersions', '/#Action=ListPolicyVersions', 'POST'] as const
}

export function getPostActionListPolicyVersionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListPolicyVersions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListPolicyVersions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListPolicyVersions']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListPolicyVersions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListPolicyVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListPolicyVersions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListPolicyVersions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListPolicyVersions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListPolicyVersions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListPolicyVersions']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListPolicyVersions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListPolicyVersionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionListRolePoliciesQueryKey(
  options: Parameters<(typeof client)['#Action=ListRolePolicies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListRolePolicies', '/#Action=ListRolePolicies', keyArgs] as const
}

export function getActionListRolePoliciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListRolePolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListRolePolicies']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListRolePolicies']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListRolePolicies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListRolePoliciesQueryKey>
  >({
    queryKey: getActionListRolePoliciesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListRolePolicies'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListRolePolicies<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListRolePolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListRolePolicies']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListRolePolicies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListRolePoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListRolePolicies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionListRolePoliciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionListRolePolicies<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListRolePolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListRolePolicies']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListRolePolicies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListRolePoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListRolePolicies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionListRolePoliciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionListRolePoliciesMutationKey() {
  return ['#Action=ListRolePolicies', '/#Action=ListRolePolicies', 'POST'] as const
}

export function getPostActionListRolePoliciesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListRolePolicies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListRolePolicies']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListRolePolicies']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListRolePolicies']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListRolePoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListRolePolicies'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListRolePolicies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListRolePolicies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListRolePolicies']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListRolePolicies']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListRolePolicies']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListRolePoliciesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionListRoleTagsQueryKey(
  options: Parameters<(typeof client)['#Action=ListRoleTags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListRoleTags', '/#Action=ListRoleTags', keyArgs] as const
}

export function getActionListRoleTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListRoleTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListRoleTags']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListRoleTags']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListRoleTags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListRoleTagsQueryKey>
  >({
    queryKey: getActionListRoleTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListRoleTags'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListRoleTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListRoleTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListRoleTags']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListRoleTags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListRoleTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListRoleTags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionListRoleTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionListRoleTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListRoleTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListRoleTags']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListRoleTags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListRoleTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListRoleTags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionListRoleTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionListRoleTagsMutationKey() {
  return ['#Action=ListRoleTags', '/#Action=ListRoleTags', 'POST'] as const
}

export function getPostActionListRoleTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListRoleTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListRoleTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListRoleTags']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListRoleTags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListRoleTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListRoleTags'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListRoleTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListRoleTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListRoleTags']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListRoleTags']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListRoleTags']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListRoleTagsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionListRolesQueryKey(
  options: Parameters<(typeof client)['#Action=ListRoles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListRoles', '/#Action=ListRoles', keyArgs] as const
}

export function getActionListRolesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListRoles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=ListRoles']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['#Action=ListRoles']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListRoles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListRolesQueryKey>
  >({
    queryKey: getActionListRolesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListRoles'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListRoles<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListRoles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=ListRoles']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListRoles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListRoles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionListRolesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionListRoles<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListRoles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=ListRoles']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListRoles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListRoles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionListRolesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionListRolesMutationKey() {
  return ['#Action=ListRoles', '/#Action=ListRoles', 'POST'] as const
}

export function getPostActionListRolesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListRoles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListRoles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListRoles']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListRoles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListRoles'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListRoles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListRoles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListRoles']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListRoles']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListRoles']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListRolesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionListSAMLProviderTagsQueryKey(
  options: Parameters<(typeof client)['#Action=ListSAMLProviderTags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListSAMLProviderTags', '/#Action=ListSAMLProviderTags', keyArgs] as const
}

export function getActionListSAMLProviderTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListSAMLProviderTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListSAMLProviderTags']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListSAMLProviderTags']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListSAMLProviderTags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListSAMLProviderTagsQueryKey>
  >({
    queryKey: getActionListSAMLProviderTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListSAMLProviderTags'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListSAMLProviderTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListSAMLProviderTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListSAMLProviderTags']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListSAMLProviderTags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListSAMLProviderTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListSAMLProviderTags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionListSAMLProviderTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionListSAMLProviderTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListSAMLProviderTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListSAMLProviderTags']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListSAMLProviderTags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListSAMLProviderTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListSAMLProviderTags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionListSAMLProviderTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionListSAMLProviderTagsMutationKey() {
  return ['#Action=ListSAMLProviderTags', '/#Action=ListSAMLProviderTags', 'POST'] as const
}

export function getPostActionListSAMLProviderTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListSAMLProviderTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListSAMLProviderTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListSAMLProviderTags']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListSAMLProviderTags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListSAMLProviderTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListSAMLProviderTags'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListSAMLProviderTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListSAMLProviderTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListSAMLProviderTags']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListSAMLProviderTags']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListSAMLProviderTags']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListSAMLProviderTagsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionListSAMLProvidersQueryKey(
  options: Parameters<(typeof client)['#Action=ListSAMLProviders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListSAMLProviders', '/#Action=ListSAMLProviders', keyArgs] as const
}

export function getActionListSAMLProvidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListSAMLProviders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListSAMLProviders']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListSAMLProviders']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListSAMLProviders']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListSAMLProvidersQueryKey>
  >({
    queryKey: getActionListSAMLProvidersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListSAMLProviders'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListSAMLProviders<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListSAMLProviders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListSAMLProviders']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListSAMLProviders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListSAMLProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListSAMLProviders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionListSAMLProvidersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionListSAMLProviders<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListSAMLProviders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListSAMLProviders']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListSAMLProviders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListSAMLProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListSAMLProviders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionListSAMLProvidersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionListSAMLProvidersMutationKey() {
  return ['#Action=ListSAMLProviders', '/#Action=ListSAMLProviders', 'POST'] as const
}

export function getPostActionListSAMLProvidersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListSAMLProviders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListSAMLProviders']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListSAMLProviders']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListSAMLProviders']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListSAMLProvidersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListSAMLProviders'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListSAMLProviders<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListSAMLProviders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListSAMLProviders']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListSAMLProviders']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListSAMLProviders']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListSAMLProvidersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionListSSHPublicKeysQueryKey(
  options: Parameters<(typeof client)['#Action=ListSSHPublicKeys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListSSHPublicKeys', '/#Action=ListSSHPublicKeys', keyArgs] as const
}

export function getActionListSSHPublicKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListSSHPublicKeys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListSSHPublicKeys']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListSSHPublicKeys']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListSSHPublicKeys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListSSHPublicKeysQueryKey>
  >({
    queryKey: getActionListSSHPublicKeysQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListSSHPublicKeys'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListSSHPublicKeys<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListSSHPublicKeys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListSSHPublicKeys']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListSSHPublicKeys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListSSHPublicKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListSSHPublicKeys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionListSSHPublicKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionListSSHPublicKeys<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListSSHPublicKeys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListSSHPublicKeys']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListSSHPublicKeys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListSSHPublicKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListSSHPublicKeys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionListSSHPublicKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionListSSHPublicKeysMutationKey() {
  return ['#Action=ListSSHPublicKeys', '/#Action=ListSSHPublicKeys', 'POST'] as const
}

export function getPostActionListSSHPublicKeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListSSHPublicKeys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListSSHPublicKeys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListSSHPublicKeys']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListSSHPublicKeys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListSSHPublicKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListSSHPublicKeys'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListSSHPublicKeys<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListSSHPublicKeys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListSSHPublicKeys']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListSSHPublicKeys']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListSSHPublicKeys']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListSSHPublicKeysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionListServerCertificateTagsQueryKey(
  options: Parameters<(typeof client)['#Action=ListServerCertificateTags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ListServerCertificateTags',
    '/#Action=ListServerCertificateTags',
    keyArgs,
  ] as const
}

export function getActionListServerCertificateTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListServerCertificateTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListServerCertificateTags']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListServerCertificateTags']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListServerCertificateTags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListServerCertificateTagsQueryKey>
  >({
    queryKey: getActionListServerCertificateTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListServerCertificateTags'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListServerCertificateTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListServerCertificateTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListServerCertificateTags']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListServerCertificateTags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListServerCertificateTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListServerCertificateTags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionListServerCertificateTagsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionListServerCertificateTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListServerCertificateTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListServerCertificateTags']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListServerCertificateTags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListServerCertificateTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListServerCertificateTags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionListServerCertificateTagsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionListServerCertificateTagsMutationKey() {
  return [
    '#Action=ListServerCertificateTags',
    '/#Action=ListServerCertificateTags',
    'POST',
  ] as const
}

export function getPostActionListServerCertificateTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListServerCertificateTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListServerCertificateTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListServerCertificateTags']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListServerCertificateTags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListServerCertificateTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListServerCertificateTags'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListServerCertificateTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListServerCertificateTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListServerCertificateTags']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListServerCertificateTags']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListServerCertificateTags']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListServerCertificateTagsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionListServerCertificatesQueryKey(
  options: Parameters<(typeof client)['#Action=ListServerCertificates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListServerCertificates', '/#Action=ListServerCertificates', keyArgs] as const
}

export function getActionListServerCertificatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListServerCertificates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListServerCertificates']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListServerCertificates']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListServerCertificates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListServerCertificatesQueryKey>
  >({
    queryKey: getActionListServerCertificatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListServerCertificates'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListServerCertificates<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListServerCertificates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListServerCertificates']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListServerCertificates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListServerCertificatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListServerCertificates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionListServerCertificatesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionListServerCertificates<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListServerCertificates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListServerCertificates']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListServerCertificates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListServerCertificatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListServerCertificates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionListServerCertificatesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionListServerCertificatesMutationKey() {
  return ['#Action=ListServerCertificates', '/#Action=ListServerCertificates', 'POST'] as const
}

export function getPostActionListServerCertificatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListServerCertificates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListServerCertificates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListServerCertificates']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListServerCertificates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListServerCertificatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListServerCertificates'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListServerCertificates<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListServerCertificates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListServerCertificates']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListServerCertificates']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListServerCertificates']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListServerCertificatesMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionListServiceSpecificCredentialsQueryKey(
  options: Parameters<(typeof client)['#Action=ListServiceSpecificCredentials']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ListServiceSpecificCredentials',
    '/#Action=ListServiceSpecificCredentials',
    keyArgs,
  ] as const
}

export function getActionListServiceSpecificCredentialsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListServiceSpecificCredentials']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListServiceSpecificCredentials']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListServiceSpecificCredentials']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListServiceSpecificCredentials']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListServiceSpecificCredentialsQueryKey>
  >({
    queryKey: getActionListServiceSpecificCredentialsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListServiceSpecificCredentials'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListServiceSpecificCredentials<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListServiceSpecificCredentials']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListServiceSpecificCredentials']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListServiceSpecificCredentials']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListServiceSpecificCredentialsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListServiceSpecificCredentials']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionListServiceSpecificCredentialsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionListServiceSpecificCredentials<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListServiceSpecificCredentials']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListServiceSpecificCredentials']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListServiceSpecificCredentials']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListServiceSpecificCredentialsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListServiceSpecificCredentials']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionListServiceSpecificCredentialsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionListServiceSpecificCredentialsMutationKey() {
  return [
    '#Action=ListServiceSpecificCredentials',
    '/#Action=ListServiceSpecificCredentials',
    'POST',
  ] as const
}

export function getPostActionListServiceSpecificCredentialsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListServiceSpecificCredentials']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListServiceSpecificCredentials']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListServiceSpecificCredentials']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListServiceSpecificCredentials']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListServiceSpecificCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListServiceSpecificCredentials'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListServiceSpecificCredentials<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListServiceSpecificCredentials']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListServiceSpecificCredentials']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListServiceSpecificCredentials']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListServiceSpecificCredentials']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListServiceSpecificCredentialsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionListSigningCertificatesQueryKey(
  options: Parameters<(typeof client)['#Action=ListSigningCertificates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListSigningCertificates', '/#Action=ListSigningCertificates', keyArgs] as const
}

export function getActionListSigningCertificatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListSigningCertificates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListSigningCertificates']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListSigningCertificates']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListSigningCertificates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListSigningCertificatesQueryKey>
  >({
    queryKey: getActionListSigningCertificatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListSigningCertificates'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListSigningCertificates<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListSigningCertificates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListSigningCertificates']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListSigningCertificates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListSigningCertificatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListSigningCertificates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionListSigningCertificatesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionListSigningCertificates<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListSigningCertificates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListSigningCertificates']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListSigningCertificates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListSigningCertificatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListSigningCertificates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionListSigningCertificatesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionListSigningCertificatesMutationKey() {
  return ['#Action=ListSigningCertificates', '/#Action=ListSigningCertificates', 'POST'] as const
}

export function getPostActionListSigningCertificatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListSigningCertificates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListSigningCertificates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListSigningCertificates']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListSigningCertificates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListSigningCertificatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListSigningCertificates'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListSigningCertificates<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListSigningCertificates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListSigningCertificates']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListSigningCertificates']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListSigningCertificates']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListSigningCertificatesMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionListUserPoliciesQueryKey(
  options: Parameters<(typeof client)['#Action=ListUserPolicies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListUserPolicies', '/#Action=ListUserPolicies', keyArgs] as const
}

export function getActionListUserPoliciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListUserPolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListUserPolicies']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListUserPolicies']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListUserPolicies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListUserPoliciesQueryKey>
  >({
    queryKey: getActionListUserPoliciesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListUserPolicies'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListUserPolicies<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListUserPolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListUserPolicies']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListUserPolicies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListUserPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListUserPolicies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionListUserPoliciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionListUserPolicies<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListUserPolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListUserPolicies']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListUserPolicies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListUserPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListUserPolicies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionListUserPoliciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionListUserPoliciesMutationKey() {
  return ['#Action=ListUserPolicies', '/#Action=ListUserPolicies', 'POST'] as const
}

export function getPostActionListUserPoliciesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListUserPolicies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListUserPolicies']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListUserPolicies']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListUserPolicies']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListUserPoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListUserPolicies'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListUserPolicies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListUserPolicies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListUserPolicies']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListUserPolicies']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListUserPolicies']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListUserPoliciesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionListUserTagsQueryKey(
  options: Parameters<(typeof client)['#Action=ListUserTags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListUserTags', '/#Action=ListUserTags', keyArgs] as const
}

export function getActionListUserTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListUserTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListUserTags']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListUserTags']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListUserTags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListUserTagsQueryKey>
  >({
    queryKey: getActionListUserTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListUserTags'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListUserTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListUserTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListUserTags']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListUserTags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListUserTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListUserTags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionListUserTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionListUserTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListUserTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListUserTags']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListUserTags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListUserTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListUserTags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionListUserTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionListUserTagsMutationKey() {
  return ['#Action=ListUserTags', '/#Action=ListUserTags', 'POST'] as const
}

export function getPostActionListUserTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListUserTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListUserTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListUserTags']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListUserTags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListUserTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListUserTags'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListUserTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListUserTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListUserTags']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListUserTags']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListUserTags']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListUserTagsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionListUsersQueryKey(
  options: Parameters<(typeof client)['#Action=ListUsers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListUsers', '/#Action=ListUsers', keyArgs] as const
}

export function getActionListUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListUsers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=ListUsers']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['#Action=ListUsers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListUsers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListUsersQueryKey>
  >({
    queryKey: getActionListUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListUsers'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListUsers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListUsers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=ListUsers']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListUsers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListUsers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionListUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionListUsers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListUsers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=ListUsers']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListUsers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListUsers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionListUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionListUsersMutationKey() {
  return ['#Action=ListUsers', '/#Action=ListUsers', 'POST'] as const
}

export function getPostActionListUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListUsers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListUsers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListUsers']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListUsers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListUsers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListUsers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListUsers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListUsers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListUsers']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListUsers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionListVirtualMFADevicesQueryKey(
  options: Parameters<(typeof client)['#Action=ListVirtualMFADevices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListVirtualMFADevices', '/#Action=ListVirtualMFADevices', keyArgs] as const
}

export function getActionListVirtualMFADevicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListVirtualMFADevices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListVirtualMFADevices']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListVirtualMFADevices']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListVirtualMFADevices']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListVirtualMFADevicesQueryKey>
  >({
    queryKey: getActionListVirtualMFADevicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListVirtualMFADevices'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListVirtualMFADevices<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListVirtualMFADevices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListVirtualMFADevices']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListVirtualMFADevices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListVirtualMFADevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListVirtualMFADevices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionListVirtualMFADevicesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionListVirtualMFADevices<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListVirtualMFADevices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListVirtualMFADevices']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListVirtualMFADevices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListVirtualMFADevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListVirtualMFADevices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionListVirtualMFADevicesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionListVirtualMFADevicesMutationKey() {
  return ['#Action=ListVirtualMFADevices', '/#Action=ListVirtualMFADevices', 'POST'] as const
}

export function getPostActionListVirtualMFADevicesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListVirtualMFADevices']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListVirtualMFADevices']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListVirtualMFADevices']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListVirtualMFADevices']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListVirtualMFADevicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListVirtualMFADevices'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListVirtualMFADevices<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListVirtualMFADevices']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListVirtualMFADevices']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListVirtualMFADevices']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListVirtualMFADevices']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListVirtualMFADevicesMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionPutGroupPolicyQueryKey(
  options: Parameters<(typeof client)['#Action=PutGroupPolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=PutGroupPolicy', '/#Action=PutGroupPolicy', keyArgs] as const
}

export function getActionPutGroupPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutGroupPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutGroupPolicy']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=PutGroupPolicy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutGroupPolicy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionPutGroupPolicyQueryKey>
  >({
    queryKey: getActionPutGroupPolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=PutGroupPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionPutGroupPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutGroupPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutGroupPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=PutGroupPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionPutGroupPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PutGroupPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionPutGroupPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionPutGroupPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutGroupPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutGroupPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=PutGroupPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionPutGroupPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PutGroupPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionPutGroupPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionPutGroupPolicyMutationKey() {
  return ['#Action=PutGroupPolicy', '/#Action=PutGroupPolicy', 'POST'] as const
}

export function getPostActionPutGroupPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutGroupPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutGroupPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=PutGroupPolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=PutGroupPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionPutGroupPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=PutGroupPolicy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionPutGroupPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutGroupPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=PutGroupPolicy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=PutGroupPolicy']['post']>[0]
          options: Parameters<(typeof client)['#Action=PutGroupPolicy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionPutGroupPolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionPutRolePermissionsBoundaryQueryKey(
  options: Parameters<(typeof client)['#Action=PutRolePermissionsBoundary']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=PutRolePermissionsBoundary',
    '/#Action=PutRolePermissionsBoundary',
    keyArgs,
  ] as const
}

export function getActionPutRolePermissionsBoundaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutRolePermissionsBoundary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutRolePermissionsBoundary']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=PutRolePermissionsBoundary']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutRolePermissionsBoundary']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionPutRolePermissionsBoundaryQueryKey>
  >({
    queryKey: getActionPutRolePermissionsBoundaryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=PutRolePermissionsBoundary'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionPutRolePermissionsBoundary<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutRolePermissionsBoundary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutRolePermissionsBoundary']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=PutRolePermissionsBoundary']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionPutRolePermissionsBoundaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PutRolePermissionsBoundary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionPutRolePermissionsBoundaryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionPutRolePermissionsBoundary<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutRolePermissionsBoundary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutRolePermissionsBoundary']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=PutRolePermissionsBoundary']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionPutRolePermissionsBoundaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PutRolePermissionsBoundary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionPutRolePermissionsBoundaryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionPutRolePermissionsBoundaryMutationKey() {
  return [
    '#Action=PutRolePermissionsBoundary',
    '/#Action=PutRolePermissionsBoundary',
    'POST',
  ] as const
}

export function getPostActionPutRolePermissionsBoundaryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutRolePermissionsBoundary']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutRolePermissionsBoundary']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=PutRolePermissionsBoundary']['post']>[0]
      options: Parameters<(typeof client)['#Action=PutRolePermissionsBoundary']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionPutRolePermissionsBoundaryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=PutRolePermissionsBoundary'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionPutRolePermissionsBoundary<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutRolePermissionsBoundary']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=PutRolePermissionsBoundary']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=PutRolePermissionsBoundary']['post']>[0]
          options: Parameters<(typeof client)['#Action=PutRolePermissionsBoundary']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionPutRolePermissionsBoundaryMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionPutRolePolicyQueryKey(
  options: Parameters<(typeof client)['#Action=PutRolePolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=PutRolePolicy', '/#Action=PutRolePolicy', keyArgs] as const
}

export function getActionPutRolePolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutRolePolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutRolePolicy']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=PutRolePolicy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutRolePolicy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionPutRolePolicyQueryKey>
  >({
    queryKey: getActionPutRolePolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=PutRolePolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionPutRolePolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutRolePolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutRolePolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=PutRolePolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionPutRolePolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PutRolePolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionPutRolePolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionPutRolePolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutRolePolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutRolePolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=PutRolePolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionPutRolePolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PutRolePolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionPutRolePolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionPutRolePolicyMutationKey() {
  return ['#Action=PutRolePolicy', '/#Action=PutRolePolicy', 'POST'] as const
}

export function getPostActionPutRolePolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutRolePolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutRolePolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=PutRolePolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=PutRolePolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionPutRolePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=PutRolePolicy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionPutRolePolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutRolePolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=PutRolePolicy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=PutRolePolicy']['post']>[0]
          options: Parameters<(typeof client)['#Action=PutRolePolicy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionPutRolePolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionPutUserPermissionsBoundaryQueryKey(
  options: Parameters<(typeof client)['#Action=PutUserPermissionsBoundary']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=PutUserPermissionsBoundary',
    '/#Action=PutUserPermissionsBoundary',
    keyArgs,
  ] as const
}

export function getActionPutUserPermissionsBoundaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutUserPermissionsBoundary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutUserPermissionsBoundary']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=PutUserPermissionsBoundary']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutUserPermissionsBoundary']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionPutUserPermissionsBoundaryQueryKey>
  >({
    queryKey: getActionPutUserPermissionsBoundaryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=PutUserPermissionsBoundary'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionPutUserPermissionsBoundary<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutUserPermissionsBoundary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutUserPermissionsBoundary']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=PutUserPermissionsBoundary']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionPutUserPermissionsBoundaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PutUserPermissionsBoundary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionPutUserPermissionsBoundaryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionPutUserPermissionsBoundary<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutUserPermissionsBoundary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutUserPermissionsBoundary']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=PutUserPermissionsBoundary']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionPutUserPermissionsBoundaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PutUserPermissionsBoundary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionPutUserPermissionsBoundaryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionPutUserPermissionsBoundaryMutationKey() {
  return [
    '#Action=PutUserPermissionsBoundary',
    '/#Action=PutUserPermissionsBoundary',
    'POST',
  ] as const
}

export function getPostActionPutUserPermissionsBoundaryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutUserPermissionsBoundary']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutUserPermissionsBoundary']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=PutUserPermissionsBoundary']['post']>[0]
      options: Parameters<(typeof client)['#Action=PutUserPermissionsBoundary']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionPutUserPermissionsBoundaryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=PutUserPermissionsBoundary'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionPutUserPermissionsBoundary<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutUserPermissionsBoundary']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=PutUserPermissionsBoundary']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=PutUserPermissionsBoundary']['post']>[0]
          options: Parameters<(typeof client)['#Action=PutUserPermissionsBoundary']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionPutUserPermissionsBoundaryMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionPutUserPolicyQueryKey(
  options: Parameters<(typeof client)['#Action=PutUserPolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=PutUserPolicy', '/#Action=PutUserPolicy', keyArgs] as const
}

export function getActionPutUserPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutUserPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutUserPolicy']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=PutUserPolicy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutUserPolicy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionPutUserPolicyQueryKey>
  >({
    queryKey: getActionPutUserPolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=PutUserPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionPutUserPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutUserPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutUserPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=PutUserPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionPutUserPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PutUserPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionPutUserPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionPutUserPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutUserPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutUserPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=PutUserPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionPutUserPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PutUserPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionPutUserPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionPutUserPolicyMutationKey() {
  return ['#Action=PutUserPolicy', '/#Action=PutUserPolicy', 'POST'] as const
}

export function getPostActionPutUserPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutUserPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutUserPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=PutUserPolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=PutUserPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionPutUserPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=PutUserPolicy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionPutUserPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutUserPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=PutUserPolicy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=PutUserPolicy']['post']>[0]
          options: Parameters<(typeof client)['#Action=PutUserPolicy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionPutUserPolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionRemoveClientIDFromOpenIDConnectProviderQueryKey(
  options: Parameters<(typeof client)['#Action=RemoveClientIDFromOpenIDConnectProvider']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=RemoveClientIDFromOpenIDConnectProvider',
    '/#Action=RemoveClientIDFromOpenIDConnectProvider',
    keyArgs,
  ] as const
}

export function getActionRemoveClientIDFromOpenIDConnectProviderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RemoveClientIDFromOpenIDConnectProvider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=RemoveClientIDFromOpenIDConnectProvider']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<(typeof client)['#Action=RemoveClientIDFromOpenIDConnectProvider']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=RemoveClientIDFromOpenIDConnectProvider']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionRemoveClientIDFromOpenIDConnectProviderQueryKey>
  >({
    queryKey: getActionRemoveClientIDFromOpenIDConnectProviderQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=RemoveClientIDFromOpenIDConnectProvider'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionRemoveClientIDFromOpenIDConnectProvider<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RemoveClientIDFromOpenIDConnectProvider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=RemoveClientIDFromOpenIDConnectProvider']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=RemoveClientIDFromOpenIDConnectProvider']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRemoveClientIDFromOpenIDConnectProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['#Action=RemoveClientIDFromOpenIDConnectProvider']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionRemoveClientIDFromOpenIDConnectProviderQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionRemoveClientIDFromOpenIDConnectProvider<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RemoveClientIDFromOpenIDConnectProvider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=RemoveClientIDFromOpenIDConnectProvider']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=RemoveClientIDFromOpenIDConnectProvider']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRemoveClientIDFromOpenIDConnectProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['#Action=RemoveClientIDFromOpenIDConnectProvider']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionRemoveClientIDFromOpenIDConnectProviderQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionRemoveClientIDFromOpenIDConnectProviderMutationKey() {
  return [
    '#Action=RemoveClientIDFromOpenIDConnectProvider',
    '/#Action=RemoveClientIDFromOpenIDConnectProvider',
    'POST',
  ] as const
}

export function getPostActionRemoveClientIDFromOpenIDConnectProviderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=RemoveClientIDFromOpenIDConnectProvider']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=RemoveClientIDFromOpenIDConnectProvider']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#Action=RemoveClientIDFromOpenIDConnectProvider']['post']
      >[0]
      options: Parameters<
        (typeof client)['#Action=RemoveClientIDFromOpenIDConnectProvider']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRemoveClientIDFromOpenIDConnectProviderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=RemoveClientIDFromOpenIDConnectProvider'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionRemoveClientIDFromOpenIDConnectProvider<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=RemoveClientIDFromOpenIDConnectProvider']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=RemoveClientIDFromOpenIDConnectProvider']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#Action=RemoveClientIDFromOpenIDConnectProvider']['post']
          >[0]
          options: Parameters<
            (typeof client)['#Action=RemoveClientIDFromOpenIDConnectProvider']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionRemoveClientIDFromOpenIDConnectProviderMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionRemoveRoleFromInstanceProfileQueryKey(
  options: Parameters<(typeof client)['#Action=RemoveRoleFromInstanceProfile']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=RemoveRoleFromInstanceProfile',
    '/#Action=RemoveRoleFromInstanceProfile',
    keyArgs,
  ] as const
}

export function getActionRemoveRoleFromInstanceProfileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RemoveRoleFromInstanceProfile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemoveRoleFromInstanceProfile']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=RemoveRoleFromInstanceProfile']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RemoveRoleFromInstanceProfile']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionRemoveRoleFromInstanceProfileQueryKey>
  >({
    queryKey: getActionRemoveRoleFromInstanceProfileQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=RemoveRoleFromInstanceProfile'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionRemoveRoleFromInstanceProfile<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RemoveRoleFromInstanceProfile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemoveRoleFromInstanceProfile']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RemoveRoleFromInstanceProfile']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRemoveRoleFromInstanceProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RemoveRoleFromInstanceProfile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionRemoveRoleFromInstanceProfileQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionRemoveRoleFromInstanceProfile<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RemoveRoleFromInstanceProfile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemoveRoleFromInstanceProfile']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RemoveRoleFromInstanceProfile']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRemoveRoleFromInstanceProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RemoveRoleFromInstanceProfile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionRemoveRoleFromInstanceProfileQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionRemoveRoleFromInstanceProfileMutationKey() {
  return [
    '#Action=RemoveRoleFromInstanceProfile',
    '/#Action=RemoveRoleFromInstanceProfile',
    'POST',
  ] as const
}

export function getPostActionRemoveRoleFromInstanceProfileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemoveRoleFromInstanceProfile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RemoveRoleFromInstanceProfile']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=RemoveRoleFromInstanceProfile']['post']>[0]
      options: Parameters<(typeof client)['#Action=RemoveRoleFromInstanceProfile']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRemoveRoleFromInstanceProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=RemoveRoleFromInstanceProfile'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionRemoveRoleFromInstanceProfile<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemoveRoleFromInstanceProfile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RemoveRoleFromInstanceProfile']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=RemoveRoleFromInstanceProfile']['post']>[0]
          options: Parameters<(typeof client)['#Action=RemoveRoleFromInstanceProfile']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionRemoveRoleFromInstanceProfileMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionRemoveUserFromGroupQueryKey(
  options: Parameters<(typeof client)['#Action=RemoveUserFromGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=RemoveUserFromGroup', '/#Action=RemoveUserFromGroup', keyArgs] as const
}

export function getActionRemoveUserFromGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RemoveUserFromGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemoveUserFromGroup']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=RemoveUserFromGroup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RemoveUserFromGroup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionRemoveUserFromGroupQueryKey>
  >({
    queryKey: getActionRemoveUserFromGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=RemoveUserFromGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionRemoveUserFromGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RemoveUserFromGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemoveUserFromGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RemoveUserFromGroup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRemoveUserFromGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RemoveUserFromGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionRemoveUserFromGroupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionRemoveUserFromGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RemoveUserFromGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemoveUserFromGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RemoveUserFromGroup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRemoveUserFromGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RemoveUserFromGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionRemoveUserFromGroupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionRemoveUserFromGroupMutationKey() {
  return ['#Action=RemoveUserFromGroup', '/#Action=RemoveUserFromGroup', 'POST'] as const
}

export function getPostActionRemoveUserFromGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemoveUserFromGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RemoveUserFromGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=RemoveUserFromGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=RemoveUserFromGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRemoveUserFromGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=RemoveUserFromGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionRemoveUserFromGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemoveUserFromGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RemoveUserFromGroup']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=RemoveUserFromGroup']['post']>[0]
          options: Parameters<(typeof client)['#Action=RemoveUserFromGroup']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionRemoveUserFromGroupMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionResetServiceSpecificCredentialQueryKey(
  options: Parameters<(typeof client)['#Action=ResetServiceSpecificCredential']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ResetServiceSpecificCredential',
    '/#Action=ResetServiceSpecificCredential',
    keyArgs,
  ] as const
}

export function getActionResetServiceSpecificCredentialQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ResetServiceSpecificCredential']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResetServiceSpecificCredential']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ResetServiceSpecificCredential']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ResetServiceSpecificCredential']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionResetServiceSpecificCredentialQueryKey>
  >({
    queryKey: getActionResetServiceSpecificCredentialQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ResetServiceSpecificCredential'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionResetServiceSpecificCredential<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ResetServiceSpecificCredential']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResetServiceSpecificCredential']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ResetServiceSpecificCredential']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionResetServiceSpecificCredentialQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ResetServiceSpecificCredential']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionResetServiceSpecificCredentialQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionResetServiceSpecificCredential<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ResetServiceSpecificCredential']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResetServiceSpecificCredential']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ResetServiceSpecificCredential']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionResetServiceSpecificCredentialQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ResetServiceSpecificCredential']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionResetServiceSpecificCredentialQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionResetServiceSpecificCredentialMutationKey() {
  return [
    '#Action=ResetServiceSpecificCredential',
    '/#Action=ResetServiceSpecificCredential',
    'POST',
  ] as const
}

export function getPostActionResetServiceSpecificCredentialMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResetServiceSpecificCredential']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ResetServiceSpecificCredential']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ResetServiceSpecificCredential']['post']>[0]
      options: Parameters<(typeof client)['#Action=ResetServiceSpecificCredential']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionResetServiceSpecificCredentialMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ResetServiceSpecificCredential'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionResetServiceSpecificCredential<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResetServiceSpecificCredential']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ResetServiceSpecificCredential']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ResetServiceSpecificCredential']['post']>[0]
          options: Parameters<(typeof client)['#Action=ResetServiceSpecificCredential']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionResetServiceSpecificCredentialMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionResyncMFADeviceQueryKey(
  options: Parameters<(typeof client)['#Action=ResyncMFADevice']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ResyncMFADevice', '/#Action=ResyncMFADevice', keyArgs] as const
}

export function getActionResyncMFADeviceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ResyncMFADevice']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResyncMFADevice']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ResyncMFADevice']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ResyncMFADevice']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionResyncMFADeviceQueryKey>
  >({
    queryKey: getActionResyncMFADeviceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ResyncMFADevice'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionResyncMFADevice<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ResyncMFADevice']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResyncMFADevice']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ResyncMFADevice']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionResyncMFADeviceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ResyncMFADevice']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionResyncMFADeviceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionResyncMFADevice<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ResyncMFADevice']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResyncMFADevice']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ResyncMFADevice']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionResyncMFADeviceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ResyncMFADevice']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionResyncMFADeviceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionResyncMFADeviceMutationKey() {
  return ['#Action=ResyncMFADevice', '/#Action=ResyncMFADevice', 'POST'] as const
}

export function getPostActionResyncMFADeviceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResyncMFADevice']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ResyncMFADevice']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ResyncMFADevice']['post']>[0]
      options: Parameters<(typeof client)['#Action=ResyncMFADevice']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionResyncMFADeviceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ResyncMFADevice'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionResyncMFADevice<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResyncMFADevice']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ResyncMFADevice']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ResyncMFADevice']['post']>[0]
          options: Parameters<(typeof client)['#Action=ResyncMFADevice']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionResyncMFADeviceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionSetDefaultPolicyVersionQueryKey(
  options: Parameters<(typeof client)['#Action=SetDefaultPolicyVersion']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=SetDefaultPolicyVersion', '/#Action=SetDefaultPolicyVersion', keyArgs] as const
}

export function getActionSetDefaultPolicyVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetDefaultPolicyVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetDefaultPolicyVersion']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=SetDefaultPolicyVersion']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetDefaultPolicyVersion']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionSetDefaultPolicyVersionQueryKey>
  >({
    queryKey: getActionSetDefaultPolicyVersionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=SetDefaultPolicyVersion'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionSetDefaultPolicyVersion<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetDefaultPolicyVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetDefaultPolicyVersion']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetDefaultPolicyVersion']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSetDefaultPolicyVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetDefaultPolicyVersion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionSetDefaultPolicyVersionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionSetDefaultPolicyVersion<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetDefaultPolicyVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetDefaultPolicyVersion']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetDefaultPolicyVersion']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSetDefaultPolicyVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetDefaultPolicyVersion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionSetDefaultPolicyVersionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionSetDefaultPolicyVersionMutationKey() {
  return ['#Action=SetDefaultPolicyVersion', '/#Action=SetDefaultPolicyVersion', 'POST'] as const
}

export function getPostActionSetDefaultPolicyVersionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetDefaultPolicyVersion']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetDefaultPolicyVersion']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=SetDefaultPolicyVersion']['post']>[0]
      options: Parameters<(typeof client)['#Action=SetDefaultPolicyVersion']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSetDefaultPolicyVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=SetDefaultPolicyVersion'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionSetDefaultPolicyVersion<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetDefaultPolicyVersion']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetDefaultPolicyVersion']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=SetDefaultPolicyVersion']['post']>[0]
          options: Parameters<(typeof client)['#Action=SetDefaultPolicyVersion']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionSetDefaultPolicyVersionMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionSetSecurityTokenServicePreferencesQueryKey(
  options: Parameters<(typeof client)['#Action=SetSecurityTokenServicePreferences']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=SetSecurityTokenServicePreferences',
    '/#Action=SetSecurityTokenServicePreferences',
    keyArgs,
  ] as const
}

export function getActionSetSecurityTokenServicePreferencesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetSecurityTokenServicePreferences']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetSecurityTokenServicePreferences']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=SetSecurityTokenServicePreferences']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetSecurityTokenServicePreferences']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionSetSecurityTokenServicePreferencesQueryKey>
  >({
    queryKey: getActionSetSecurityTokenServicePreferencesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=SetSecurityTokenServicePreferences'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionSetSecurityTokenServicePreferences<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetSecurityTokenServicePreferences']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetSecurityTokenServicePreferences']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetSecurityTokenServicePreferences']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSetSecurityTokenServicePreferencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetSecurityTokenServicePreferences']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionSetSecurityTokenServicePreferencesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionSetSecurityTokenServicePreferences<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetSecurityTokenServicePreferences']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetSecurityTokenServicePreferences']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetSecurityTokenServicePreferences']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSetSecurityTokenServicePreferencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetSecurityTokenServicePreferences']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionSetSecurityTokenServicePreferencesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionSetSecurityTokenServicePreferencesMutationKey() {
  return [
    '#Action=SetSecurityTokenServicePreferences',
    '/#Action=SetSecurityTokenServicePreferences',
    'POST',
  ] as const
}

export function getPostActionSetSecurityTokenServicePreferencesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetSecurityTokenServicePreferences']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetSecurityTokenServicePreferences']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=SetSecurityTokenServicePreferences']['post']>[0]
      options: Parameters<(typeof client)['#Action=SetSecurityTokenServicePreferences']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSetSecurityTokenServicePreferencesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=SetSecurityTokenServicePreferences'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionSetSecurityTokenServicePreferences<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetSecurityTokenServicePreferences']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=SetSecurityTokenServicePreferences']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=SetSecurityTokenServicePreferences']['post']>[0]
          options: Parameters<
            (typeof client)['#Action=SetSecurityTokenServicePreferences']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionSetSecurityTokenServicePreferencesMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionSimulateCustomPolicyQueryKey(
  options: Parameters<(typeof client)['#Action=SimulateCustomPolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=SimulateCustomPolicy', '/#Action=SimulateCustomPolicy', keyArgs] as const
}

export function getActionSimulateCustomPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SimulateCustomPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SimulateCustomPolicy']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=SimulateCustomPolicy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SimulateCustomPolicy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionSimulateCustomPolicyQueryKey>
  >({
    queryKey: getActionSimulateCustomPolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=SimulateCustomPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionSimulateCustomPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SimulateCustomPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SimulateCustomPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SimulateCustomPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSimulateCustomPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SimulateCustomPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionSimulateCustomPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionSimulateCustomPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SimulateCustomPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SimulateCustomPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SimulateCustomPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSimulateCustomPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SimulateCustomPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionSimulateCustomPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionSimulateCustomPolicyMutationKey() {
  return ['#Action=SimulateCustomPolicy', '/#Action=SimulateCustomPolicy', 'POST'] as const
}

export function getPostActionSimulateCustomPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SimulateCustomPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SimulateCustomPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=SimulateCustomPolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=SimulateCustomPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSimulateCustomPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=SimulateCustomPolicy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionSimulateCustomPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SimulateCustomPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SimulateCustomPolicy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=SimulateCustomPolicy']['post']>[0]
          options: Parameters<(typeof client)['#Action=SimulateCustomPolicy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionSimulateCustomPolicyMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionSimulatePrincipalPolicyQueryKey(
  options: Parameters<(typeof client)['#Action=SimulatePrincipalPolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=SimulatePrincipalPolicy', '/#Action=SimulatePrincipalPolicy', keyArgs] as const
}

export function getActionSimulatePrincipalPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SimulatePrincipalPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SimulatePrincipalPolicy']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=SimulatePrincipalPolicy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SimulatePrincipalPolicy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionSimulatePrincipalPolicyQueryKey>
  >({
    queryKey: getActionSimulatePrincipalPolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=SimulatePrincipalPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionSimulatePrincipalPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SimulatePrincipalPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SimulatePrincipalPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SimulatePrincipalPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSimulatePrincipalPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SimulatePrincipalPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionSimulatePrincipalPolicyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionSimulatePrincipalPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SimulatePrincipalPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SimulatePrincipalPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SimulatePrincipalPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSimulatePrincipalPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SimulatePrincipalPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionSimulatePrincipalPolicyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionSimulatePrincipalPolicyMutationKey() {
  return ['#Action=SimulatePrincipalPolicy', '/#Action=SimulatePrincipalPolicy', 'POST'] as const
}

export function getPostActionSimulatePrincipalPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SimulatePrincipalPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SimulatePrincipalPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=SimulatePrincipalPolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=SimulatePrincipalPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSimulatePrincipalPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=SimulatePrincipalPolicy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionSimulatePrincipalPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SimulatePrincipalPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SimulatePrincipalPolicy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=SimulatePrincipalPolicy']['post']>[0]
          options: Parameters<(typeof client)['#Action=SimulatePrincipalPolicy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionSimulatePrincipalPolicyMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionTagInstanceProfileQueryKey(
  options: Parameters<(typeof client)['#Action=TagInstanceProfile']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=TagInstanceProfile', '/#Action=TagInstanceProfile', keyArgs] as const
}

export function getActionTagInstanceProfileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=TagInstanceProfile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TagInstanceProfile']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=TagInstanceProfile']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=TagInstanceProfile']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionTagInstanceProfileQueryKey>
  >({
    queryKey: getActionTagInstanceProfileQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=TagInstanceProfile'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionTagInstanceProfile<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=TagInstanceProfile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TagInstanceProfile']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=TagInstanceProfile']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionTagInstanceProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=TagInstanceProfile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionTagInstanceProfileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionTagInstanceProfile<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=TagInstanceProfile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TagInstanceProfile']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=TagInstanceProfile']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionTagInstanceProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=TagInstanceProfile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionTagInstanceProfileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionTagInstanceProfileMutationKey() {
  return ['#Action=TagInstanceProfile', '/#Action=TagInstanceProfile', 'POST'] as const
}

export function getPostActionTagInstanceProfileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TagInstanceProfile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=TagInstanceProfile']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=TagInstanceProfile']['post']>[0]
      options: Parameters<(typeof client)['#Action=TagInstanceProfile']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionTagInstanceProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=TagInstanceProfile'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionTagInstanceProfile<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TagInstanceProfile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=TagInstanceProfile']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=TagInstanceProfile']['post']>[0]
          options: Parameters<(typeof client)['#Action=TagInstanceProfile']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionTagInstanceProfileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionTagMFADeviceQueryKey(
  options: Parameters<(typeof client)['#Action=TagMFADevice']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=TagMFADevice', '/#Action=TagMFADevice', keyArgs] as const
}

export function getActionTagMFADeviceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=TagMFADevice']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TagMFADevice']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=TagMFADevice']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=TagMFADevice']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionTagMFADeviceQueryKey>
  >({
    queryKey: getActionTagMFADeviceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=TagMFADevice'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionTagMFADevice<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=TagMFADevice']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TagMFADevice']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=TagMFADevice']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionTagMFADeviceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=TagMFADevice']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionTagMFADeviceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionTagMFADevice<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=TagMFADevice']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TagMFADevice']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=TagMFADevice']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionTagMFADeviceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=TagMFADevice']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionTagMFADeviceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionTagMFADeviceMutationKey() {
  return ['#Action=TagMFADevice', '/#Action=TagMFADevice', 'POST'] as const
}

export function getPostActionTagMFADeviceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TagMFADevice']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=TagMFADevice']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=TagMFADevice']['post']>[0]
      options: Parameters<(typeof client)['#Action=TagMFADevice']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionTagMFADeviceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=TagMFADevice'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionTagMFADevice<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TagMFADevice']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=TagMFADevice']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=TagMFADevice']['post']>[0]
          options: Parameters<(typeof client)['#Action=TagMFADevice']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionTagMFADeviceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionTagOpenIDConnectProviderQueryKey(
  options: Parameters<(typeof client)['#Action=TagOpenIDConnectProvider']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=TagOpenIDConnectProvider', '/#Action=TagOpenIDConnectProvider', keyArgs] as const
}

export function getActionTagOpenIDConnectProviderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=TagOpenIDConnectProvider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TagOpenIDConnectProvider']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=TagOpenIDConnectProvider']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=TagOpenIDConnectProvider']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionTagOpenIDConnectProviderQueryKey>
  >({
    queryKey: getActionTagOpenIDConnectProviderQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=TagOpenIDConnectProvider'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionTagOpenIDConnectProvider<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=TagOpenIDConnectProvider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TagOpenIDConnectProvider']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=TagOpenIDConnectProvider']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionTagOpenIDConnectProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=TagOpenIDConnectProvider']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionTagOpenIDConnectProviderQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionTagOpenIDConnectProvider<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=TagOpenIDConnectProvider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TagOpenIDConnectProvider']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=TagOpenIDConnectProvider']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionTagOpenIDConnectProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=TagOpenIDConnectProvider']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionTagOpenIDConnectProviderQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionTagOpenIDConnectProviderMutationKey() {
  return ['#Action=TagOpenIDConnectProvider', '/#Action=TagOpenIDConnectProvider', 'POST'] as const
}

export function getPostActionTagOpenIDConnectProviderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TagOpenIDConnectProvider']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=TagOpenIDConnectProvider']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=TagOpenIDConnectProvider']['post']>[0]
      options: Parameters<(typeof client)['#Action=TagOpenIDConnectProvider']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionTagOpenIDConnectProviderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=TagOpenIDConnectProvider'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionTagOpenIDConnectProvider<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TagOpenIDConnectProvider']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=TagOpenIDConnectProvider']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=TagOpenIDConnectProvider']['post']>[0]
          options: Parameters<(typeof client)['#Action=TagOpenIDConnectProvider']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionTagOpenIDConnectProviderMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionTagPolicyQueryKey(
  options: Parameters<(typeof client)['#Action=TagPolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=TagPolicy', '/#Action=TagPolicy', keyArgs] as const
}

export function getActionTagPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=TagPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=TagPolicy']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['#Action=TagPolicy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=TagPolicy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionTagPolicyQueryKey>
  >({
    queryKey: getActionTagPolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=TagPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionTagPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=TagPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=TagPolicy']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=TagPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionTagPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=TagPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionTagPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionTagPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=TagPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=TagPolicy']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=TagPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionTagPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=TagPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionTagPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionTagPolicyMutationKey() {
  return ['#Action=TagPolicy', '/#Action=TagPolicy', 'POST'] as const
}

export function getPostActionTagPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TagPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=TagPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=TagPolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=TagPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionTagPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=TagPolicy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionTagPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TagPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=TagPolicy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=TagPolicy']['post']>[0]
          options: Parameters<(typeof client)['#Action=TagPolicy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionTagPolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionTagRoleQueryKey(
  options: Parameters<(typeof client)['#Action=TagRole']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=TagRole', '/#Action=TagRole', keyArgs] as const
}

export function getActionTagRoleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=TagRole']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=TagRole']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['#Action=TagRole']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=TagRole']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionTagRoleQueryKey>
  >({
    queryKey: getActionTagRoleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=TagRole'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionTagRole<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=TagRole']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=TagRole']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=TagRole']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionTagRoleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=TagRole']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionTagRoleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionTagRole<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=TagRole']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=TagRole']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=TagRole']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionTagRoleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=TagRole']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionTagRoleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionTagRoleMutationKey() {
  return ['#Action=TagRole', '/#Action=TagRole', 'POST'] as const
}

export function getPostActionTagRoleMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=TagRole']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=TagRole']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=TagRole']['post']>[0]
      options: Parameters<(typeof client)['#Action=TagRole']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionTagRoleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=TagRole'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionTagRole<
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=TagRole']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=TagRole']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=TagRole']['post']>[0]
          options: Parameters<(typeof client)['#Action=TagRole']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionTagRoleMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionTagSAMLProviderQueryKey(
  options: Parameters<(typeof client)['#Action=TagSAMLProvider']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=TagSAMLProvider', '/#Action=TagSAMLProvider', keyArgs] as const
}

export function getActionTagSAMLProviderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=TagSAMLProvider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TagSAMLProvider']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=TagSAMLProvider']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=TagSAMLProvider']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionTagSAMLProviderQueryKey>
  >({
    queryKey: getActionTagSAMLProviderQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=TagSAMLProvider'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionTagSAMLProvider<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=TagSAMLProvider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TagSAMLProvider']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=TagSAMLProvider']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionTagSAMLProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=TagSAMLProvider']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionTagSAMLProviderQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionTagSAMLProvider<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=TagSAMLProvider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TagSAMLProvider']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=TagSAMLProvider']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionTagSAMLProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=TagSAMLProvider']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionTagSAMLProviderQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionTagSAMLProviderMutationKey() {
  return ['#Action=TagSAMLProvider', '/#Action=TagSAMLProvider', 'POST'] as const
}

export function getPostActionTagSAMLProviderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TagSAMLProvider']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=TagSAMLProvider']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=TagSAMLProvider']['post']>[0]
      options: Parameters<(typeof client)['#Action=TagSAMLProvider']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionTagSAMLProviderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=TagSAMLProvider'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionTagSAMLProvider<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TagSAMLProvider']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=TagSAMLProvider']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=TagSAMLProvider']['post']>[0]
          options: Parameters<(typeof client)['#Action=TagSAMLProvider']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionTagSAMLProviderMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionTagServerCertificateQueryKey(
  options: Parameters<(typeof client)['#Action=TagServerCertificate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=TagServerCertificate', '/#Action=TagServerCertificate', keyArgs] as const
}

export function getActionTagServerCertificateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=TagServerCertificate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TagServerCertificate']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=TagServerCertificate']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=TagServerCertificate']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionTagServerCertificateQueryKey>
  >({
    queryKey: getActionTagServerCertificateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=TagServerCertificate'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionTagServerCertificate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=TagServerCertificate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TagServerCertificate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=TagServerCertificate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionTagServerCertificateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=TagServerCertificate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionTagServerCertificateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionTagServerCertificate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=TagServerCertificate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TagServerCertificate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=TagServerCertificate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionTagServerCertificateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=TagServerCertificate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionTagServerCertificateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionTagServerCertificateMutationKey() {
  return ['#Action=TagServerCertificate', '/#Action=TagServerCertificate', 'POST'] as const
}

export function getPostActionTagServerCertificateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TagServerCertificate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=TagServerCertificate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=TagServerCertificate']['post']>[0]
      options: Parameters<(typeof client)['#Action=TagServerCertificate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionTagServerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=TagServerCertificate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionTagServerCertificate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TagServerCertificate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=TagServerCertificate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=TagServerCertificate']['post']>[0]
          options: Parameters<(typeof client)['#Action=TagServerCertificate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionTagServerCertificateMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionTagUserQueryKey(
  options: Parameters<(typeof client)['#Action=TagUser']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=TagUser', '/#Action=TagUser', keyArgs] as const
}

export function getActionTagUserQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=TagUser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=TagUser']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['#Action=TagUser']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=TagUser']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionTagUserQueryKey>
  >({
    queryKey: getActionTagUserQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=TagUser'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionTagUser<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=TagUser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=TagUser']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=TagUser']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionTagUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=TagUser']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionTagUserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionTagUser<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=TagUser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=TagUser']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=TagUser']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionTagUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=TagUser']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionTagUserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionTagUserMutationKey() {
  return ['#Action=TagUser', '/#Action=TagUser', 'POST'] as const
}

export function getPostActionTagUserMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=TagUser']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=TagUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=TagUser']['post']>[0]
      options: Parameters<(typeof client)['#Action=TagUser']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionTagUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=TagUser'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionTagUser<
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=TagUser']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=TagUser']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=TagUser']['post']>[0]
          options: Parameters<(typeof client)['#Action=TagUser']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionTagUserMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionUntagInstanceProfileQueryKey(
  options: Parameters<(typeof client)['#Action=UntagInstanceProfile']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=UntagInstanceProfile', '/#Action=UntagInstanceProfile', keyArgs] as const
}

export function getActionUntagInstanceProfileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UntagInstanceProfile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagInstanceProfile']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UntagInstanceProfile']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UntagInstanceProfile']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUntagInstanceProfileQueryKey>
  >({
    queryKey: getActionUntagInstanceProfileQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UntagInstanceProfile'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionUntagInstanceProfile<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UntagInstanceProfile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagInstanceProfile']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UntagInstanceProfile']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUntagInstanceProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UntagInstanceProfile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionUntagInstanceProfileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionUntagInstanceProfile<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UntagInstanceProfile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagInstanceProfile']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UntagInstanceProfile']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUntagInstanceProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UntagInstanceProfile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionUntagInstanceProfileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionUntagInstanceProfileMutationKey() {
  return ['#Action=UntagInstanceProfile', '/#Action=UntagInstanceProfile', 'POST'] as const
}

export function getPostActionUntagInstanceProfileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagInstanceProfile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UntagInstanceProfile']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UntagInstanceProfile']['post']>[0]
      options: Parameters<(typeof client)['#Action=UntagInstanceProfile']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUntagInstanceProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UntagInstanceProfile'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionUntagInstanceProfile<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagInstanceProfile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UntagInstanceProfile']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=UntagInstanceProfile']['post']>[0]
          options: Parameters<(typeof client)['#Action=UntagInstanceProfile']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionUntagInstanceProfileMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionUntagMFADeviceQueryKey(
  options: Parameters<(typeof client)['#Action=UntagMFADevice']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=UntagMFADevice', '/#Action=UntagMFADevice', keyArgs] as const
}

export function getActionUntagMFADeviceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UntagMFADevice']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagMFADevice']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UntagMFADevice']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UntagMFADevice']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUntagMFADeviceQueryKey>
  >({
    queryKey: getActionUntagMFADeviceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UntagMFADevice'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionUntagMFADevice<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UntagMFADevice']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagMFADevice']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UntagMFADevice']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUntagMFADeviceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UntagMFADevice']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionUntagMFADeviceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionUntagMFADevice<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UntagMFADevice']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagMFADevice']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UntagMFADevice']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUntagMFADeviceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UntagMFADevice']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionUntagMFADeviceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionUntagMFADeviceMutationKey() {
  return ['#Action=UntagMFADevice', '/#Action=UntagMFADevice', 'POST'] as const
}

export function getPostActionUntagMFADeviceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagMFADevice']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UntagMFADevice']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UntagMFADevice']['post']>[0]
      options: Parameters<(typeof client)['#Action=UntagMFADevice']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUntagMFADeviceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UntagMFADevice'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionUntagMFADevice<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagMFADevice']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UntagMFADevice']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=UntagMFADevice']['post']>[0]
          options: Parameters<(typeof client)['#Action=UntagMFADevice']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionUntagMFADeviceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionUntagOpenIDConnectProviderQueryKey(
  options: Parameters<(typeof client)['#Action=UntagOpenIDConnectProvider']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=UntagOpenIDConnectProvider',
    '/#Action=UntagOpenIDConnectProvider',
    keyArgs,
  ] as const
}

export function getActionUntagOpenIDConnectProviderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UntagOpenIDConnectProvider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagOpenIDConnectProvider']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UntagOpenIDConnectProvider']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UntagOpenIDConnectProvider']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUntagOpenIDConnectProviderQueryKey>
  >({
    queryKey: getActionUntagOpenIDConnectProviderQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UntagOpenIDConnectProvider'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionUntagOpenIDConnectProvider<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UntagOpenIDConnectProvider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagOpenIDConnectProvider']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UntagOpenIDConnectProvider']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUntagOpenIDConnectProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UntagOpenIDConnectProvider']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionUntagOpenIDConnectProviderQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionUntagOpenIDConnectProvider<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UntagOpenIDConnectProvider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagOpenIDConnectProvider']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UntagOpenIDConnectProvider']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUntagOpenIDConnectProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UntagOpenIDConnectProvider']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionUntagOpenIDConnectProviderQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionUntagOpenIDConnectProviderMutationKey() {
  return [
    '#Action=UntagOpenIDConnectProvider',
    '/#Action=UntagOpenIDConnectProvider',
    'POST',
  ] as const
}

export function getPostActionUntagOpenIDConnectProviderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagOpenIDConnectProvider']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UntagOpenIDConnectProvider']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UntagOpenIDConnectProvider']['post']>[0]
      options: Parameters<(typeof client)['#Action=UntagOpenIDConnectProvider']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUntagOpenIDConnectProviderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UntagOpenIDConnectProvider'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionUntagOpenIDConnectProvider<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagOpenIDConnectProvider']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UntagOpenIDConnectProvider']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=UntagOpenIDConnectProvider']['post']>[0]
          options: Parameters<(typeof client)['#Action=UntagOpenIDConnectProvider']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionUntagOpenIDConnectProviderMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionUntagPolicyQueryKey(
  options: Parameters<(typeof client)['#Action=UntagPolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=UntagPolicy', '/#Action=UntagPolicy', keyArgs] as const
}

export function getActionUntagPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UntagPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagPolicy']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UntagPolicy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UntagPolicy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUntagPolicyQueryKey>
  >({
    queryKey: getActionUntagPolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UntagPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionUntagPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UntagPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UntagPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUntagPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UntagPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionUntagPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionUntagPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UntagPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UntagPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUntagPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UntagPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionUntagPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionUntagPolicyMutationKey() {
  return ['#Action=UntagPolicy', '/#Action=UntagPolicy', 'POST'] as const
}

export function getPostActionUntagPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UntagPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UntagPolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=UntagPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUntagPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UntagPolicy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionUntagPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UntagPolicy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=UntagPolicy']['post']>[0]
          options: Parameters<(typeof client)['#Action=UntagPolicy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionUntagPolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionUntagRoleQueryKey(
  options: Parameters<(typeof client)['#Action=UntagRole']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=UntagRole', '/#Action=UntagRole', keyArgs] as const
}

export function getActionUntagRoleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UntagRole']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=UntagRole']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['#Action=UntagRole']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UntagRole']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUntagRoleQueryKey>
  >({
    queryKey: getActionUntagRoleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UntagRole'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionUntagRole<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UntagRole']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=UntagRole']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UntagRole']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUntagRoleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UntagRole']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionUntagRoleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionUntagRole<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UntagRole']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=UntagRole']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UntagRole']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUntagRoleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UntagRole']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionUntagRoleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionUntagRoleMutationKey() {
  return ['#Action=UntagRole', '/#Action=UntagRole', 'POST'] as const
}

export function getPostActionUntagRoleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagRole']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UntagRole']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UntagRole']['post']>[0]
      options: Parameters<(typeof client)['#Action=UntagRole']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUntagRoleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UntagRole'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionUntagRole<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagRole']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UntagRole']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=UntagRole']['post']>[0]
          options: Parameters<(typeof client)['#Action=UntagRole']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionUntagRoleMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionUntagSAMLProviderQueryKey(
  options: Parameters<(typeof client)['#Action=UntagSAMLProvider']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=UntagSAMLProvider', '/#Action=UntagSAMLProvider', keyArgs] as const
}

export function getActionUntagSAMLProviderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UntagSAMLProvider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagSAMLProvider']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UntagSAMLProvider']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UntagSAMLProvider']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUntagSAMLProviderQueryKey>
  >({
    queryKey: getActionUntagSAMLProviderQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UntagSAMLProvider'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionUntagSAMLProvider<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UntagSAMLProvider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagSAMLProvider']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UntagSAMLProvider']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUntagSAMLProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UntagSAMLProvider']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionUntagSAMLProviderQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionUntagSAMLProvider<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UntagSAMLProvider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagSAMLProvider']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UntagSAMLProvider']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUntagSAMLProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UntagSAMLProvider']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionUntagSAMLProviderQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionUntagSAMLProviderMutationKey() {
  return ['#Action=UntagSAMLProvider', '/#Action=UntagSAMLProvider', 'POST'] as const
}

export function getPostActionUntagSAMLProviderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagSAMLProvider']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UntagSAMLProvider']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UntagSAMLProvider']['post']>[0]
      options: Parameters<(typeof client)['#Action=UntagSAMLProvider']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUntagSAMLProviderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UntagSAMLProvider'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionUntagSAMLProvider<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagSAMLProvider']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UntagSAMLProvider']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=UntagSAMLProvider']['post']>[0]
          options: Parameters<(typeof client)['#Action=UntagSAMLProvider']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionUntagSAMLProviderMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionUntagServerCertificateQueryKey(
  options: Parameters<(typeof client)['#Action=UntagServerCertificate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=UntagServerCertificate', '/#Action=UntagServerCertificate', keyArgs] as const
}

export function getActionUntagServerCertificateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UntagServerCertificate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagServerCertificate']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UntagServerCertificate']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UntagServerCertificate']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUntagServerCertificateQueryKey>
  >({
    queryKey: getActionUntagServerCertificateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UntagServerCertificate'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionUntagServerCertificate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UntagServerCertificate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagServerCertificate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UntagServerCertificate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUntagServerCertificateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UntagServerCertificate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionUntagServerCertificateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionUntagServerCertificate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UntagServerCertificate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagServerCertificate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UntagServerCertificate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUntagServerCertificateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UntagServerCertificate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionUntagServerCertificateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionUntagServerCertificateMutationKey() {
  return ['#Action=UntagServerCertificate', '/#Action=UntagServerCertificate', 'POST'] as const
}

export function getPostActionUntagServerCertificateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagServerCertificate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UntagServerCertificate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UntagServerCertificate']['post']>[0]
      options: Parameters<(typeof client)['#Action=UntagServerCertificate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUntagServerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UntagServerCertificate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionUntagServerCertificate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagServerCertificate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UntagServerCertificate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=UntagServerCertificate']['post']>[0]
          options: Parameters<(typeof client)['#Action=UntagServerCertificate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionUntagServerCertificateMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionUntagUserQueryKey(
  options: Parameters<(typeof client)['#Action=UntagUser']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=UntagUser', '/#Action=UntagUser', keyArgs] as const
}

export function getActionUntagUserQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UntagUser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=UntagUser']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['#Action=UntagUser']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UntagUser']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUntagUserQueryKey>
  >({
    queryKey: getActionUntagUserQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UntagUser'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionUntagUser<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UntagUser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=UntagUser']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UntagUser']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUntagUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UntagUser']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionUntagUserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionUntagUser<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UntagUser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=UntagUser']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UntagUser']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUntagUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UntagUser']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionUntagUserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionUntagUserMutationKey() {
  return ['#Action=UntagUser', '/#Action=UntagUser', 'POST'] as const
}

export function getPostActionUntagUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagUser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UntagUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UntagUser']['post']>[0]
      options: Parameters<(typeof client)['#Action=UntagUser']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUntagUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UntagUser'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionUntagUser<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagUser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UntagUser']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=UntagUser']['post']>[0]
          options: Parameters<(typeof client)['#Action=UntagUser']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionUntagUserMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionUpdateAccessKeyQueryKey(
  options: Parameters<(typeof client)['#Action=UpdateAccessKey']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=UpdateAccessKey', '/#Action=UpdateAccessKey', keyArgs] as const
}

export function getActionUpdateAccessKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAccessKey']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAccessKey']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UpdateAccessKey']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateAccessKey']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUpdateAccessKeyQueryKey>
  >({
    queryKey: getActionUpdateAccessKeyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UpdateAccessKey'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionUpdateAccessKey<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAccessKey']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAccessKey']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateAccessKey']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateAccessKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateAccessKey']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionUpdateAccessKeyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionUpdateAccessKey<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAccessKey']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAccessKey']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateAccessKey']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateAccessKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateAccessKey']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionUpdateAccessKeyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionUpdateAccessKeyMutationKey() {
  return ['#Action=UpdateAccessKey', '/#Action=UpdateAccessKey', 'POST'] as const
}

export function getPostActionUpdateAccessKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAccessKey']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateAccessKey']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UpdateAccessKey']['post']>[0]
      options: Parameters<(typeof client)['#Action=UpdateAccessKey']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUpdateAccessKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UpdateAccessKey'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionUpdateAccessKey<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAccessKey']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateAccessKey']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=UpdateAccessKey']['post']>[0]
          options: Parameters<(typeof client)['#Action=UpdateAccessKey']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionUpdateAccessKeyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionUpdateAccountPasswordPolicyQueryKey(
  options: Parameters<(typeof client)['#Action=UpdateAccountPasswordPolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=UpdateAccountPasswordPolicy',
    '/#Action=UpdateAccountPasswordPolicy',
    keyArgs,
  ] as const
}

export function getActionUpdateAccountPasswordPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAccountPasswordPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAccountPasswordPolicy']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UpdateAccountPasswordPolicy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateAccountPasswordPolicy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUpdateAccountPasswordPolicyQueryKey>
  >({
    queryKey: getActionUpdateAccountPasswordPolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UpdateAccountPasswordPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionUpdateAccountPasswordPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAccountPasswordPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAccountPasswordPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateAccountPasswordPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateAccountPasswordPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateAccountPasswordPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionUpdateAccountPasswordPolicyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionUpdateAccountPasswordPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAccountPasswordPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAccountPasswordPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateAccountPasswordPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateAccountPasswordPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateAccountPasswordPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionUpdateAccountPasswordPolicyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionUpdateAccountPasswordPolicyMutationKey() {
  return [
    '#Action=UpdateAccountPasswordPolicy',
    '/#Action=UpdateAccountPasswordPolicy',
    'POST',
  ] as const
}

export function getPostActionUpdateAccountPasswordPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAccountPasswordPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateAccountPasswordPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UpdateAccountPasswordPolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=UpdateAccountPasswordPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUpdateAccountPasswordPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UpdateAccountPasswordPolicy'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionUpdateAccountPasswordPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAccountPasswordPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateAccountPasswordPolicy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=UpdateAccountPasswordPolicy']['post']>[0]
          options: Parameters<(typeof client)['#Action=UpdateAccountPasswordPolicy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionUpdateAccountPasswordPolicyMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionUpdateAssumeRolePolicyQueryKey(
  options: Parameters<(typeof client)['#Action=UpdateAssumeRolePolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=UpdateAssumeRolePolicy', '/#Action=UpdateAssumeRolePolicy', keyArgs] as const
}

export function getActionUpdateAssumeRolePolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAssumeRolePolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAssumeRolePolicy']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UpdateAssumeRolePolicy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateAssumeRolePolicy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUpdateAssumeRolePolicyQueryKey>
  >({
    queryKey: getActionUpdateAssumeRolePolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UpdateAssumeRolePolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionUpdateAssumeRolePolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAssumeRolePolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAssumeRolePolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateAssumeRolePolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateAssumeRolePolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateAssumeRolePolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionUpdateAssumeRolePolicyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionUpdateAssumeRolePolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAssumeRolePolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAssumeRolePolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateAssumeRolePolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateAssumeRolePolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateAssumeRolePolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionUpdateAssumeRolePolicyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionUpdateAssumeRolePolicyMutationKey() {
  return ['#Action=UpdateAssumeRolePolicy', '/#Action=UpdateAssumeRolePolicy', 'POST'] as const
}

export function getPostActionUpdateAssumeRolePolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAssumeRolePolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateAssumeRolePolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UpdateAssumeRolePolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=UpdateAssumeRolePolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUpdateAssumeRolePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UpdateAssumeRolePolicy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionUpdateAssumeRolePolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAssumeRolePolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateAssumeRolePolicy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=UpdateAssumeRolePolicy']['post']>[0]
          options: Parameters<(typeof client)['#Action=UpdateAssumeRolePolicy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionUpdateAssumeRolePolicyMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionUpdateGroupQueryKey(
  options: Parameters<(typeof client)['#Action=UpdateGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=UpdateGroup', '/#Action=UpdateGroup', keyArgs] as const
}

export function getActionUpdateGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateGroup']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UpdateGroup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateGroup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUpdateGroupQueryKey>
  >({
    queryKey: getActionUpdateGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UpdateGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionUpdateGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateGroup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionUpdateGroupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionUpdateGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateGroup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionUpdateGroupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionUpdateGroupMutationKey() {
  return ['#Action=UpdateGroup', '/#Action=UpdateGroup', 'POST'] as const
}

export function getPostActionUpdateGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UpdateGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=UpdateGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUpdateGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UpdateGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionUpdateGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateGroup']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=UpdateGroup']['post']>[0]
          options: Parameters<(typeof client)['#Action=UpdateGroup']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionUpdateGroupMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionUpdateLoginProfileQueryKey(
  options: Parameters<(typeof client)['#Action=UpdateLoginProfile']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=UpdateLoginProfile', '/#Action=UpdateLoginProfile', keyArgs] as const
}

export function getActionUpdateLoginProfileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateLoginProfile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateLoginProfile']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UpdateLoginProfile']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateLoginProfile']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUpdateLoginProfileQueryKey>
  >({
    queryKey: getActionUpdateLoginProfileQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UpdateLoginProfile'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionUpdateLoginProfile<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateLoginProfile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateLoginProfile']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateLoginProfile']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateLoginProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateLoginProfile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionUpdateLoginProfileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionUpdateLoginProfile<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateLoginProfile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateLoginProfile']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateLoginProfile']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateLoginProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateLoginProfile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionUpdateLoginProfileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionUpdateLoginProfileMutationKey() {
  return ['#Action=UpdateLoginProfile', '/#Action=UpdateLoginProfile', 'POST'] as const
}

export function getPostActionUpdateLoginProfileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateLoginProfile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateLoginProfile']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UpdateLoginProfile']['post']>[0]
      options: Parameters<(typeof client)['#Action=UpdateLoginProfile']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUpdateLoginProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UpdateLoginProfile'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionUpdateLoginProfile<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateLoginProfile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateLoginProfile']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=UpdateLoginProfile']['post']>[0]
          options: Parameters<(typeof client)['#Action=UpdateLoginProfile']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionUpdateLoginProfileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionUpdateOpenIDConnectProviderThumbprintQueryKey(
  options: Parameters<(typeof client)['#Action=UpdateOpenIDConnectProviderThumbprint']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=UpdateOpenIDConnectProviderThumbprint',
    '/#Action=UpdateOpenIDConnectProviderThumbprint',
    keyArgs,
  ] as const
}

export function getActionUpdateOpenIDConnectProviderThumbprintQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateOpenIDConnectProviderThumbprint']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateOpenIDConnectProviderThumbprint']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UpdateOpenIDConnectProviderThumbprint']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateOpenIDConnectProviderThumbprint']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUpdateOpenIDConnectProviderThumbprintQueryKey>
  >({
    queryKey: getActionUpdateOpenIDConnectProviderThumbprintQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UpdateOpenIDConnectProviderThumbprint'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionUpdateOpenIDConnectProviderThumbprint<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateOpenIDConnectProviderThumbprint']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateOpenIDConnectProviderThumbprint']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=UpdateOpenIDConnectProviderThumbprint']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateOpenIDConnectProviderThumbprintQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateOpenIDConnectProviderThumbprint']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionUpdateOpenIDConnectProviderThumbprintQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionUpdateOpenIDConnectProviderThumbprint<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateOpenIDConnectProviderThumbprint']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateOpenIDConnectProviderThumbprint']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=UpdateOpenIDConnectProviderThumbprint']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateOpenIDConnectProviderThumbprintQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateOpenIDConnectProviderThumbprint']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionUpdateOpenIDConnectProviderThumbprintQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionUpdateOpenIDConnectProviderThumbprintMutationKey() {
  return [
    '#Action=UpdateOpenIDConnectProviderThumbprint',
    '/#Action=UpdateOpenIDConnectProviderThumbprint',
    'POST',
  ] as const
}

export function getPostActionUpdateOpenIDConnectProviderThumbprintMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateOpenIDConnectProviderThumbprint']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateOpenIDConnectProviderThumbprint']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UpdateOpenIDConnectProviderThumbprint']['post']>[0]
      options: Parameters<
        (typeof client)['#Action=UpdateOpenIDConnectProviderThumbprint']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUpdateOpenIDConnectProviderThumbprintMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UpdateOpenIDConnectProviderThumbprint'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionUpdateOpenIDConnectProviderThumbprint<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateOpenIDConnectProviderThumbprint']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=UpdateOpenIDConnectProviderThumbprint']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#Action=UpdateOpenIDConnectProviderThumbprint']['post']
          >[0]
          options: Parameters<
            (typeof client)['#Action=UpdateOpenIDConnectProviderThumbprint']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionUpdateOpenIDConnectProviderThumbprintMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionUpdateRoleQueryKey(
  options: Parameters<(typeof client)['#Action=UpdateRole']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=UpdateRole', '/#Action=UpdateRole', keyArgs] as const
}

export function getActionUpdateRoleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateRole']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateRole']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UpdateRole']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateRole']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUpdateRoleQueryKey>
  >({
    queryKey: getActionUpdateRoleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UpdateRole'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionUpdateRole<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateRole']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateRole']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateRole']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateRoleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateRole']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionUpdateRoleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionUpdateRole<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateRole']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateRole']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateRole']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateRoleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateRole']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionUpdateRoleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionUpdateRoleMutationKey() {
  return ['#Action=UpdateRole', '/#Action=UpdateRole', 'POST'] as const
}

export function getPostActionUpdateRoleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateRole']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateRole']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UpdateRole']['post']>[0]
      options: Parameters<(typeof client)['#Action=UpdateRole']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUpdateRoleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UpdateRole'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionUpdateRole<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateRole']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateRole']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=UpdateRole']['post']>[0]
          options: Parameters<(typeof client)['#Action=UpdateRole']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionUpdateRoleMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionUpdateRoleDescriptionQueryKey(
  options: Parameters<(typeof client)['#Action=UpdateRoleDescription']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=UpdateRoleDescription', '/#Action=UpdateRoleDescription', keyArgs] as const
}

export function getActionUpdateRoleDescriptionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateRoleDescription']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateRoleDescription']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UpdateRoleDescription']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateRoleDescription']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUpdateRoleDescriptionQueryKey>
  >({
    queryKey: getActionUpdateRoleDescriptionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UpdateRoleDescription'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionUpdateRoleDescription<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateRoleDescription']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateRoleDescription']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateRoleDescription']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateRoleDescriptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateRoleDescription']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionUpdateRoleDescriptionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionUpdateRoleDescription<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateRoleDescription']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateRoleDescription']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateRoleDescription']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateRoleDescriptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateRoleDescription']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionUpdateRoleDescriptionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionUpdateRoleDescriptionMutationKey() {
  return ['#Action=UpdateRoleDescription', '/#Action=UpdateRoleDescription', 'POST'] as const
}

export function getPostActionUpdateRoleDescriptionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateRoleDescription']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateRoleDescription']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UpdateRoleDescription']['post']>[0]
      options: Parameters<(typeof client)['#Action=UpdateRoleDescription']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUpdateRoleDescriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UpdateRoleDescription'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionUpdateRoleDescription<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateRoleDescription']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateRoleDescription']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=UpdateRoleDescription']['post']>[0]
          options: Parameters<(typeof client)['#Action=UpdateRoleDescription']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionUpdateRoleDescriptionMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionUpdateSAMLProviderQueryKey(
  options: Parameters<(typeof client)['#Action=UpdateSAMLProvider']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=UpdateSAMLProvider', '/#Action=UpdateSAMLProvider', keyArgs] as const
}

export function getActionUpdateSAMLProviderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateSAMLProvider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateSAMLProvider']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UpdateSAMLProvider']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateSAMLProvider']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUpdateSAMLProviderQueryKey>
  >({
    queryKey: getActionUpdateSAMLProviderQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UpdateSAMLProvider'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionUpdateSAMLProvider<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateSAMLProvider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateSAMLProvider']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateSAMLProvider']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateSAMLProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateSAMLProvider']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionUpdateSAMLProviderQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionUpdateSAMLProvider<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateSAMLProvider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateSAMLProvider']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateSAMLProvider']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateSAMLProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateSAMLProvider']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionUpdateSAMLProviderQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionUpdateSAMLProviderMutationKey() {
  return ['#Action=UpdateSAMLProvider', '/#Action=UpdateSAMLProvider', 'POST'] as const
}

export function getPostActionUpdateSAMLProviderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateSAMLProvider']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateSAMLProvider']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UpdateSAMLProvider']['post']>[0]
      options: Parameters<(typeof client)['#Action=UpdateSAMLProvider']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUpdateSAMLProviderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UpdateSAMLProvider'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionUpdateSAMLProvider<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateSAMLProvider']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateSAMLProvider']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=UpdateSAMLProvider']['post']>[0]
          options: Parameters<(typeof client)['#Action=UpdateSAMLProvider']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionUpdateSAMLProviderMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionUpdateSSHPublicKeyQueryKey(
  options: Parameters<(typeof client)['#Action=UpdateSSHPublicKey']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=UpdateSSHPublicKey', '/#Action=UpdateSSHPublicKey', keyArgs] as const
}

export function getActionUpdateSSHPublicKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateSSHPublicKey']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateSSHPublicKey']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UpdateSSHPublicKey']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateSSHPublicKey']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUpdateSSHPublicKeyQueryKey>
  >({
    queryKey: getActionUpdateSSHPublicKeyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UpdateSSHPublicKey'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionUpdateSSHPublicKey<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateSSHPublicKey']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateSSHPublicKey']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateSSHPublicKey']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateSSHPublicKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateSSHPublicKey']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionUpdateSSHPublicKeyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionUpdateSSHPublicKey<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateSSHPublicKey']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateSSHPublicKey']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateSSHPublicKey']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateSSHPublicKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateSSHPublicKey']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionUpdateSSHPublicKeyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionUpdateSSHPublicKeyMutationKey() {
  return ['#Action=UpdateSSHPublicKey', '/#Action=UpdateSSHPublicKey', 'POST'] as const
}

export function getPostActionUpdateSSHPublicKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateSSHPublicKey']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateSSHPublicKey']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UpdateSSHPublicKey']['post']>[0]
      options: Parameters<(typeof client)['#Action=UpdateSSHPublicKey']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUpdateSSHPublicKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UpdateSSHPublicKey'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionUpdateSSHPublicKey<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateSSHPublicKey']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateSSHPublicKey']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=UpdateSSHPublicKey']['post']>[0]
          options: Parameters<(typeof client)['#Action=UpdateSSHPublicKey']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionUpdateSSHPublicKeyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionUpdateServerCertificateQueryKey(
  options: Parameters<(typeof client)['#Action=UpdateServerCertificate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=UpdateServerCertificate', '/#Action=UpdateServerCertificate', keyArgs] as const
}

export function getActionUpdateServerCertificateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateServerCertificate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateServerCertificate']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UpdateServerCertificate']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateServerCertificate']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUpdateServerCertificateQueryKey>
  >({
    queryKey: getActionUpdateServerCertificateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UpdateServerCertificate'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionUpdateServerCertificate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateServerCertificate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateServerCertificate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateServerCertificate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateServerCertificateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateServerCertificate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionUpdateServerCertificateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionUpdateServerCertificate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateServerCertificate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateServerCertificate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateServerCertificate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateServerCertificateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateServerCertificate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionUpdateServerCertificateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionUpdateServerCertificateMutationKey() {
  return ['#Action=UpdateServerCertificate', '/#Action=UpdateServerCertificate', 'POST'] as const
}

export function getPostActionUpdateServerCertificateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateServerCertificate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateServerCertificate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UpdateServerCertificate']['post']>[0]
      options: Parameters<(typeof client)['#Action=UpdateServerCertificate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUpdateServerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UpdateServerCertificate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionUpdateServerCertificate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateServerCertificate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateServerCertificate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=UpdateServerCertificate']['post']>[0]
          options: Parameters<(typeof client)['#Action=UpdateServerCertificate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionUpdateServerCertificateMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionUpdateServiceSpecificCredentialQueryKey(
  options: Parameters<(typeof client)['#Action=UpdateServiceSpecificCredential']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=UpdateServiceSpecificCredential',
    '/#Action=UpdateServiceSpecificCredential',
    keyArgs,
  ] as const
}

export function getActionUpdateServiceSpecificCredentialQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateServiceSpecificCredential']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateServiceSpecificCredential']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UpdateServiceSpecificCredential']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateServiceSpecificCredential']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUpdateServiceSpecificCredentialQueryKey>
  >({
    queryKey: getActionUpdateServiceSpecificCredentialQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UpdateServiceSpecificCredential'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionUpdateServiceSpecificCredential<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateServiceSpecificCredential']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateServiceSpecificCredential']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateServiceSpecificCredential']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateServiceSpecificCredentialQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateServiceSpecificCredential']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionUpdateServiceSpecificCredentialQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionUpdateServiceSpecificCredential<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateServiceSpecificCredential']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateServiceSpecificCredential']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateServiceSpecificCredential']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateServiceSpecificCredentialQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateServiceSpecificCredential']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionUpdateServiceSpecificCredentialQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionUpdateServiceSpecificCredentialMutationKey() {
  return [
    '#Action=UpdateServiceSpecificCredential',
    '/#Action=UpdateServiceSpecificCredential',
    'POST',
  ] as const
}

export function getPostActionUpdateServiceSpecificCredentialMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateServiceSpecificCredential']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateServiceSpecificCredential']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UpdateServiceSpecificCredential']['post']>[0]
      options: Parameters<(typeof client)['#Action=UpdateServiceSpecificCredential']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUpdateServiceSpecificCredentialMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UpdateServiceSpecificCredential'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionUpdateServiceSpecificCredential<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateServiceSpecificCredential']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateServiceSpecificCredential']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=UpdateServiceSpecificCredential']['post']>[0]
          options: Parameters<(typeof client)['#Action=UpdateServiceSpecificCredential']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionUpdateServiceSpecificCredentialMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionUpdateSigningCertificateQueryKey(
  options: Parameters<(typeof client)['#Action=UpdateSigningCertificate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=UpdateSigningCertificate', '/#Action=UpdateSigningCertificate', keyArgs] as const
}

export function getActionUpdateSigningCertificateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateSigningCertificate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateSigningCertificate']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UpdateSigningCertificate']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateSigningCertificate']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUpdateSigningCertificateQueryKey>
  >({
    queryKey: getActionUpdateSigningCertificateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UpdateSigningCertificate'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionUpdateSigningCertificate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateSigningCertificate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateSigningCertificate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateSigningCertificate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateSigningCertificateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateSigningCertificate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionUpdateSigningCertificateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionUpdateSigningCertificate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateSigningCertificate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateSigningCertificate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateSigningCertificate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateSigningCertificateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateSigningCertificate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionUpdateSigningCertificateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionUpdateSigningCertificateMutationKey() {
  return ['#Action=UpdateSigningCertificate', '/#Action=UpdateSigningCertificate', 'POST'] as const
}

export function getPostActionUpdateSigningCertificateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateSigningCertificate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateSigningCertificate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UpdateSigningCertificate']['post']>[0]
      options: Parameters<(typeof client)['#Action=UpdateSigningCertificate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUpdateSigningCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UpdateSigningCertificate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionUpdateSigningCertificate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateSigningCertificate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateSigningCertificate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=UpdateSigningCertificate']['post']>[0]
          options: Parameters<(typeof client)['#Action=UpdateSigningCertificate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionUpdateSigningCertificateMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionUpdateUserQueryKey(
  options: Parameters<(typeof client)['#Action=UpdateUser']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=UpdateUser', '/#Action=UpdateUser', keyArgs] as const
}

export function getActionUpdateUserQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateUser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateUser']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UpdateUser']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateUser']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUpdateUserQueryKey>
  >({
    queryKey: getActionUpdateUserQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UpdateUser'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionUpdateUser<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateUser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateUser']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateUser']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateUser']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionUpdateUserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionUpdateUser<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateUser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateUser']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateUser']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateUser']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionUpdateUserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionUpdateUserMutationKey() {
  return ['#Action=UpdateUser', '/#Action=UpdateUser', 'POST'] as const
}

export function getPostActionUpdateUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateUser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UpdateUser']['post']>[0]
      options: Parameters<(typeof client)['#Action=UpdateUser']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUpdateUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UpdateUser'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionUpdateUser<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateUser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateUser']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=UpdateUser']['post']>[0]
          options: Parameters<(typeof client)['#Action=UpdateUser']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionUpdateUserMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionUploadSSHPublicKeyQueryKey(
  options: Parameters<(typeof client)['#Action=UploadSSHPublicKey']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=UploadSSHPublicKey', '/#Action=UploadSSHPublicKey', keyArgs] as const
}

export function getActionUploadSSHPublicKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UploadSSHPublicKey']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UploadSSHPublicKey']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UploadSSHPublicKey']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UploadSSHPublicKey']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUploadSSHPublicKeyQueryKey>
  >({
    queryKey: getActionUploadSSHPublicKeyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UploadSSHPublicKey'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionUploadSSHPublicKey<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UploadSSHPublicKey']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UploadSSHPublicKey']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UploadSSHPublicKey']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUploadSSHPublicKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UploadSSHPublicKey']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionUploadSSHPublicKeyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionUploadSSHPublicKey<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UploadSSHPublicKey']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UploadSSHPublicKey']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UploadSSHPublicKey']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUploadSSHPublicKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UploadSSHPublicKey']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionUploadSSHPublicKeyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionUploadSSHPublicKeyMutationKey() {
  return ['#Action=UploadSSHPublicKey', '/#Action=UploadSSHPublicKey', 'POST'] as const
}

export function getPostActionUploadSSHPublicKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UploadSSHPublicKey']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UploadSSHPublicKey']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UploadSSHPublicKey']['post']>[0]
      options: Parameters<(typeof client)['#Action=UploadSSHPublicKey']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUploadSSHPublicKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UploadSSHPublicKey'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionUploadSSHPublicKey<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UploadSSHPublicKey']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UploadSSHPublicKey']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=UploadSSHPublicKey']['post']>[0]
          options: Parameters<(typeof client)['#Action=UploadSSHPublicKey']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionUploadSSHPublicKeyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionUploadServerCertificateQueryKey(
  options: Parameters<(typeof client)['#Action=UploadServerCertificate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=UploadServerCertificate', '/#Action=UploadServerCertificate', keyArgs] as const
}

export function getActionUploadServerCertificateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UploadServerCertificate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UploadServerCertificate']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UploadServerCertificate']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UploadServerCertificate']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUploadServerCertificateQueryKey>
  >({
    queryKey: getActionUploadServerCertificateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UploadServerCertificate'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionUploadServerCertificate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UploadServerCertificate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UploadServerCertificate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UploadServerCertificate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUploadServerCertificateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UploadServerCertificate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionUploadServerCertificateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionUploadServerCertificate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UploadServerCertificate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UploadServerCertificate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UploadServerCertificate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUploadServerCertificateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UploadServerCertificate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionUploadServerCertificateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionUploadServerCertificateMutationKey() {
  return ['#Action=UploadServerCertificate', '/#Action=UploadServerCertificate', 'POST'] as const
}

export function getPostActionUploadServerCertificateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UploadServerCertificate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UploadServerCertificate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UploadServerCertificate']['post']>[0]
      options: Parameters<(typeof client)['#Action=UploadServerCertificate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUploadServerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UploadServerCertificate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionUploadServerCertificate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UploadServerCertificate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UploadServerCertificate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=UploadServerCertificate']['post']>[0]
          options: Parameters<(typeof client)['#Action=UploadServerCertificate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionUploadServerCertificateMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionUploadSigningCertificateQueryKey(
  options: Parameters<(typeof client)['#Action=UploadSigningCertificate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=UploadSigningCertificate', '/#Action=UploadSigningCertificate', keyArgs] as const
}

export function getActionUploadSigningCertificateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UploadSigningCertificate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UploadSigningCertificate']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UploadSigningCertificate']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UploadSigningCertificate']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUploadSigningCertificateQueryKey>
  >({
    queryKey: getActionUploadSigningCertificateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UploadSigningCertificate'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionUploadSigningCertificate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UploadSigningCertificate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UploadSigningCertificate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UploadSigningCertificate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUploadSigningCertificateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UploadSigningCertificate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionUploadSigningCertificateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionUploadSigningCertificate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UploadSigningCertificate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UploadSigningCertificate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UploadSigningCertificate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUploadSigningCertificateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UploadSigningCertificate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionUploadSigningCertificateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionUploadSigningCertificateMutationKey() {
  return ['#Action=UploadSigningCertificate', '/#Action=UploadSigningCertificate', 'POST'] as const
}

export function getPostActionUploadSigningCertificateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UploadSigningCertificate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UploadSigningCertificate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UploadSigningCertificate']['post']>[0]
      options: Parameters<(typeof client)['#Action=UploadSigningCertificate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUploadSigningCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UploadSigningCertificate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionUploadSigningCertificate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UploadSigningCertificate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UploadSigningCertificate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=UploadSigningCertificate']['post']>[0]
          options: Parameters<(typeof client)['#Action=UploadSigningCertificate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionUploadSigningCertificateMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
