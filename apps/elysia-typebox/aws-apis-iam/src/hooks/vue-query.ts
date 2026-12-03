import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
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

export function getActionAddClientIDToOpenIDConnectProviderQueryOptions(
  options: Parameters<(typeof client)['#Action=AddClientIDToOpenIDConnectProvider']['get']>[0],
) {
  return {
    queryKey: getActionAddClientIDToOpenIDConnectProviderQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=AddClientIDToOpenIDConnectProvider'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=AddClientIDToOpenIDConnectProvider']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=AddClientIDToOpenIDConnectProvider']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getActionAddClientIDToOpenIDConnectProviderQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionAddClientIDToOpenIDConnectProviderQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=AddClientIDToOpenIDConnectProvider'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=AddClientIDToOpenIDConnectProvider']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#Action=AddClientIDToOpenIDConnectProvider']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=AddClientIDToOpenIDConnectProvider']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getActionAddRoleToInstanceProfileQueryOptions(
  options: Parameters<(typeof client)['#Action=AddRoleToInstanceProfile']['get']>[0],
) {
  return {
    queryKey: getActionAddRoleToInstanceProfileQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=AddRoleToInstanceProfile'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=AddRoleToInstanceProfile']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=AddRoleToInstanceProfile']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionAddRoleToInstanceProfileQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionAddRoleToInstanceProfileQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=AddRoleToInstanceProfile'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionAddUserToGroupQueryOptions(
  options: Parameters<(typeof client)['#Action=AddUserToGroup']['get']>[0],
) {
  return {
    queryKey: getActionAddUserToGroupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=AddUserToGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=AddUserToGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=AddUserToGroup']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionAddUserToGroupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AddUserToGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionAddUserToGroupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=AddUserToGroup'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionAttachGroupPolicyQueryOptions(
  options: Parameters<(typeof client)['#Action=AttachGroupPolicy']['get']>[0],
) {
  return {
    queryKey: getActionAttachGroupPolicyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=AttachGroupPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=AttachGroupPolicy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=AttachGroupPolicy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionAttachGroupPolicyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AttachGroupPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionAttachGroupPolicyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=AttachGroupPolicy'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionAttachRolePolicyQueryOptions(
  options: Parameters<(typeof client)['#Action=AttachRolePolicy']['get']>[0],
) {
  return {
    queryKey: getActionAttachRolePolicyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=AttachRolePolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=AttachRolePolicy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=AttachRolePolicy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionAttachRolePolicyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AttachRolePolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionAttachRolePolicyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=AttachRolePolicy'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionAttachUserPolicyQueryOptions(
  options: Parameters<(typeof client)['#Action=AttachUserPolicy']['get']>[0],
) {
  return {
    queryKey: getActionAttachUserPolicyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=AttachUserPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=AttachUserPolicy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=AttachUserPolicy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionAttachUserPolicyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AttachUserPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionAttachUserPolicyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=AttachUserPolicy'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionChangePasswordQueryOptions(
  options: Parameters<(typeof client)['#Action=ChangePassword']['get']>[0],
) {
  return {
    queryKey: getActionChangePasswordQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ChangePassword'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ChangePassword']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ChangePassword']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionChangePasswordQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ChangePassword']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionChangePasswordQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ChangePassword'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionCreateAccessKeyQueryOptions(
  options: Parameters<(typeof client)['#Action=CreateAccessKey']['get']>[0],
) {
  return {
    queryKey: getActionCreateAccessKeyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=CreateAccessKey'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateAccessKey']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateAccessKey']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionCreateAccessKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateAccessKey']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionCreateAccessKeyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=CreateAccessKey'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionCreateAccountAliasQueryOptions(
  options: Parameters<(typeof client)['#Action=CreateAccountAlias']['get']>[0],
) {
  return {
    queryKey: getActionCreateAccountAliasQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=CreateAccountAlias'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateAccountAlias']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateAccountAlias']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionCreateAccountAliasQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateAccountAlias']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionCreateAccountAliasQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=CreateAccountAlias'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionCreateGroupQueryOptions(
  options: Parameters<(typeof client)['#Action=CreateGroup']['get']>[0],
) {
  return {
    queryKey: getActionCreateGroupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=CreateGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateGroup']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionCreateGroupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionCreateGroupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=CreateGroup'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionCreateInstanceProfileQueryOptions(
  options: Parameters<(typeof client)['#Action=CreateInstanceProfile']['get']>[0],
) {
  return {
    queryKey: getActionCreateInstanceProfileQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=CreateInstanceProfile'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateInstanceProfile']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateInstanceProfile']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionCreateInstanceProfileQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionCreateInstanceProfileQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=CreateInstanceProfile'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionCreateLoginProfileQueryOptions(
  options: Parameters<(typeof client)['#Action=CreateLoginProfile']['get']>[0],
) {
  return {
    queryKey: getActionCreateLoginProfileQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=CreateLoginProfile'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateLoginProfile']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateLoginProfile']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionCreateLoginProfileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateLoginProfile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionCreateLoginProfileQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=CreateLoginProfile'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionCreateOpenIDConnectProviderQueryOptions(
  options: Parameters<(typeof client)['#Action=CreateOpenIDConnectProvider']['get']>[0],
) {
  return {
    queryKey: getActionCreateOpenIDConnectProviderQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=CreateOpenIDConnectProvider'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateOpenIDConnectProvider']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateOpenIDConnectProvider']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionCreateOpenIDConnectProviderQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionCreateOpenIDConnectProviderQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=CreateOpenIDConnectProvider'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionCreatePolicyQueryOptions(
  options: Parameters<(typeof client)['#Action=CreatePolicy']['get']>[0],
) {
  return {
    queryKey: getActionCreatePolicyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=CreatePolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreatePolicy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreatePolicy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionCreatePolicyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreatePolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionCreatePolicyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=CreatePolicy'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionCreatePolicyVersionQueryOptions(
  options: Parameters<(typeof client)['#Action=CreatePolicyVersion']['get']>[0],
) {
  return {
    queryKey: getActionCreatePolicyVersionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=CreatePolicyVersion'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreatePolicyVersion']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreatePolicyVersion']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionCreatePolicyVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreatePolicyVersion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionCreatePolicyVersionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=CreatePolicyVersion'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionCreateRoleQueryOptions(
  options: Parameters<(typeof client)['#Action=CreateRole']['get']>[0],
) {
  return {
    queryKey: getActionCreateRoleQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=CreateRole'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateRole']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateRole']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionCreateRoleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateRole']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionCreateRoleQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=CreateRole'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionCreateSAMLProviderQueryOptions(
  options: Parameters<(typeof client)['#Action=CreateSAMLProvider']['get']>[0],
) {
  return {
    queryKey: getActionCreateSAMLProviderQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=CreateSAMLProvider'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateSAMLProvider']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateSAMLProvider']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionCreateSAMLProviderQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateSAMLProvider']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionCreateSAMLProviderQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=CreateSAMLProvider'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionCreateServiceLinkedRoleQueryOptions(
  options: Parameters<(typeof client)['#Action=CreateServiceLinkedRole']['get']>[0],
) {
  return {
    queryKey: getActionCreateServiceLinkedRoleQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=CreateServiceLinkedRole'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateServiceLinkedRole']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateServiceLinkedRole']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionCreateServiceLinkedRoleQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionCreateServiceLinkedRoleQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=CreateServiceLinkedRole'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionCreateServiceSpecificCredentialQueryOptions(
  options: Parameters<(typeof client)['#Action=CreateServiceSpecificCredential']['get']>[0],
) {
  return {
    queryKey: getActionCreateServiceSpecificCredentialQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=CreateServiceSpecificCredential'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateServiceSpecificCredential']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateServiceSpecificCredential']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionCreateServiceSpecificCredentialQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionCreateServiceSpecificCredentialQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=CreateServiceSpecificCredential'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateServiceSpecificCredential']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CreateServiceSpecificCredential']['post']>[0]
            options: Parameters<
              (typeof client)['#Action=CreateServiceSpecificCredential']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getActionCreateUserQueryOptions(
  options: Parameters<(typeof client)['#Action=CreateUser']['get']>[0],
) {
  return {
    queryKey: getActionCreateUserQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=CreateUser'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateUser']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateUser']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionCreateUserQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateUser']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionCreateUserQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=CreateUser'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionCreateVirtualMFADeviceQueryOptions(
  options: Parameters<(typeof client)['#Action=CreateVirtualMFADevice']['get']>[0],
) {
  return {
    queryKey: getActionCreateVirtualMFADeviceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=CreateVirtualMFADevice'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateVirtualMFADevice']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateVirtualMFADevice']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionCreateVirtualMFADeviceQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionCreateVirtualMFADeviceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=CreateVirtualMFADevice'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionDeactivateMFADeviceQueryOptions(
  options: Parameters<(typeof client)['#Action=DeactivateMFADevice']['get']>[0],
) {
  return {
    queryKey: getActionDeactivateMFADeviceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DeactivateMFADevice'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeactivateMFADevice']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeactivateMFADevice']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDeactivateMFADeviceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeactivateMFADevice']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDeactivateMFADeviceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DeactivateMFADevice'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionDeleteAccessKeyQueryOptions(
  options: Parameters<(typeof client)['#Action=DeleteAccessKey']['get']>[0],
) {
  return {
    queryKey: getActionDeleteAccessKeyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DeleteAccessKey'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteAccessKey']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteAccessKey']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDeleteAccessKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteAccessKey']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDeleteAccessKeyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DeleteAccessKey'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionDeleteAccountAliasQueryOptions(
  options: Parameters<(typeof client)['#Action=DeleteAccountAlias']['get']>[0],
) {
  return {
    queryKey: getActionDeleteAccountAliasQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DeleteAccountAlias'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteAccountAlias']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteAccountAlias']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDeleteAccountAliasQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteAccountAlias']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDeleteAccountAliasQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DeleteAccountAlias'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionDeleteAccountPasswordPolicyQueryOptions(
  options: Parameters<(typeof client)['#Action=DeleteAccountPasswordPolicy']['get']>[0],
) {
  return {
    queryKey: getActionDeleteAccountPasswordPolicyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DeleteAccountPasswordPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteAccountPasswordPolicy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteAccountPasswordPolicy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDeleteAccountPasswordPolicyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionDeleteAccountPasswordPolicyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DeleteAccountPasswordPolicy'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionDeleteGroupQueryOptions(
  options: Parameters<(typeof client)['#Action=DeleteGroup']['get']>[0],
) {
  return {
    queryKey: getActionDeleteGroupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DeleteGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteGroup']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDeleteGroupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDeleteGroupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DeleteGroup'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionDeleteGroupPolicyQueryOptions(
  options: Parameters<(typeof client)['#Action=DeleteGroupPolicy']['get']>[0],
) {
  return {
    queryKey: getActionDeleteGroupPolicyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DeleteGroupPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteGroupPolicy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteGroupPolicy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDeleteGroupPolicyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteGroupPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDeleteGroupPolicyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DeleteGroupPolicy'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionDeleteInstanceProfileQueryOptions(
  options: Parameters<(typeof client)['#Action=DeleteInstanceProfile']['get']>[0],
) {
  return {
    queryKey: getActionDeleteInstanceProfileQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DeleteInstanceProfile'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteInstanceProfile']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteInstanceProfile']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDeleteInstanceProfileQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionDeleteInstanceProfileQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DeleteInstanceProfile'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionDeleteLoginProfileQueryOptions(
  options: Parameters<(typeof client)['#Action=DeleteLoginProfile']['get']>[0],
) {
  return {
    queryKey: getActionDeleteLoginProfileQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DeleteLoginProfile'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteLoginProfile']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteLoginProfile']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDeleteLoginProfileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteLoginProfile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDeleteLoginProfileQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DeleteLoginProfile'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionDeleteOpenIDConnectProviderQueryOptions(
  options: Parameters<(typeof client)['#Action=DeleteOpenIDConnectProvider']['get']>[0],
) {
  return {
    queryKey: getActionDeleteOpenIDConnectProviderQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DeleteOpenIDConnectProvider'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteOpenIDConnectProvider']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteOpenIDConnectProvider']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDeleteOpenIDConnectProviderQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionDeleteOpenIDConnectProviderQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DeleteOpenIDConnectProvider'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionDeletePolicyQueryOptions(
  options: Parameters<(typeof client)['#Action=DeletePolicy']['get']>[0],
) {
  return {
    queryKey: getActionDeletePolicyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DeletePolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeletePolicy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeletePolicy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDeletePolicyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeletePolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDeletePolicyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DeletePolicy'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionDeletePolicyVersionQueryOptions(
  options: Parameters<(typeof client)['#Action=DeletePolicyVersion']['get']>[0],
) {
  return {
    queryKey: getActionDeletePolicyVersionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DeletePolicyVersion'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeletePolicyVersion']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeletePolicyVersion']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDeletePolicyVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeletePolicyVersion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDeletePolicyVersionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DeletePolicyVersion'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionDeleteRoleQueryOptions(
  options: Parameters<(typeof client)['#Action=DeleteRole']['get']>[0],
) {
  return {
    queryKey: getActionDeleteRoleQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DeleteRole'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteRole']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteRole']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDeleteRoleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteRole']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDeleteRoleQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DeleteRole'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionDeleteRolePermissionsBoundaryQueryOptions(
  options: Parameters<(typeof client)['#Action=DeleteRolePermissionsBoundary']['get']>[0],
) {
  return {
    queryKey: getActionDeleteRolePermissionsBoundaryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DeleteRolePermissionsBoundary'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteRolePermissionsBoundary']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteRolePermissionsBoundary']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDeleteRolePermissionsBoundaryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionDeleteRolePermissionsBoundaryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DeleteRolePermissionsBoundary'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionDeleteRolePolicyQueryOptions(
  options: Parameters<(typeof client)['#Action=DeleteRolePolicy']['get']>[0],
) {
  return {
    queryKey: getActionDeleteRolePolicyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DeleteRolePolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteRolePolicy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteRolePolicy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDeleteRolePolicyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteRolePolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDeleteRolePolicyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DeleteRolePolicy'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionDeleteSAMLProviderQueryOptions(
  options: Parameters<(typeof client)['#Action=DeleteSAMLProvider']['get']>[0],
) {
  return {
    queryKey: getActionDeleteSAMLProviderQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DeleteSAMLProvider'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteSAMLProvider']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteSAMLProvider']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDeleteSAMLProviderQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteSAMLProvider']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDeleteSAMLProviderQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DeleteSAMLProvider'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionDeleteSSHPublicKeyQueryOptions(
  options: Parameters<(typeof client)['#Action=DeleteSSHPublicKey']['get']>[0],
) {
  return {
    queryKey: getActionDeleteSSHPublicKeyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DeleteSSHPublicKey'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteSSHPublicKey']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteSSHPublicKey']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDeleteSSHPublicKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteSSHPublicKey']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDeleteSSHPublicKeyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DeleteSSHPublicKey'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionDeleteServerCertificateQueryOptions(
  options: Parameters<(typeof client)['#Action=DeleteServerCertificate']['get']>[0],
) {
  return {
    queryKey: getActionDeleteServerCertificateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DeleteServerCertificate'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteServerCertificate']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteServerCertificate']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDeleteServerCertificateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionDeleteServerCertificateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DeleteServerCertificate'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionDeleteServiceLinkedRoleQueryOptions(
  options: Parameters<(typeof client)['#Action=DeleteServiceLinkedRole']['get']>[0],
) {
  return {
    queryKey: getActionDeleteServiceLinkedRoleQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DeleteServiceLinkedRole'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteServiceLinkedRole']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteServiceLinkedRole']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDeleteServiceLinkedRoleQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionDeleteServiceLinkedRoleQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DeleteServiceLinkedRole'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionDeleteServiceSpecificCredentialQueryOptions(
  options: Parameters<(typeof client)['#Action=DeleteServiceSpecificCredential']['get']>[0],
) {
  return {
    queryKey: getActionDeleteServiceSpecificCredentialQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DeleteServiceSpecificCredential'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteServiceSpecificCredential']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteServiceSpecificCredential']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDeleteServiceSpecificCredentialQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionDeleteServiceSpecificCredentialQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DeleteServiceSpecificCredential'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteServiceSpecificCredential']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteServiceSpecificCredential']['post']>[0]
            options: Parameters<
              (typeof client)['#Action=DeleteServiceSpecificCredential']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getActionDeleteSigningCertificateQueryOptions(
  options: Parameters<(typeof client)['#Action=DeleteSigningCertificate']['get']>[0],
) {
  return {
    queryKey: getActionDeleteSigningCertificateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DeleteSigningCertificate'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteSigningCertificate']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteSigningCertificate']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDeleteSigningCertificateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionDeleteSigningCertificateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DeleteSigningCertificate'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionDeleteUserQueryOptions(
  options: Parameters<(typeof client)['#Action=DeleteUser']['get']>[0],
) {
  return {
    queryKey: getActionDeleteUserQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DeleteUser'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteUser']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteUser']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDeleteUserQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteUser']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDeleteUserQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DeleteUser'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionDeleteUserPermissionsBoundaryQueryOptions(
  options: Parameters<(typeof client)['#Action=DeleteUserPermissionsBoundary']['get']>[0],
) {
  return {
    queryKey: getActionDeleteUserPermissionsBoundaryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DeleteUserPermissionsBoundary'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteUserPermissionsBoundary']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteUserPermissionsBoundary']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDeleteUserPermissionsBoundaryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionDeleteUserPermissionsBoundaryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DeleteUserPermissionsBoundary'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionDeleteUserPolicyQueryOptions(
  options: Parameters<(typeof client)['#Action=DeleteUserPolicy']['get']>[0],
) {
  return {
    queryKey: getActionDeleteUserPolicyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DeleteUserPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteUserPolicy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteUserPolicy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDeleteUserPolicyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteUserPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDeleteUserPolicyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DeleteUserPolicy'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionDeleteVirtualMFADeviceQueryOptions(
  options: Parameters<(typeof client)['#Action=DeleteVirtualMFADevice']['get']>[0],
) {
  return {
    queryKey: getActionDeleteVirtualMFADeviceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DeleteVirtualMFADevice'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteVirtualMFADevice']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteVirtualMFADevice']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDeleteVirtualMFADeviceQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionDeleteVirtualMFADeviceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DeleteVirtualMFADevice'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionDetachGroupPolicyQueryOptions(
  options: Parameters<(typeof client)['#Action=DetachGroupPolicy']['get']>[0],
) {
  return {
    queryKey: getActionDetachGroupPolicyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DetachGroupPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DetachGroupPolicy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DetachGroupPolicy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDetachGroupPolicyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DetachGroupPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDetachGroupPolicyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DetachGroupPolicy'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionDetachRolePolicyQueryOptions(
  options: Parameters<(typeof client)['#Action=DetachRolePolicy']['get']>[0],
) {
  return {
    queryKey: getActionDetachRolePolicyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DetachRolePolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DetachRolePolicy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DetachRolePolicy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDetachRolePolicyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DetachRolePolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDetachRolePolicyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DetachRolePolicy'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionDetachUserPolicyQueryOptions(
  options: Parameters<(typeof client)['#Action=DetachUserPolicy']['get']>[0],
) {
  return {
    queryKey: getActionDetachUserPolicyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DetachUserPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DetachUserPolicy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DetachUserPolicy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDetachUserPolicyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DetachUserPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDetachUserPolicyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DetachUserPolicy'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionEnableMFADeviceQueryOptions(
  options: Parameters<(typeof client)['#Action=EnableMFADevice']['get']>[0],
) {
  return {
    queryKey: getActionEnableMFADeviceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=EnableMFADevice'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=EnableMFADevice']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=EnableMFADevice']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionEnableMFADeviceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=EnableMFADevice']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionEnableMFADeviceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=EnableMFADevice'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionGenerateCredentialReportQueryOptions(
  options: Parameters<(typeof client)['#Action=GenerateCredentialReport']['get']>[0],
) {
  return {
    queryKey: getActionGenerateCredentialReportQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=GenerateCredentialReport'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GenerateCredentialReport']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GenerateCredentialReport']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionGenerateCredentialReportQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionGenerateCredentialReportQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=GenerateCredentialReport'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionGenerateOrganizationsAccessReportQueryOptions(
  options: Parameters<(typeof client)['#Action=GenerateOrganizationsAccessReport']['get']>[0],
) {
  return {
    queryKey: getActionGenerateOrganizationsAccessReportQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=GenerateOrganizationsAccessReport'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=GenerateOrganizationsAccessReport']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=GenerateOrganizationsAccessReport']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getActionGenerateOrganizationsAccessReportQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionGenerateOrganizationsAccessReportQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=GenerateOrganizationsAccessReport'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=GenerateOrganizationsAccessReport']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#Action=GenerateOrganizationsAccessReport']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=GenerateOrganizationsAccessReport']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getActionGenerateServiceLastAccessedDetailsQueryOptions(
  options: Parameters<(typeof client)['#Action=GenerateServiceLastAccessedDetails']['get']>[0],
) {
  return {
    queryKey: getActionGenerateServiceLastAccessedDetailsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=GenerateServiceLastAccessedDetails'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=GenerateServiceLastAccessedDetails']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=GenerateServiceLastAccessedDetails']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getActionGenerateServiceLastAccessedDetailsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionGenerateServiceLastAccessedDetailsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=GenerateServiceLastAccessedDetails'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=GenerateServiceLastAccessedDetails']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#Action=GenerateServiceLastAccessedDetails']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=GenerateServiceLastAccessedDetails']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getActionGetAccessKeyLastUsedQueryOptions(
  options: Parameters<(typeof client)['#Action=GetAccessKeyLastUsed']['get']>[0],
) {
  return {
    queryKey: getActionGetAccessKeyLastUsedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=GetAccessKeyLastUsed'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetAccessKeyLastUsed']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetAccessKeyLastUsed']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionGetAccessKeyLastUsedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetAccessKeyLastUsed']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionGetAccessKeyLastUsedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=GetAccessKeyLastUsed'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionGetAccountAuthorizationDetailsQueryOptions(
  options: Parameters<(typeof client)['#Action=GetAccountAuthorizationDetails']['get']>[0],
) {
  return {
    queryKey: getActionGetAccountAuthorizationDetailsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=GetAccountAuthorizationDetails'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetAccountAuthorizationDetails']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetAccountAuthorizationDetails']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionGetAccountAuthorizationDetailsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionGetAccountAuthorizationDetailsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=GetAccountAuthorizationDetails'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetAccountAuthorizationDetails']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=GetAccountAuthorizationDetails']['post']>[0]
            options: Parameters<
              (typeof client)['#Action=GetAccountAuthorizationDetails']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getActionGetAccountPasswordPolicyQueryOptions(
  options: Parameters<(typeof client)['#Action=GetAccountPasswordPolicy']['get']>[0],
) {
  return {
    queryKey: getActionGetAccountPasswordPolicyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=GetAccountPasswordPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetAccountPasswordPolicy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetAccountPasswordPolicy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionGetAccountPasswordPolicyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionGetAccountPasswordPolicyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=GetAccountPasswordPolicy'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionGetAccountSummaryQueryOptions(
  options: Parameters<(typeof client)['#Action=GetAccountSummary']['get']>[0],
) {
  return {
    queryKey: getActionGetAccountSummaryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=GetAccountSummary'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetAccountSummary']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetAccountSummary']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionGetAccountSummaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetAccountSummary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionGetAccountSummaryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=GetAccountSummary'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionGetContextKeysForCustomPolicyQueryOptions(
  options: Parameters<(typeof client)['#Action=GetContextKeysForCustomPolicy']['get']>[0],
) {
  return {
    queryKey: getActionGetContextKeysForCustomPolicyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=GetContextKeysForCustomPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetContextKeysForCustomPolicy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetContextKeysForCustomPolicy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionGetContextKeysForCustomPolicyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionGetContextKeysForCustomPolicyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=GetContextKeysForCustomPolicy'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionGetContextKeysForPrincipalPolicyQueryOptions(
  options: Parameters<(typeof client)['#Action=GetContextKeysForPrincipalPolicy']['get']>[0],
) {
  return {
    queryKey: getActionGetContextKeysForPrincipalPolicyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=GetContextKeysForPrincipalPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetContextKeysForPrincipalPolicy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetContextKeysForPrincipalPolicy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionGetContextKeysForPrincipalPolicyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionGetContextKeysForPrincipalPolicyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=GetContextKeysForPrincipalPolicy'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=GetContextKeysForPrincipalPolicy']['post']>
            >,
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
        { mutationFn?: unknown }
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

export function getActionGetCredentialReportQueryOptions(
  options: Parameters<(typeof client)['#Action=GetCredentialReport']['get']>[0],
) {
  return {
    queryKey: getActionGetCredentialReportQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=GetCredentialReport'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetCredentialReport']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetCredentialReport']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionGetCredentialReportQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetCredentialReport']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionGetCredentialReportQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=GetCredentialReport'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionGetGroupQueryOptions(
  options: Parameters<(typeof client)['#Action=GetGroup']['get']>[0],
) {
  return {
    queryKey: getActionGetGroupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=GetGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetGroup']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionGetGroupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionGetGroupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=GetGroup'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionGetGroupPolicyQueryOptions(
  options: Parameters<(typeof client)['#Action=GetGroupPolicy']['get']>[0],
) {
  return {
    queryKey: getActionGetGroupPolicyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=GetGroupPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetGroupPolicy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetGroupPolicy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionGetGroupPolicyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetGroupPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionGetGroupPolicyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=GetGroupPolicy'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionGetInstanceProfileQueryOptions(
  options: Parameters<(typeof client)['#Action=GetInstanceProfile']['get']>[0],
) {
  return {
    queryKey: getActionGetInstanceProfileQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=GetInstanceProfile'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetInstanceProfile']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetInstanceProfile']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionGetInstanceProfileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetInstanceProfile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionGetInstanceProfileQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=GetInstanceProfile'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionGetLoginProfileQueryOptions(
  options: Parameters<(typeof client)['#Action=GetLoginProfile']['get']>[0],
) {
  return {
    queryKey: getActionGetLoginProfileQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=GetLoginProfile'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetLoginProfile']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetLoginProfile']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionGetLoginProfileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetLoginProfile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionGetLoginProfileQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=GetLoginProfile'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionGetMFADeviceQueryOptions(
  options: Parameters<(typeof client)['#Action=GetMFADevice']['get']>[0],
) {
  return {
    queryKey: getActionGetMFADeviceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=GetMFADevice'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetMFADevice']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetMFADevice']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionGetMFADeviceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetMFADevice']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionGetMFADeviceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=GetMFADevice'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionGetOpenIDConnectProviderQueryOptions(
  options: Parameters<(typeof client)['#Action=GetOpenIDConnectProvider']['get']>[0],
) {
  return {
    queryKey: getActionGetOpenIDConnectProviderQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=GetOpenIDConnectProvider'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetOpenIDConnectProvider']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetOpenIDConnectProvider']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionGetOpenIDConnectProviderQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionGetOpenIDConnectProviderQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=GetOpenIDConnectProvider'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionGetOrganizationsAccessReportQueryOptions(
  options: Parameters<(typeof client)['#Action=GetOrganizationsAccessReport']['get']>[0],
) {
  return {
    queryKey: getActionGetOrganizationsAccessReportQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=GetOrganizationsAccessReport'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetOrganizationsAccessReport']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetOrganizationsAccessReport']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionGetOrganizationsAccessReportQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionGetOrganizationsAccessReportQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=GetOrganizationsAccessReport'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionGetPolicyQueryOptions(
  options: Parameters<(typeof client)['#Action=GetPolicy']['get']>[0],
) {
  return {
    queryKey: getActionGetPolicyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=GetPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetPolicy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetPolicy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionGetPolicyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionGetPolicyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=GetPolicy'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionGetPolicyVersionQueryOptions(
  options: Parameters<(typeof client)['#Action=GetPolicyVersion']['get']>[0],
) {
  return {
    queryKey: getActionGetPolicyVersionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=GetPolicyVersion'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetPolicyVersion']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetPolicyVersion']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionGetPolicyVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetPolicyVersion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionGetPolicyVersionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=GetPolicyVersion'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionGetRoleQueryOptions(
  options: Parameters<(typeof client)['#Action=GetRole']['get']>[0],
) {
  return {
    queryKey: getActionGetRoleQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=GetRole'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetRole']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetRole']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionGetRoleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetRole']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionGetRoleQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=GetRole'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionGetRolePolicyQueryOptions(
  options: Parameters<(typeof client)['#Action=GetRolePolicy']['get']>[0],
) {
  return {
    queryKey: getActionGetRolePolicyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=GetRolePolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetRolePolicy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetRolePolicy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionGetRolePolicyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetRolePolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionGetRolePolicyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=GetRolePolicy'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionGetSAMLProviderQueryOptions(
  options: Parameters<(typeof client)['#Action=GetSAMLProvider']['get']>[0],
) {
  return {
    queryKey: getActionGetSAMLProviderQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=GetSAMLProvider'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetSAMLProvider']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetSAMLProvider']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionGetSAMLProviderQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetSAMLProvider']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionGetSAMLProviderQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=GetSAMLProvider'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionGetSSHPublicKeyQueryOptions(
  options: Parameters<(typeof client)['#Action=GetSSHPublicKey']['get']>[0],
) {
  return {
    queryKey: getActionGetSSHPublicKeyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=GetSSHPublicKey'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetSSHPublicKey']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetSSHPublicKey']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionGetSSHPublicKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetSSHPublicKey']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionGetSSHPublicKeyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=GetSSHPublicKey'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionGetServerCertificateQueryOptions(
  options: Parameters<(typeof client)['#Action=GetServerCertificate']['get']>[0],
) {
  return {
    queryKey: getActionGetServerCertificateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=GetServerCertificate'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetServerCertificate']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetServerCertificate']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionGetServerCertificateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetServerCertificate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionGetServerCertificateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=GetServerCertificate'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionGetServiceLastAccessedDetailsQueryOptions(
  options: Parameters<(typeof client)['#Action=GetServiceLastAccessedDetails']['get']>[0],
) {
  return {
    queryKey: getActionGetServiceLastAccessedDetailsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=GetServiceLastAccessedDetails'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetServiceLastAccessedDetails']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetServiceLastAccessedDetails']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionGetServiceLastAccessedDetailsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionGetServiceLastAccessedDetailsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=GetServiceLastAccessedDetails'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionGetServiceLastAccessedDetailsWithEntitiesQueryOptions(
  options: Parameters<
    (typeof client)['#Action=GetServiceLastAccessedDetailsWithEntities']['get']
  >[0],
) {
  return {
    queryKey: getActionGetServiceLastAccessedDetailsWithEntitiesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=GetServiceLastAccessedDetailsWithEntities'].get(
        { ...options, fetch: { ...options.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#Action=GetServiceLastAccessedDetailsWithEntities']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#Action=GetServiceLastAccessedDetailsWithEntities']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getActionGetServiceLastAccessedDetailsWithEntitiesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionGetServiceLastAccessedDetailsWithEntitiesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client[
          '#Action=GetServiceLastAccessedDetailsWithEntities'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#Action=GetServiceLastAccessedDetailsWithEntities']['post']
              >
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
        { mutationFn?: unknown }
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

export function getActionGetServiceLinkedRoleDeletionStatusQueryOptions(
  options: Parameters<(typeof client)['#Action=GetServiceLinkedRoleDeletionStatus']['get']>[0],
) {
  return {
    queryKey: getActionGetServiceLinkedRoleDeletionStatusQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=GetServiceLinkedRoleDeletionStatus'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=GetServiceLinkedRoleDeletionStatus']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=GetServiceLinkedRoleDeletionStatus']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getActionGetServiceLinkedRoleDeletionStatusQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionGetServiceLinkedRoleDeletionStatusQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=GetServiceLinkedRoleDeletionStatus'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=GetServiceLinkedRoleDeletionStatus']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#Action=GetServiceLinkedRoleDeletionStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=GetServiceLinkedRoleDeletionStatus']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getActionGetUserQueryOptions(
  options: Parameters<(typeof client)['#Action=GetUser']['get']>[0],
) {
  return {
    queryKey: getActionGetUserQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=GetUser'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetUser']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetUser']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionGetUserQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetUser']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionGetUserQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=GetUser'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionGetUserPolicyQueryOptions(
  options: Parameters<(typeof client)['#Action=GetUserPolicy']['get']>[0],
) {
  return {
    queryKey: getActionGetUserPolicyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=GetUserPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetUserPolicy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetUserPolicy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionGetUserPolicyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetUserPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionGetUserPolicyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=GetUserPolicy'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionListAccessKeysQueryOptions(
  options: Parameters<(typeof client)['#Action=ListAccessKeys']['get']>[0],
) {
  return {
    queryKey: getActionListAccessKeysQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ListAccessKeys'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListAccessKeys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListAccessKeys']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionListAccessKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListAccessKeys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionListAccessKeysQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ListAccessKeys'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionListAccountAliasesQueryOptions(
  options: Parameters<(typeof client)['#Action=ListAccountAliases']['get']>[0],
) {
  return {
    queryKey: getActionListAccountAliasesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ListAccountAliases'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListAccountAliases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListAccountAliases']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionListAccountAliasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListAccountAliases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionListAccountAliasesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ListAccountAliases'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionListAttachedGroupPoliciesQueryOptions(
  options: Parameters<(typeof client)['#Action=ListAttachedGroupPolicies']['get']>[0],
) {
  return {
    queryKey: getActionListAttachedGroupPoliciesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ListAttachedGroupPolicies'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListAttachedGroupPolicies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListAttachedGroupPolicies']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionListAttachedGroupPoliciesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionListAttachedGroupPoliciesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ListAttachedGroupPolicies'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionListAttachedRolePoliciesQueryOptions(
  options: Parameters<(typeof client)['#Action=ListAttachedRolePolicies']['get']>[0],
) {
  return {
    queryKey: getActionListAttachedRolePoliciesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ListAttachedRolePolicies'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListAttachedRolePolicies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListAttachedRolePolicies']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionListAttachedRolePoliciesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionListAttachedRolePoliciesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ListAttachedRolePolicies'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionListAttachedUserPoliciesQueryOptions(
  options: Parameters<(typeof client)['#Action=ListAttachedUserPolicies']['get']>[0],
) {
  return {
    queryKey: getActionListAttachedUserPoliciesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ListAttachedUserPolicies'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListAttachedUserPolicies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListAttachedUserPolicies']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionListAttachedUserPoliciesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionListAttachedUserPoliciesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ListAttachedUserPolicies'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionListEntitiesForPolicyQueryOptions(
  options: Parameters<(typeof client)['#Action=ListEntitiesForPolicy']['get']>[0],
) {
  return {
    queryKey: getActionListEntitiesForPolicyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ListEntitiesForPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListEntitiesForPolicy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListEntitiesForPolicy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionListEntitiesForPolicyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionListEntitiesForPolicyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ListEntitiesForPolicy'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionListGroupPoliciesQueryOptions(
  options: Parameters<(typeof client)['#Action=ListGroupPolicies']['get']>[0],
) {
  return {
    queryKey: getActionListGroupPoliciesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ListGroupPolicies'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListGroupPolicies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListGroupPolicies']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionListGroupPoliciesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListGroupPolicies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionListGroupPoliciesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ListGroupPolicies'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionListGroupsQueryOptions(
  options: Parameters<(typeof client)['#Action=ListGroups']['get']>[0],
) {
  return {
    queryKey: getActionListGroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ListGroups'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListGroups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListGroups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionListGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListGroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionListGroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ListGroups'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionListGroupsForUserQueryOptions(
  options: Parameters<(typeof client)['#Action=ListGroupsForUser']['get']>[0],
) {
  return {
    queryKey: getActionListGroupsForUserQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ListGroupsForUser'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListGroupsForUser']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListGroupsForUser']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionListGroupsForUserQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListGroupsForUser']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionListGroupsForUserQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ListGroupsForUser'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionListInstanceProfileTagsQueryOptions(
  options: Parameters<(typeof client)['#Action=ListInstanceProfileTags']['get']>[0],
) {
  return {
    queryKey: getActionListInstanceProfileTagsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ListInstanceProfileTags'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListInstanceProfileTags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListInstanceProfileTags']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionListInstanceProfileTagsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionListInstanceProfileTagsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ListInstanceProfileTags'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionListInstanceProfilesQueryOptions(
  options: Parameters<(typeof client)['#Action=ListInstanceProfiles']['get']>[0],
) {
  return {
    queryKey: getActionListInstanceProfilesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ListInstanceProfiles'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListInstanceProfiles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListInstanceProfiles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionListInstanceProfilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListInstanceProfiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionListInstanceProfilesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ListInstanceProfiles'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionListInstanceProfilesForRoleQueryOptions(
  options: Parameters<(typeof client)['#Action=ListInstanceProfilesForRole']['get']>[0],
) {
  return {
    queryKey: getActionListInstanceProfilesForRoleQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ListInstanceProfilesForRole'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListInstanceProfilesForRole']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListInstanceProfilesForRole']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionListInstanceProfilesForRoleQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionListInstanceProfilesForRoleQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ListInstanceProfilesForRole'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionListMFADeviceTagsQueryOptions(
  options: Parameters<(typeof client)['#Action=ListMFADeviceTags']['get']>[0],
) {
  return {
    queryKey: getActionListMFADeviceTagsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ListMFADeviceTags'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListMFADeviceTags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListMFADeviceTags']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionListMFADeviceTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListMFADeviceTags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionListMFADeviceTagsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ListMFADeviceTags'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionListMFADevicesQueryOptions(
  options: Parameters<(typeof client)['#Action=ListMFADevices']['get']>[0],
) {
  return {
    queryKey: getActionListMFADevicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ListMFADevices'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListMFADevices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListMFADevices']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionListMFADevicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListMFADevices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionListMFADevicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ListMFADevices'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionListOpenIDConnectProviderTagsQueryOptions(
  options: Parameters<(typeof client)['#Action=ListOpenIDConnectProviderTags']['get']>[0],
) {
  return {
    queryKey: getActionListOpenIDConnectProviderTagsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ListOpenIDConnectProviderTags'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListOpenIDConnectProviderTags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListOpenIDConnectProviderTags']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionListOpenIDConnectProviderTagsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionListOpenIDConnectProviderTagsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ListOpenIDConnectProviderTags'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionListOpenIDConnectProvidersQueryOptions(
  options: Parameters<(typeof client)['#Action=ListOpenIDConnectProviders']['get']>[0],
) {
  return {
    queryKey: getActionListOpenIDConnectProvidersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ListOpenIDConnectProviders'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListOpenIDConnectProviders']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListOpenIDConnectProviders']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionListOpenIDConnectProvidersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionListOpenIDConnectProvidersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ListOpenIDConnectProviders'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionListPoliciesQueryOptions(
  options: Parameters<(typeof client)['#Action=ListPolicies']['get']>[0],
) {
  return {
    queryKey: getActionListPoliciesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ListPolicies'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListPolicies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListPolicies']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionListPoliciesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListPolicies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionListPoliciesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ListPolicies'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionListPoliciesGrantingServiceAccessQueryOptions(
  options: Parameters<(typeof client)['#Action=ListPoliciesGrantingServiceAccess']['get']>[0],
) {
  return {
    queryKey: getActionListPoliciesGrantingServiceAccessQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ListPoliciesGrantingServiceAccess'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=ListPoliciesGrantingServiceAccess']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=ListPoliciesGrantingServiceAccess']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getActionListPoliciesGrantingServiceAccessQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionListPoliciesGrantingServiceAccessQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ListPoliciesGrantingServiceAccess'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=ListPoliciesGrantingServiceAccess']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#Action=ListPoliciesGrantingServiceAccess']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=ListPoliciesGrantingServiceAccess']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getActionListPolicyTagsQueryOptions(
  options: Parameters<(typeof client)['#Action=ListPolicyTags']['get']>[0],
) {
  return {
    queryKey: getActionListPolicyTagsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ListPolicyTags'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListPolicyTags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListPolicyTags']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionListPolicyTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListPolicyTags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionListPolicyTagsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ListPolicyTags'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionListPolicyVersionsQueryOptions(
  options: Parameters<(typeof client)['#Action=ListPolicyVersions']['get']>[0],
) {
  return {
    queryKey: getActionListPolicyVersionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ListPolicyVersions'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListPolicyVersions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListPolicyVersions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionListPolicyVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListPolicyVersions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionListPolicyVersionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ListPolicyVersions'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionListRolePoliciesQueryOptions(
  options: Parameters<(typeof client)['#Action=ListRolePolicies']['get']>[0],
) {
  return {
    queryKey: getActionListRolePoliciesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ListRolePolicies'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListRolePolicies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListRolePolicies']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionListRolePoliciesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListRolePolicies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionListRolePoliciesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ListRolePolicies'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionListRoleTagsQueryOptions(
  options: Parameters<(typeof client)['#Action=ListRoleTags']['get']>[0],
) {
  return {
    queryKey: getActionListRoleTagsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ListRoleTags'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListRoleTags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListRoleTags']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionListRoleTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListRoleTags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionListRoleTagsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ListRoleTags'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionListRolesQueryOptions(
  options: Parameters<(typeof client)['#Action=ListRoles']['get']>[0],
) {
  return {
    queryKey: getActionListRolesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ListRoles'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListRoles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListRoles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionListRolesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListRoles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionListRolesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ListRoles'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionListSAMLProviderTagsQueryOptions(
  options: Parameters<(typeof client)['#Action=ListSAMLProviderTags']['get']>[0],
) {
  return {
    queryKey: getActionListSAMLProviderTagsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ListSAMLProviderTags'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListSAMLProviderTags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListSAMLProviderTags']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionListSAMLProviderTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListSAMLProviderTags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionListSAMLProviderTagsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ListSAMLProviderTags'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionListSAMLProvidersQueryOptions(
  options: Parameters<(typeof client)['#Action=ListSAMLProviders']['get']>[0],
) {
  return {
    queryKey: getActionListSAMLProvidersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ListSAMLProviders'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListSAMLProviders']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListSAMLProviders']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionListSAMLProvidersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListSAMLProviders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionListSAMLProvidersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ListSAMLProviders'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionListSSHPublicKeysQueryOptions(
  options: Parameters<(typeof client)['#Action=ListSSHPublicKeys']['get']>[0],
) {
  return {
    queryKey: getActionListSSHPublicKeysQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ListSSHPublicKeys'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListSSHPublicKeys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListSSHPublicKeys']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionListSSHPublicKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListSSHPublicKeys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionListSSHPublicKeysQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ListSSHPublicKeys'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionListServerCertificateTagsQueryOptions(
  options: Parameters<(typeof client)['#Action=ListServerCertificateTags']['get']>[0],
) {
  return {
    queryKey: getActionListServerCertificateTagsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ListServerCertificateTags'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListServerCertificateTags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListServerCertificateTags']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionListServerCertificateTagsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionListServerCertificateTagsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ListServerCertificateTags'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionListServerCertificatesQueryOptions(
  options: Parameters<(typeof client)['#Action=ListServerCertificates']['get']>[0],
) {
  return {
    queryKey: getActionListServerCertificatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ListServerCertificates'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListServerCertificates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListServerCertificates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionListServerCertificatesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionListServerCertificatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ListServerCertificates'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionListServiceSpecificCredentialsQueryOptions(
  options: Parameters<(typeof client)['#Action=ListServiceSpecificCredentials']['get']>[0],
) {
  return {
    queryKey: getActionListServiceSpecificCredentialsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ListServiceSpecificCredentials'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListServiceSpecificCredentials']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListServiceSpecificCredentials']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionListServiceSpecificCredentialsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionListServiceSpecificCredentialsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ListServiceSpecificCredentials'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListServiceSpecificCredentials']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ListServiceSpecificCredentials']['post']>[0]
            options: Parameters<
              (typeof client)['#Action=ListServiceSpecificCredentials']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getActionListSigningCertificatesQueryOptions(
  options: Parameters<(typeof client)['#Action=ListSigningCertificates']['get']>[0],
) {
  return {
    queryKey: getActionListSigningCertificatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ListSigningCertificates'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListSigningCertificates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListSigningCertificates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionListSigningCertificatesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionListSigningCertificatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ListSigningCertificates'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionListUserPoliciesQueryOptions(
  options: Parameters<(typeof client)['#Action=ListUserPolicies']['get']>[0],
) {
  return {
    queryKey: getActionListUserPoliciesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ListUserPolicies'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListUserPolicies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListUserPolicies']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionListUserPoliciesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListUserPolicies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionListUserPoliciesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ListUserPolicies'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionListUserTagsQueryOptions(
  options: Parameters<(typeof client)['#Action=ListUserTags']['get']>[0],
) {
  return {
    queryKey: getActionListUserTagsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ListUserTags'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListUserTags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListUserTags']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionListUserTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListUserTags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionListUserTagsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ListUserTags'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionListUsersQueryOptions(
  options: Parameters<(typeof client)['#Action=ListUsers']['get']>[0],
) {
  return {
    queryKey: getActionListUsersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ListUsers'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListUsers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListUsers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionListUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListUsers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionListUsersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ListUsers'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionListVirtualMFADevicesQueryOptions(
  options: Parameters<(typeof client)['#Action=ListVirtualMFADevices']['get']>[0],
) {
  return {
    queryKey: getActionListVirtualMFADevicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ListVirtualMFADevices'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListVirtualMFADevices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListVirtualMFADevices']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionListVirtualMFADevicesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionListVirtualMFADevicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ListVirtualMFADevices'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionPutGroupPolicyQueryOptions(
  options: Parameters<(typeof client)['#Action=PutGroupPolicy']['get']>[0],
) {
  return {
    queryKey: getActionPutGroupPolicyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=PutGroupPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PutGroupPolicy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PutGroupPolicy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionPutGroupPolicyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PutGroupPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionPutGroupPolicyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=PutGroupPolicy'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionPutRolePermissionsBoundaryQueryOptions(
  options: Parameters<(typeof client)['#Action=PutRolePermissionsBoundary']['get']>[0],
) {
  return {
    queryKey: getActionPutRolePermissionsBoundaryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=PutRolePermissionsBoundary'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PutRolePermissionsBoundary']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PutRolePermissionsBoundary']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionPutRolePermissionsBoundaryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionPutRolePermissionsBoundaryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=PutRolePermissionsBoundary'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionPutRolePolicyQueryOptions(
  options: Parameters<(typeof client)['#Action=PutRolePolicy']['get']>[0],
) {
  return {
    queryKey: getActionPutRolePolicyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=PutRolePolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PutRolePolicy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PutRolePolicy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionPutRolePolicyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PutRolePolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionPutRolePolicyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=PutRolePolicy'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionPutUserPermissionsBoundaryQueryOptions(
  options: Parameters<(typeof client)['#Action=PutUserPermissionsBoundary']['get']>[0],
) {
  return {
    queryKey: getActionPutUserPermissionsBoundaryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=PutUserPermissionsBoundary'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PutUserPermissionsBoundary']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PutUserPermissionsBoundary']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionPutUserPermissionsBoundaryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionPutUserPermissionsBoundaryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=PutUserPermissionsBoundary'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionPutUserPolicyQueryOptions(
  options: Parameters<(typeof client)['#Action=PutUserPolicy']['get']>[0],
) {
  return {
    queryKey: getActionPutUserPolicyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=PutUserPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PutUserPolicy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PutUserPolicy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionPutUserPolicyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PutUserPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionPutUserPolicyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=PutUserPolicy'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionRemoveClientIDFromOpenIDConnectProviderQueryOptions(
  options: Parameters<(typeof client)['#Action=RemoveClientIDFromOpenIDConnectProvider']['get']>[0],
) {
  return {
    queryKey: getActionRemoveClientIDFromOpenIDConnectProviderQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=RemoveClientIDFromOpenIDConnectProvider'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=RemoveClientIDFromOpenIDConnectProvider']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=RemoveClientIDFromOpenIDConnectProvider']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getActionRemoveClientIDFromOpenIDConnectProviderQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionRemoveClientIDFromOpenIDConnectProviderQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=RemoveClientIDFromOpenIDConnectProvider'].get(
          { ...clientOptions, fetch: { ...clientOptions.fetch, signal } },
        )
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionRemoveRoleFromInstanceProfileQueryOptions(
  options: Parameters<(typeof client)['#Action=RemoveRoleFromInstanceProfile']['get']>[0],
) {
  return {
    queryKey: getActionRemoveRoleFromInstanceProfileQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=RemoveRoleFromInstanceProfile'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RemoveRoleFromInstanceProfile']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RemoveRoleFromInstanceProfile']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionRemoveRoleFromInstanceProfileQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionRemoveRoleFromInstanceProfileQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=RemoveRoleFromInstanceProfile'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionRemoveUserFromGroupQueryOptions(
  options: Parameters<(typeof client)['#Action=RemoveUserFromGroup']['get']>[0],
) {
  return {
    queryKey: getActionRemoveUserFromGroupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=RemoveUserFromGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RemoveUserFromGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RemoveUserFromGroup']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionRemoveUserFromGroupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RemoveUserFromGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionRemoveUserFromGroupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=RemoveUserFromGroup'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionResetServiceSpecificCredentialQueryOptions(
  options: Parameters<(typeof client)['#Action=ResetServiceSpecificCredential']['get']>[0],
) {
  return {
    queryKey: getActionResetServiceSpecificCredentialQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ResetServiceSpecificCredential'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ResetServiceSpecificCredential']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ResetServiceSpecificCredential']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionResetServiceSpecificCredentialQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionResetServiceSpecificCredentialQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ResetServiceSpecificCredential'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ResetServiceSpecificCredential']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ResetServiceSpecificCredential']['post']>[0]
            options: Parameters<
              (typeof client)['#Action=ResetServiceSpecificCredential']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getActionResyncMFADeviceQueryOptions(
  options: Parameters<(typeof client)['#Action=ResyncMFADevice']['get']>[0],
) {
  return {
    queryKey: getActionResyncMFADeviceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ResyncMFADevice'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ResyncMFADevice']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ResyncMFADevice']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionResyncMFADeviceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ResyncMFADevice']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionResyncMFADeviceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ResyncMFADevice'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionSetDefaultPolicyVersionQueryOptions(
  options: Parameters<(typeof client)['#Action=SetDefaultPolicyVersion']['get']>[0],
) {
  return {
    queryKey: getActionSetDefaultPolicyVersionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=SetDefaultPolicyVersion'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=SetDefaultPolicyVersion']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=SetDefaultPolicyVersion']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionSetDefaultPolicyVersionQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionSetDefaultPolicyVersionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=SetDefaultPolicyVersion'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionSetSecurityTokenServicePreferencesQueryOptions(
  options: Parameters<(typeof client)['#Action=SetSecurityTokenServicePreferences']['get']>[0],
) {
  return {
    queryKey: getActionSetSecurityTokenServicePreferencesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=SetSecurityTokenServicePreferences'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=SetSecurityTokenServicePreferences']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=SetSecurityTokenServicePreferences']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getActionSetSecurityTokenServicePreferencesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionSetSecurityTokenServicePreferencesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=SetSecurityTokenServicePreferences'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=SetSecurityTokenServicePreferences']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#Action=SetSecurityTokenServicePreferences']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=SetSecurityTokenServicePreferences']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getActionSimulateCustomPolicyQueryOptions(
  options: Parameters<(typeof client)['#Action=SimulateCustomPolicy']['get']>[0],
) {
  return {
    queryKey: getActionSimulateCustomPolicyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=SimulateCustomPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=SimulateCustomPolicy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=SimulateCustomPolicy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionSimulateCustomPolicyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SimulateCustomPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionSimulateCustomPolicyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=SimulateCustomPolicy'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionSimulatePrincipalPolicyQueryOptions(
  options: Parameters<(typeof client)['#Action=SimulatePrincipalPolicy']['get']>[0],
) {
  return {
    queryKey: getActionSimulatePrincipalPolicyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=SimulatePrincipalPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=SimulatePrincipalPolicy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=SimulatePrincipalPolicy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionSimulatePrincipalPolicyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionSimulatePrincipalPolicyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=SimulatePrincipalPolicy'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionTagInstanceProfileQueryOptions(
  options: Parameters<(typeof client)['#Action=TagInstanceProfile']['get']>[0],
) {
  return {
    queryKey: getActionTagInstanceProfileQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=TagInstanceProfile'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=TagInstanceProfile']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=TagInstanceProfile']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionTagInstanceProfileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=TagInstanceProfile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionTagInstanceProfileQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=TagInstanceProfile'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionTagMFADeviceQueryOptions(
  options: Parameters<(typeof client)['#Action=TagMFADevice']['get']>[0],
) {
  return {
    queryKey: getActionTagMFADeviceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=TagMFADevice'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=TagMFADevice']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=TagMFADevice']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionTagMFADeviceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=TagMFADevice']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionTagMFADeviceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=TagMFADevice'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionTagOpenIDConnectProviderQueryOptions(
  options: Parameters<(typeof client)['#Action=TagOpenIDConnectProvider']['get']>[0],
) {
  return {
    queryKey: getActionTagOpenIDConnectProviderQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=TagOpenIDConnectProvider'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=TagOpenIDConnectProvider']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=TagOpenIDConnectProvider']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionTagOpenIDConnectProviderQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionTagOpenIDConnectProviderQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=TagOpenIDConnectProvider'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionTagPolicyQueryOptions(
  options: Parameters<(typeof client)['#Action=TagPolicy']['get']>[0],
) {
  return {
    queryKey: getActionTagPolicyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=TagPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=TagPolicy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=TagPolicy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionTagPolicyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=TagPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionTagPolicyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=TagPolicy'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionTagRoleQueryOptions(
  options: Parameters<(typeof client)['#Action=TagRole']['get']>[0],
) {
  return {
    queryKey: getActionTagRoleQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=TagRole'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=TagRole']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=TagRole']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionTagRoleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=TagRole']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionTagRoleQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=TagRole'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionTagSAMLProviderQueryOptions(
  options: Parameters<(typeof client)['#Action=TagSAMLProvider']['get']>[0],
) {
  return {
    queryKey: getActionTagSAMLProviderQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=TagSAMLProvider'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=TagSAMLProvider']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=TagSAMLProvider']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionTagSAMLProviderQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=TagSAMLProvider']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionTagSAMLProviderQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=TagSAMLProvider'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionTagServerCertificateQueryOptions(
  options: Parameters<(typeof client)['#Action=TagServerCertificate']['get']>[0],
) {
  return {
    queryKey: getActionTagServerCertificateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=TagServerCertificate'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=TagServerCertificate']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=TagServerCertificate']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionTagServerCertificateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=TagServerCertificate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionTagServerCertificateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=TagServerCertificate'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionTagUserQueryOptions(
  options: Parameters<(typeof client)['#Action=TagUser']['get']>[0],
) {
  return {
    queryKey: getActionTagUserQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=TagUser'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=TagUser']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=TagUser']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionTagUserQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=TagUser']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionTagUserQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=TagUser'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionUntagInstanceProfileQueryOptions(
  options: Parameters<(typeof client)['#Action=UntagInstanceProfile']['get']>[0],
) {
  return {
    queryKey: getActionUntagInstanceProfileQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=UntagInstanceProfile'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UntagInstanceProfile']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UntagInstanceProfile']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionUntagInstanceProfileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UntagInstanceProfile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionUntagInstanceProfileQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=UntagInstanceProfile'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionUntagMFADeviceQueryOptions(
  options: Parameters<(typeof client)['#Action=UntagMFADevice']['get']>[0],
) {
  return {
    queryKey: getActionUntagMFADeviceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=UntagMFADevice'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UntagMFADevice']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UntagMFADevice']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionUntagMFADeviceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UntagMFADevice']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionUntagMFADeviceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=UntagMFADevice'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionUntagOpenIDConnectProviderQueryOptions(
  options: Parameters<(typeof client)['#Action=UntagOpenIDConnectProvider']['get']>[0],
) {
  return {
    queryKey: getActionUntagOpenIDConnectProviderQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=UntagOpenIDConnectProvider'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UntagOpenIDConnectProvider']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UntagOpenIDConnectProvider']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionUntagOpenIDConnectProviderQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionUntagOpenIDConnectProviderQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=UntagOpenIDConnectProvider'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionUntagPolicyQueryOptions(
  options: Parameters<(typeof client)['#Action=UntagPolicy']['get']>[0],
) {
  return {
    queryKey: getActionUntagPolicyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=UntagPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UntagPolicy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UntagPolicy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionUntagPolicyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UntagPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionUntagPolicyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=UntagPolicy'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionUntagRoleQueryOptions(
  options: Parameters<(typeof client)['#Action=UntagRole']['get']>[0],
) {
  return {
    queryKey: getActionUntagRoleQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=UntagRole'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UntagRole']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UntagRole']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionUntagRoleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UntagRole']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionUntagRoleQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=UntagRole'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionUntagSAMLProviderQueryOptions(
  options: Parameters<(typeof client)['#Action=UntagSAMLProvider']['get']>[0],
) {
  return {
    queryKey: getActionUntagSAMLProviderQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=UntagSAMLProvider'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UntagSAMLProvider']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UntagSAMLProvider']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionUntagSAMLProviderQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UntagSAMLProvider']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionUntagSAMLProviderQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=UntagSAMLProvider'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionUntagServerCertificateQueryOptions(
  options: Parameters<(typeof client)['#Action=UntagServerCertificate']['get']>[0],
) {
  return {
    queryKey: getActionUntagServerCertificateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=UntagServerCertificate'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UntagServerCertificate']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UntagServerCertificate']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionUntagServerCertificateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionUntagServerCertificateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=UntagServerCertificate'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionUntagUserQueryOptions(
  options: Parameters<(typeof client)['#Action=UntagUser']['get']>[0],
) {
  return {
    queryKey: getActionUntagUserQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=UntagUser'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UntagUser']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UntagUser']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionUntagUserQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UntagUser']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionUntagUserQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=UntagUser'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionUpdateAccessKeyQueryOptions(
  options: Parameters<(typeof client)['#Action=UpdateAccessKey']['get']>[0],
) {
  return {
    queryKey: getActionUpdateAccessKeyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=UpdateAccessKey'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UpdateAccessKey']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UpdateAccessKey']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionUpdateAccessKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateAccessKey']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionUpdateAccessKeyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=UpdateAccessKey'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionUpdateAccountPasswordPolicyQueryOptions(
  options: Parameters<(typeof client)['#Action=UpdateAccountPasswordPolicy']['get']>[0],
) {
  return {
    queryKey: getActionUpdateAccountPasswordPolicyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=UpdateAccountPasswordPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UpdateAccountPasswordPolicy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UpdateAccountPasswordPolicy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionUpdateAccountPasswordPolicyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionUpdateAccountPasswordPolicyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=UpdateAccountPasswordPolicy'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionUpdateAssumeRolePolicyQueryOptions(
  options: Parameters<(typeof client)['#Action=UpdateAssumeRolePolicy']['get']>[0],
) {
  return {
    queryKey: getActionUpdateAssumeRolePolicyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=UpdateAssumeRolePolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UpdateAssumeRolePolicy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UpdateAssumeRolePolicy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionUpdateAssumeRolePolicyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionUpdateAssumeRolePolicyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=UpdateAssumeRolePolicy'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionUpdateGroupQueryOptions(
  options: Parameters<(typeof client)['#Action=UpdateGroup']['get']>[0],
) {
  return {
    queryKey: getActionUpdateGroupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=UpdateGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UpdateGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UpdateGroup']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionUpdateGroupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionUpdateGroupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=UpdateGroup'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionUpdateLoginProfileQueryOptions(
  options: Parameters<(typeof client)['#Action=UpdateLoginProfile']['get']>[0],
) {
  return {
    queryKey: getActionUpdateLoginProfileQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=UpdateLoginProfile'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UpdateLoginProfile']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UpdateLoginProfile']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionUpdateLoginProfileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateLoginProfile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionUpdateLoginProfileQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=UpdateLoginProfile'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionUpdateOpenIDConnectProviderThumbprintQueryOptions(
  options: Parameters<(typeof client)['#Action=UpdateOpenIDConnectProviderThumbprint']['get']>[0],
) {
  return {
    queryKey: getActionUpdateOpenIDConnectProviderThumbprintQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=UpdateOpenIDConnectProviderThumbprint'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=UpdateOpenIDConnectProviderThumbprint']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=UpdateOpenIDConnectProviderThumbprint']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getActionUpdateOpenIDConnectProviderThumbprintQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionUpdateOpenIDConnectProviderThumbprintQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=UpdateOpenIDConnectProviderThumbprint'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionUpdateRoleQueryOptions(
  options: Parameters<(typeof client)['#Action=UpdateRole']['get']>[0],
) {
  return {
    queryKey: getActionUpdateRoleQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=UpdateRole'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UpdateRole']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UpdateRole']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionUpdateRoleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateRole']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionUpdateRoleQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=UpdateRole'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionUpdateRoleDescriptionQueryOptions(
  options: Parameters<(typeof client)['#Action=UpdateRoleDescription']['get']>[0],
) {
  return {
    queryKey: getActionUpdateRoleDescriptionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=UpdateRoleDescription'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UpdateRoleDescription']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UpdateRoleDescription']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionUpdateRoleDescriptionQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionUpdateRoleDescriptionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=UpdateRoleDescription'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionUpdateSAMLProviderQueryOptions(
  options: Parameters<(typeof client)['#Action=UpdateSAMLProvider']['get']>[0],
) {
  return {
    queryKey: getActionUpdateSAMLProviderQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=UpdateSAMLProvider'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UpdateSAMLProvider']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UpdateSAMLProvider']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionUpdateSAMLProviderQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateSAMLProvider']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionUpdateSAMLProviderQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=UpdateSAMLProvider'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionUpdateSSHPublicKeyQueryOptions(
  options: Parameters<(typeof client)['#Action=UpdateSSHPublicKey']['get']>[0],
) {
  return {
    queryKey: getActionUpdateSSHPublicKeyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=UpdateSSHPublicKey'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UpdateSSHPublicKey']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UpdateSSHPublicKey']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionUpdateSSHPublicKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateSSHPublicKey']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionUpdateSSHPublicKeyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=UpdateSSHPublicKey'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionUpdateServerCertificateQueryOptions(
  options: Parameters<(typeof client)['#Action=UpdateServerCertificate']['get']>[0],
) {
  return {
    queryKey: getActionUpdateServerCertificateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=UpdateServerCertificate'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UpdateServerCertificate']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UpdateServerCertificate']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionUpdateServerCertificateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionUpdateServerCertificateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=UpdateServerCertificate'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionUpdateServiceSpecificCredentialQueryOptions(
  options: Parameters<(typeof client)['#Action=UpdateServiceSpecificCredential']['get']>[0],
) {
  return {
    queryKey: getActionUpdateServiceSpecificCredentialQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=UpdateServiceSpecificCredential'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UpdateServiceSpecificCredential']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UpdateServiceSpecificCredential']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionUpdateServiceSpecificCredentialQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionUpdateServiceSpecificCredentialQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=UpdateServiceSpecificCredential'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UpdateServiceSpecificCredential']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=UpdateServiceSpecificCredential']['post']>[0]
            options: Parameters<
              (typeof client)['#Action=UpdateServiceSpecificCredential']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getActionUpdateSigningCertificateQueryOptions(
  options: Parameters<(typeof client)['#Action=UpdateSigningCertificate']['get']>[0],
) {
  return {
    queryKey: getActionUpdateSigningCertificateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=UpdateSigningCertificate'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UpdateSigningCertificate']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UpdateSigningCertificate']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionUpdateSigningCertificateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionUpdateSigningCertificateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=UpdateSigningCertificate'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionUpdateUserQueryOptions(
  options: Parameters<(typeof client)['#Action=UpdateUser']['get']>[0],
) {
  return {
    queryKey: getActionUpdateUserQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=UpdateUser'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UpdateUser']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UpdateUser']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionUpdateUserQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateUser']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionUpdateUserQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=UpdateUser'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionUploadSSHPublicKeyQueryOptions(
  options: Parameters<(typeof client)['#Action=UploadSSHPublicKey']['get']>[0],
) {
  return {
    queryKey: getActionUploadSSHPublicKeyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=UploadSSHPublicKey'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UploadSSHPublicKey']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UploadSSHPublicKey']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionUploadSSHPublicKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UploadSSHPublicKey']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionUploadSSHPublicKeyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=UploadSSHPublicKey'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionUploadServerCertificateQueryOptions(
  options: Parameters<(typeof client)['#Action=UploadServerCertificate']['get']>[0],
) {
  return {
    queryKey: getActionUploadServerCertificateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=UploadServerCertificate'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UploadServerCertificate']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UploadServerCertificate']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionUploadServerCertificateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionUploadServerCertificateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=UploadServerCertificate'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getActionUploadSigningCertificateQueryOptions(
  options: Parameters<(typeof client)['#Action=UploadSigningCertificate']['get']>[0],
) {
  return {
    queryKey: getActionUploadSigningCertificateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=UploadSigningCertificate'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UploadSigningCertificate']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UploadSigningCertificate']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionUploadSigningCertificateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getActionUploadSigningCertificateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=UploadSigningCertificate'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
