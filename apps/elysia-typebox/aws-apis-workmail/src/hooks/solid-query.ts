import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetWorkMailServiceAssociateDelegateToResourceKey() {
  return ['#X-Amz-Target=WorkMailService.AssociateDelegateToResource'] as const
}

export function getXAmzTargetWorkMailServiceAssociateMemberToGroupKey() {
  return ['#X-Amz-Target=WorkMailService.AssociateMemberToGroup'] as const
}

export function getXAmzTargetWorkMailServiceAssumeImpersonationRoleKey() {
  return ['#X-Amz-Target=WorkMailService.AssumeImpersonationRole'] as const
}

export function getXAmzTargetWorkMailServiceCancelMailboxExportJobKey() {
  return ['#X-Amz-Target=WorkMailService.CancelMailboxExportJob'] as const
}

export function getXAmzTargetWorkMailServiceCreateAliasKey() {
  return ['#X-Amz-Target=WorkMailService.CreateAlias'] as const
}

export function getXAmzTargetWorkMailServiceCreateAvailabilityConfigurationKey() {
  return ['#X-Amz-Target=WorkMailService.CreateAvailabilityConfiguration'] as const
}

export function getXAmzTargetWorkMailServiceCreateGroupKey() {
  return ['#X-Amz-Target=WorkMailService.CreateGroup'] as const
}

export function getXAmzTargetWorkMailServiceCreateImpersonationRoleKey() {
  return ['#X-Amz-Target=WorkMailService.CreateImpersonationRole'] as const
}

export function getXAmzTargetWorkMailServiceCreateMobileDeviceAccessRuleKey() {
  return ['#X-Amz-Target=WorkMailService.CreateMobileDeviceAccessRule'] as const
}

export function getXAmzTargetWorkMailServiceCreateOrganizationKey() {
  return ['#X-Amz-Target=WorkMailService.CreateOrganization'] as const
}

export function getXAmzTargetWorkMailServiceCreateResourceKey() {
  return ['#X-Amz-Target=WorkMailService.CreateResource'] as const
}

export function getXAmzTargetWorkMailServiceCreateUserKey() {
  return ['#X-Amz-Target=WorkMailService.CreateUser'] as const
}

export function getXAmzTargetWorkMailServiceDeleteAccessControlRuleKey() {
  return ['#X-Amz-Target=WorkMailService.DeleteAccessControlRule'] as const
}

export function getXAmzTargetWorkMailServiceDeleteAliasKey() {
  return ['#X-Amz-Target=WorkMailService.DeleteAlias'] as const
}

export function getXAmzTargetWorkMailServiceDeleteAvailabilityConfigurationKey() {
  return ['#X-Amz-Target=WorkMailService.DeleteAvailabilityConfiguration'] as const
}

export function getXAmzTargetWorkMailServiceDeleteEmailMonitoringConfigurationKey() {
  return ['#X-Amz-Target=WorkMailService.DeleteEmailMonitoringConfiguration'] as const
}

export function getXAmzTargetWorkMailServiceDeleteGroupKey() {
  return ['#X-Amz-Target=WorkMailService.DeleteGroup'] as const
}

export function getXAmzTargetWorkMailServiceDeleteImpersonationRoleKey() {
  return ['#X-Amz-Target=WorkMailService.DeleteImpersonationRole'] as const
}

export function getXAmzTargetWorkMailServiceDeleteMailboxPermissionsKey() {
  return ['#X-Amz-Target=WorkMailService.DeleteMailboxPermissions'] as const
}

export function getXAmzTargetWorkMailServiceDeleteMobileDeviceAccessOverrideKey() {
  return ['#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessOverride'] as const
}

export function getXAmzTargetWorkMailServiceDeleteMobileDeviceAccessRuleKey() {
  return ['#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessRule'] as const
}

export function getXAmzTargetWorkMailServiceDeleteOrganizationKey() {
  return ['#X-Amz-Target=WorkMailService.DeleteOrganization'] as const
}

export function getXAmzTargetWorkMailServiceDeleteResourceKey() {
  return ['#X-Amz-Target=WorkMailService.DeleteResource'] as const
}

export function getXAmzTargetWorkMailServiceDeleteRetentionPolicyKey() {
  return ['#X-Amz-Target=WorkMailService.DeleteRetentionPolicy'] as const
}

export function getXAmzTargetWorkMailServiceDeleteUserKey() {
  return ['#X-Amz-Target=WorkMailService.DeleteUser'] as const
}

export function getXAmzTargetWorkMailServiceDeregisterFromWorkMailKey() {
  return ['#X-Amz-Target=WorkMailService.DeregisterFromWorkMail'] as const
}

export function getXAmzTargetWorkMailServiceDeregisterMailDomainKey() {
  return ['#X-Amz-Target=WorkMailService.DeregisterMailDomain'] as const
}

export function getXAmzTargetWorkMailServiceDescribeEmailMonitoringConfigurationKey() {
  return ['#X-Amz-Target=WorkMailService.DescribeEmailMonitoringConfiguration'] as const
}

export function getXAmzTargetWorkMailServiceDescribeGroupKey() {
  return ['#X-Amz-Target=WorkMailService.DescribeGroup'] as const
}

export function getXAmzTargetWorkMailServiceDescribeInboundDmarcSettingsKey() {
  return ['#X-Amz-Target=WorkMailService.DescribeInboundDmarcSettings'] as const
}

export function getXAmzTargetWorkMailServiceDescribeMailboxExportJobKey() {
  return ['#X-Amz-Target=WorkMailService.DescribeMailboxExportJob'] as const
}

export function getXAmzTargetWorkMailServiceDescribeOrganizationKey() {
  return ['#X-Amz-Target=WorkMailService.DescribeOrganization'] as const
}

export function getXAmzTargetWorkMailServiceDescribeResourceKey() {
  return ['#X-Amz-Target=WorkMailService.DescribeResource'] as const
}

export function getXAmzTargetWorkMailServiceDescribeUserKey() {
  return ['#X-Amz-Target=WorkMailService.DescribeUser'] as const
}

export function getXAmzTargetWorkMailServiceDisassociateDelegateFromResourceKey() {
  return ['#X-Amz-Target=WorkMailService.DisassociateDelegateFromResource'] as const
}

export function getXAmzTargetWorkMailServiceDisassociateMemberFromGroupKey() {
  return ['#X-Amz-Target=WorkMailService.DisassociateMemberFromGroup'] as const
}

export function getXAmzTargetWorkMailServiceGetAccessControlEffectKey() {
  return ['#X-Amz-Target=WorkMailService.GetAccessControlEffect'] as const
}

export function getXAmzTargetWorkMailServiceGetDefaultRetentionPolicyKey() {
  return ['#X-Amz-Target=WorkMailService.GetDefaultRetentionPolicy'] as const
}

export function getXAmzTargetWorkMailServiceGetImpersonationRoleKey() {
  return ['#X-Amz-Target=WorkMailService.GetImpersonationRole'] as const
}

export function getXAmzTargetWorkMailServiceGetImpersonationRoleEffectKey() {
  return ['#X-Amz-Target=WorkMailService.GetImpersonationRoleEffect'] as const
}

export function getXAmzTargetWorkMailServiceGetMailDomainKey() {
  return ['#X-Amz-Target=WorkMailService.GetMailDomain'] as const
}

export function getXAmzTargetWorkMailServiceGetMailboxDetailsKey() {
  return ['#X-Amz-Target=WorkMailService.GetMailboxDetails'] as const
}

export function getXAmzTargetWorkMailServiceGetMobileDeviceAccessEffectKey() {
  return ['#X-Amz-Target=WorkMailService.GetMobileDeviceAccessEffect'] as const
}

export function getXAmzTargetWorkMailServiceGetMobileDeviceAccessOverrideKey() {
  return ['#X-Amz-Target=WorkMailService.GetMobileDeviceAccessOverride'] as const
}

export function getXAmzTargetWorkMailServiceListAccessControlRulesKey() {
  return ['#X-Amz-Target=WorkMailService.ListAccessControlRules'] as const
}

export function getXAmzTargetWorkMailServiceListAliasesKey() {
  return ['#X-Amz-Target=WorkMailService.ListAliases'] as const
}

export function getXAmzTargetWorkMailServiceListAvailabilityConfigurationsKey() {
  return ['#X-Amz-Target=WorkMailService.ListAvailabilityConfigurations'] as const
}

export function getXAmzTargetWorkMailServiceListGroupMembersKey() {
  return ['#X-Amz-Target=WorkMailService.ListGroupMembers'] as const
}

export function getXAmzTargetWorkMailServiceListGroupsKey() {
  return ['#X-Amz-Target=WorkMailService.ListGroups'] as const
}

export function getXAmzTargetWorkMailServiceListImpersonationRolesKey() {
  return ['#X-Amz-Target=WorkMailService.ListImpersonationRoles'] as const
}

export function getXAmzTargetWorkMailServiceListMailDomainsKey() {
  return ['#X-Amz-Target=WorkMailService.ListMailDomains'] as const
}

export function getXAmzTargetWorkMailServiceListMailboxExportJobsKey() {
  return ['#X-Amz-Target=WorkMailService.ListMailboxExportJobs'] as const
}

export function getXAmzTargetWorkMailServiceListMailboxPermissionsKey() {
  return ['#X-Amz-Target=WorkMailService.ListMailboxPermissions'] as const
}

export function getXAmzTargetWorkMailServiceListMobileDeviceAccessOverridesKey() {
  return ['#X-Amz-Target=WorkMailService.ListMobileDeviceAccessOverrides'] as const
}

export function getXAmzTargetWorkMailServiceListMobileDeviceAccessRulesKey() {
  return ['#X-Amz-Target=WorkMailService.ListMobileDeviceAccessRules'] as const
}

export function getXAmzTargetWorkMailServiceListOrganizationsKey() {
  return ['#X-Amz-Target=WorkMailService.ListOrganizations'] as const
}

export function getXAmzTargetWorkMailServiceListResourceDelegatesKey() {
  return ['#X-Amz-Target=WorkMailService.ListResourceDelegates'] as const
}

export function getXAmzTargetWorkMailServiceListResourcesKey() {
  return ['#X-Amz-Target=WorkMailService.ListResources'] as const
}

export function getXAmzTargetWorkMailServiceListTagsForResourceKey() {
  return ['#X-Amz-Target=WorkMailService.ListTagsForResource'] as const
}

export function getXAmzTargetWorkMailServiceListUsersKey() {
  return ['#X-Amz-Target=WorkMailService.ListUsers'] as const
}

export function getXAmzTargetWorkMailServicePutAccessControlRuleKey() {
  return ['#X-Amz-Target=WorkMailService.PutAccessControlRule'] as const
}

export function getXAmzTargetWorkMailServicePutEmailMonitoringConfigurationKey() {
  return ['#X-Amz-Target=WorkMailService.PutEmailMonitoringConfiguration'] as const
}

export function getXAmzTargetWorkMailServicePutInboundDmarcSettingsKey() {
  return ['#X-Amz-Target=WorkMailService.PutInboundDmarcSettings'] as const
}

export function getXAmzTargetWorkMailServicePutMailboxPermissionsKey() {
  return ['#X-Amz-Target=WorkMailService.PutMailboxPermissions'] as const
}

export function getXAmzTargetWorkMailServicePutMobileDeviceAccessOverrideKey() {
  return ['#X-Amz-Target=WorkMailService.PutMobileDeviceAccessOverride'] as const
}

export function getXAmzTargetWorkMailServicePutRetentionPolicyKey() {
  return ['#X-Amz-Target=WorkMailService.PutRetentionPolicy'] as const
}

export function getXAmzTargetWorkMailServiceRegisterMailDomainKey() {
  return ['#X-Amz-Target=WorkMailService.RegisterMailDomain'] as const
}

export function getXAmzTargetWorkMailServiceRegisterToWorkMailKey() {
  return ['#X-Amz-Target=WorkMailService.RegisterToWorkMail'] as const
}

export function getXAmzTargetWorkMailServiceResetPasswordKey() {
  return ['#X-Amz-Target=WorkMailService.ResetPassword'] as const
}

export function getXAmzTargetWorkMailServiceStartMailboxExportJobKey() {
  return ['#X-Amz-Target=WorkMailService.StartMailboxExportJob'] as const
}

export function getXAmzTargetWorkMailServiceTagResourceKey() {
  return ['#X-Amz-Target=WorkMailService.TagResource'] as const
}

export function getXAmzTargetWorkMailServiceTestAvailabilityConfigurationKey() {
  return ['#X-Amz-Target=WorkMailService.TestAvailabilityConfiguration'] as const
}

export function getXAmzTargetWorkMailServiceUntagResourceKey() {
  return ['#X-Amz-Target=WorkMailService.UntagResource'] as const
}

export function getXAmzTargetWorkMailServiceUpdateAvailabilityConfigurationKey() {
  return ['#X-Amz-Target=WorkMailService.UpdateAvailabilityConfiguration'] as const
}

export function getXAmzTargetWorkMailServiceUpdateDefaultMailDomainKey() {
  return ['#X-Amz-Target=WorkMailService.UpdateDefaultMailDomain'] as const
}

export function getXAmzTargetWorkMailServiceUpdateImpersonationRoleKey() {
  return ['#X-Amz-Target=WorkMailService.UpdateImpersonationRole'] as const
}

export function getXAmzTargetWorkMailServiceUpdateMailboxQuotaKey() {
  return ['#X-Amz-Target=WorkMailService.UpdateMailboxQuota'] as const
}

export function getXAmzTargetWorkMailServiceUpdateMobileDeviceAccessRuleKey() {
  return ['#X-Amz-Target=WorkMailService.UpdateMobileDeviceAccessRule'] as const
}

export function getXAmzTargetWorkMailServiceUpdatePrimaryEmailAddressKey() {
  return ['#X-Amz-Target=WorkMailService.UpdatePrimaryEmailAddress'] as const
}

export function getXAmzTargetWorkMailServiceUpdateResourceKey() {
  return ['#X-Amz-Target=WorkMailService.UpdateResource'] as const
}

export function getPostXAmzTargetWorkMailServiceAssociateDelegateToResourceMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.AssociateDelegateToResource',
    '/#X-Amz-Target=WorkMailService.AssociateDelegateToResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceAssociateDelegateToResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.AssociateDelegateToResource']['post']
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
          (typeof client)['#X-Amz-Target=WorkMailService.AssociateDelegateToResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.AssociateDelegateToResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.AssociateDelegateToResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceAssociateDelegateToResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.AssociateDelegateToResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceAssociateDelegateToResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.AssociateDelegateToResource']['post']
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
                (typeof client)['#X-Amz-Target=WorkMailService.AssociateDelegateToResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.AssociateDelegateToResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.AssociateDelegateToResource']['post']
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
      getPostXAmzTargetWorkMailServiceAssociateDelegateToResourceMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceAssociateMemberToGroupMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.AssociateMemberToGroup',
    '/#X-Amz-Target=WorkMailService.AssociateMemberToGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceAssociateMemberToGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.AssociateMemberToGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.AssociateMemberToGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.AssociateMemberToGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.AssociateMemberToGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceAssociateMemberToGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.AssociateMemberToGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceAssociateMemberToGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.AssociateMemberToGroup']['post']>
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
                (typeof client)['#X-Amz-Target=WorkMailService.AssociateMemberToGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.AssociateMemberToGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.AssociateMemberToGroup']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceAssociateMemberToGroupMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceAssumeImpersonationRoleMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.AssumeImpersonationRole',
    '/#X-Amz-Target=WorkMailService.AssumeImpersonationRole',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceAssumeImpersonationRoleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.AssumeImpersonationRole']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.AssumeImpersonationRole']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.AssumeImpersonationRole']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.AssumeImpersonationRole']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceAssumeImpersonationRoleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.AssumeImpersonationRole'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceAssumeImpersonationRole<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.AssumeImpersonationRole']['post']>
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
                (typeof client)['#X-Amz-Target=WorkMailService.AssumeImpersonationRole']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.AssumeImpersonationRole']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.AssumeImpersonationRole']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceAssumeImpersonationRoleMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceCancelMailboxExportJobMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.CancelMailboxExportJob',
    '/#X-Amz-Target=WorkMailService.CancelMailboxExportJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceCancelMailboxExportJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.CancelMailboxExportJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.CancelMailboxExportJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.CancelMailboxExportJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.CancelMailboxExportJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceCancelMailboxExportJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.CancelMailboxExportJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceCancelMailboxExportJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.CancelMailboxExportJob']['post']>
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
                (typeof client)['#X-Amz-Target=WorkMailService.CancelMailboxExportJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.CancelMailboxExportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.CancelMailboxExportJob']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceCancelMailboxExportJobMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceCreateAliasMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.CreateAlias',
    '/#X-Amz-Target=WorkMailService.CreateAlias',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceCreateAliasMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.CreateAlias']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.CreateAlias']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.CreateAlias']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.CreateAlias']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceCreateAliasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkMailService.CreateAlias'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceCreateAlias<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.CreateAlias']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.CreateAlias']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.CreateAlias']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.CreateAlias']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceCreateAliasMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceCreateAvailabilityConfigurationMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.CreateAvailabilityConfiguration',
    '/#X-Amz-Target=WorkMailService.CreateAvailabilityConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceCreateAvailabilityConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.CreateAvailabilityConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=WorkMailService.CreateAvailabilityConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.CreateAvailabilityConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.CreateAvailabilityConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceCreateAvailabilityConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.CreateAvailabilityConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceCreateAvailabilityConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.CreateAvailabilityConfiguration']['post']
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
                (typeof client)['#X-Amz-Target=WorkMailService.CreateAvailabilityConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.CreateAvailabilityConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.CreateAvailabilityConfiguration']['post']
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
      getPostXAmzTargetWorkMailServiceCreateAvailabilityConfigurationMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceCreateGroupMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.CreateGroup',
    '/#X-Amz-Target=WorkMailService.CreateGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceCreateGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.CreateGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.CreateGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.CreateGroup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.CreateGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceCreateGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkMailService.CreateGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceCreateGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.CreateGroup']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.CreateGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.CreateGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.CreateGroup']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceCreateGroupMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceCreateImpersonationRoleMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.CreateImpersonationRole',
    '/#X-Amz-Target=WorkMailService.CreateImpersonationRole',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceCreateImpersonationRoleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.CreateImpersonationRole']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.CreateImpersonationRole']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.CreateImpersonationRole']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.CreateImpersonationRole']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceCreateImpersonationRoleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.CreateImpersonationRole'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceCreateImpersonationRole<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.CreateImpersonationRole']['post']>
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
                (typeof client)['#X-Amz-Target=WorkMailService.CreateImpersonationRole']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.CreateImpersonationRole']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.CreateImpersonationRole']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceCreateImpersonationRoleMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceCreateMobileDeviceAccessRuleMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.CreateMobileDeviceAccessRule',
    '/#X-Amz-Target=WorkMailService.CreateMobileDeviceAccessRule',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceCreateMobileDeviceAccessRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.CreateMobileDeviceAccessRule']['post']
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
          (typeof client)['#X-Amz-Target=WorkMailService.CreateMobileDeviceAccessRule']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.CreateMobileDeviceAccessRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.CreateMobileDeviceAccessRule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceCreateMobileDeviceAccessRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.CreateMobileDeviceAccessRule'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceCreateMobileDeviceAccessRule<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.CreateMobileDeviceAccessRule']['post']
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
                (typeof client)['#X-Amz-Target=WorkMailService.CreateMobileDeviceAccessRule']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.CreateMobileDeviceAccessRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.CreateMobileDeviceAccessRule']['post']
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
      getPostXAmzTargetWorkMailServiceCreateMobileDeviceAccessRuleMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceCreateOrganizationMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.CreateOrganization',
    '/#X-Amz-Target=WorkMailService.CreateOrganization',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceCreateOrganizationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.CreateOrganization']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.CreateOrganization']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.CreateOrganization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.CreateOrganization']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceCreateOrganizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkMailService.CreateOrganization'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceCreateOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.CreateOrganization']['post']>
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
                (typeof client)['#X-Amz-Target=WorkMailService.CreateOrganization']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.CreateOrganization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.CreateOrganization']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceCreateOrganizationMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceCreateResourceMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.CreateResource',
    '/#X-Amz-Target=WorkMailService.CreateResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceCreateResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.CreateResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.CreateResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.CreateResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.CreateResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceCreateResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkMailService.CreateResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceCreateResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.CreateResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.CreateResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.CreateResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.CreateResource']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceCreateResourceMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceCreateUserMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.CreateUser',
    '/#X-Amz-Target=WorkMailService.CreateUser',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceCreateUserMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.CreateUser']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.CreateUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.CreateUser']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.CreateUser']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceCreateUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkMailService.CreateUser'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceCreateUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.CreateUser']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.CreateUser']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.CreateUser']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.CreateUser']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceCreateUserMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceDeleteAccessControlRuleMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.DeleteAccessControlRule',
    '/#X-Amz-Target=WorkMailService.DeleteAccessControlRule',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceDeleteAccessControlRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteAccessControlRule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteAccessControlRule']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteAccessControlRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteAccessControlRule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceDeleteAccessControlRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.DeleteAccessControlRule'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceDeleteAccessControlRule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteAccessControlRule']['post']>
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
                (typeof client)['#X-Amz-Target=WorkMailService.DeleteAccessControlRule']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteAccessControlRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteAccessControlRule']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceDeleteAccessControlRuleMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceDeleteAliasMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.DeleteAlias',
    '/#X-Amz-Target=WorkMailService.DeleteAlias',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceDeleteAliasMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteAlias']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteAlias']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.DeleteAlias']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.DeleteAlias']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceDeleteAliasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkMailService.DeleteAlias'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceDeleteAlias<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteAlias']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteAlias']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteAlias']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteAlias']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceDeleteAliasMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceDeleteAvailabilityConfigurationMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.DeleteAvailabilityConfiguration',
    '/#X-Amz-Target=WorkMailService.DeleteAvailabilityConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceDeleteAvailabilityConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteAvailabilityConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=WorkMailService.DeleteAvailabilityConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteAvailabilityConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteAvailabilityConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceDeleteAvailabilityConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.DeleteAvailabilityConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceDeleteAvailabilityConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteAvailabilityConfiguration']['post']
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
                (typeof client)['#X-Amz-Target=WorkMailService.DeleteAvailabilityConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteAvailabilityConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteAvailabilityConfiguration']['post']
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
      getPostXAmzTargetWorkMailServiceDeleteAvailabilityConfigurationMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceDeleteEmailMonitoringConfigurationMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.DeleteEmailMonitoringConfiguration',
    '/#X-Amz-Target=WorkMailService.DeleteEmailMonitoringConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceDeleteEmailMonitoringConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteEmailMonitoringConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=WorkMailService.DeleteEmailMonitoringConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteEmailMonitoringConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteEmailMonitoringConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceDeleteEmailMonitoringConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.DeleteEmailMonitoringConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceDeleteEmailMonitoringConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteEmailMonitoringConfiguration']['post']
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
                (typeof client)['#X-Amz-Target=WorkMailService.DeleteEmailMonitoringConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteEmailMonitoringConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteEmailMonitoringConfiguration']['post']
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
      getPostXAmzTargetWorkMailServiceDeleteEmailMonitoringConfigurationMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceDeleteGroupMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.DeleteGroup',
    '/#X-Amz-Target=WorkMailService.DeleteGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceDeleteGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.DeleteGroup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.DeleteGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceDeleteGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkMailService.DeleteGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceDeleteGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteGroup']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteGroup']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceDeleteGroupMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceDeleteImpersonationRoleMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.DeleteImpersonationRole',
    '/#X-Amz-Target=WorkMailService.DeleteImpersonationRole',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceDeleteImpersonationRoleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteImpersonationRole']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteImpersonationRole']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteImpersonationRole']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteImpersonationRole']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceDeleteImpersonationRoleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.DeleteImpersonationRole'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceDeleteImpersonationRole<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteImpersonationRole']['post']>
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
                (typeof client)['#X-Amz-Target=WorkMailService.DeleteImpersonationRole']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteImpersonationRole']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteImpersonationRole']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceDeleteImpersonationRoleMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceDeleteMailboxPermissionsMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.DeleteMailboxPermissions',
    '/#X-Amz-Target=WorkMailService.DeleteMailboxPermissions',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceDeleteMailboxPermissionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteMailboxPermissions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkMailService.DeleteMailboxPermissions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteMailboxPermissions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteMailboxPermissions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceDeleteMailboxPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.DeleteMailboxPermissions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceDeleteMailboxPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteMailboxPermissions']['post']>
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
                (typeof client)['#X-Amz-Target=WorkMailService.DeleteMailboxPermissions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteMailboxPermissions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteMailboxPermissions']['post']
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
      getPostXAmzTargetWorkMailServiceDeleteMailboxPermissionsMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceDeleteMobileDeviceAccessOverrideMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessOverride',
    '/#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessOverride',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceDeleteMobileDeviceAccessOverrideMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessOverride']['post']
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
          (typeof client)['#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessOverride']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessOverride']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessOverride']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceDeleteMobileDeviceAccessOverrideMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessOverride'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceDeleteMobileDeviceAccessOverride<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessOverride']['post']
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
                (typeof client)['#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessOverride']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessOverride']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessOverride']['post']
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
      getPostXAmzTargetWorkMailServiceDeleteMobileDeviceAccessOverrideMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceDeleteMobileDeviceAccessRuleMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessRule',
    '/#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessRule',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceDeleteMobileDeviceAccessRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessRule']['post']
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
          (typeof client)['#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessRule']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessRule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceDeleteMobileDeviceAccessRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessRule'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceDeleteMobileDeviceAccessRule<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessRule']['post']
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
                (typeof client)['#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessRule']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessRule']['post']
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
      getPostXAmzTargetWorkMailServiceDeleteMobileDeviceAccessRuleMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceDeleteOrganizationMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.DeleteOrganization',
    '/#X-Amz-Target=WorkMailService.DeleteOrganization',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceDeleteOrganizationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteOrganization']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteOrganization']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteOrganization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteOrganization']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceDeleteOrganizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkMailService.DeleteOrganization'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceDeleteOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteOrganization']['post']>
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
                (typeof client)['#X-Amz-Target=WorkMailService.DeleteOrganization']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteOrganization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteOrganization']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceDeleteOrganizationMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceDeleteResourceMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.DeleteResource',
    '/#X-Amz-Target=WorkMailService.DeleteResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceDeleteResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.DeleteResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceDeleteResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkMailService.DeleteResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceDeleteResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteResource']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceDeleteResourceMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceDeleteRetentionPolicyMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.DeleteRetentionPolicy',
    '/#X-Amz-Target=WorkMailService.DeleteRetentionPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceDeleteRetentionPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteRetentionPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteRetentionPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteRetentionPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteRetentionPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceDeleteRetentionPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.DeleteRetentionPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceDeleteRetentionPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteRetentionPolicy']['post']>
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
                (typeof client)['#X-Amz-Target=WorkMailService.DeleteRetentionPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteRetentionPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteRetentionPolicy']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceDeleteRetentionPolicyMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceDeleteUserMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.DeleteUser',
    '/#X-Amz-Target=WorkMailService.DeleteUser',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceDeleteUserMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteUser']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.DeleteUser']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.DeleteUser']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceDeleteUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkMailService.DeleteUser'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceDeleteUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteUser']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteUser']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.DeleteUser']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteUser']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceDeleteUserMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceDeregisterFromWorkMailMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.DeregisterFromWorkMail',
    '/#X-Amz-Target=WorkMailService.DeregisterFromWorkMail',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceDeregisterFromWorkMailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeregisterFromWorkMail']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeregisterFromWorkMail']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeregisterFromWorkMail']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeregisterFromWorkMail']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceDeregisterFromWorkMailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.DeregisterFromWorkMail'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceDeregisterFromWorkMail<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeregisterFromWorkMail']['post']>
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
                (typeof client)['#X-Amz-Target=WorkMailService.DeregisterFromWorkMail']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DeregisterFromWorkMail']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DeregisterFromWorkMail']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceDeregisterFromWorkMailMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceDeregisterMailDomainMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.DeregisterMailDomain',
    '/#X-Amz-Target=WorkMailService.DeregisterMailDomain',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceDeregisterMailDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeregisterMailDomain']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeregisterMailDomain']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeregisterMailDomain']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeregisterMailDomain']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceDeregisterMailDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.DeregisterMailDomain'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceDeregisterMailDomain<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeregisterMailDomain']['post']>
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
                (typeof client)['#X-Amz-Target=WorkMailService.DeregisterMailDomain']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DeregisterMailDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DeregisterMailDomain']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceDeregisterMailDomainMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceDescribeEmailMonitoringConfigurationMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.DescribeEmailMonitoringConfiguration',
    '/#X-Amz-Target=WorkMailService.DescribeEmailMonitoringConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceDescribeEmailMonitoringConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.DescribeEmailMonitoringConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=WorkMailService.DescribeEmailMonitoringConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DescribeEmailMonitoringConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DescribeEmailMonitoringConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceDescribeEmailMonitoringConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.DescribeEmailMonitoringConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceDescribeEmailMonitoringConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.DescribeEmailMonitoringConfiguration']['post']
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
                (typeof client)['#X-Amz-Target=WorkMailService.DescribeEmailMonitoringConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DescribeEmailMonitoringConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DescribeEmailMonitoringConfiguration']['post']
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
      getPostXAmzTargetWorkMailServiceDescribeEmailMonitoringConfigurationMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceDescribeGroupMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.DescribeGroup',
    '/#X-Amz-Target=WorkMailService.DescribeGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceDescribeGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DescribeGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DescribeGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.DescribeGroup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.DescribeGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceDescribeGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkMailService.DescribeGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceDescribeGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DescribeGroup']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DescribeGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DescribeGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DescribeGroup']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceDescribeGroupMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceDescribeInboundDmarcSettingsMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.DescribeInboundDmarcSettings',
    '/#X-Amz-Target=WorkMailService.DescribeInboundDmarcSettings',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceDescribeInboundDmarcSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.DescribeInboundDmarcSettings']['post']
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
          (typeof client)['#X-Amz-Target=WorkMailService.DescribeInboundDmarcSettings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DescribeInboundDmarcSettings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DescribeInboundDmarcSettings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceDescribeInboundDmarcSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.DescribeInboundDmarcSettings'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceDescribeInboundDmarcSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.DescribeInboundDmarcSettings']['post']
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
                (typeof client)['#X-Amz-Target=WorkMailService.DescribeInboundDmarcSettings']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DescribeInboundDmarcSettings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DescribeInboundDmarcSettings']['post']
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
      getPostXAmzTargetWorkMailServiceDescribeInboundDmarcSettingsMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceDescribeMailboxExportJobMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.DescribeMailboxExportJob',
    '/#X-Amz-Target=WorkMailService.DescribeMailboxExportJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceDescribeMailboxExportJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DescribeMailboxExportJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkMailService.DescribeMailboxExportJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DescribeMailboxExportJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DescribeMailboxExportJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceDescribeMailboxExportJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.DescribeMailboxExportJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceDescribeMailboxExportJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DescribeMailboxExportJob']['post']>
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
                (typeof client)['#X-Amz-Target=WorkMailService.DescribeMailboxExportJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DescribeMailboxExportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DescribeMailboxExportJob']['post']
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
      getPostXAmzTargetWorkMailServiceDescribeMailboxExportJobMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceDescribeOrganizationMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.DescribeOrganization',
    '/#X-Amz-Target=WorkMailService.DescribeOrganization',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceDescribeOrganizationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DescribeOrganization']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DescribeOrganization']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DescribeOrganization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DescribeOrganization']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceDescribeOrganizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.DescribeOrganization'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceDescribeOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DescribeOrganization']['post']>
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
                (typeof client)['#X-Amz-Target=WorkMailService.DescribeOrganization']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DescribeOrganization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DescribeOrganization']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceDescribeOrganizationMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceDescribeResourceMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.DescribeResource',
    '/#X-Amz-Target=WorkMailService.DescribeResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceDescribeResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DescribeResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DescribeResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.DescribeResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DescribeResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceDescribeResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkMailService.DescribeResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceDescribeResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DescribeResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DescribeResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DescribeResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DescribeResource']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceDescribeResourceMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceDescribeUserMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.DescribeUser',
    '/#X-Amz-Target=WorkMailService.DescribeUser',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceDescribeUserMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DescribeUser']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DescribeUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.DescribeUser']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.DescribeUser']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceDescribeUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkMailService.DescribeUser'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceDescribeUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DescribeUser']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DescribeUser']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DescribeUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DescribeUser']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceDescribeUserMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceDisassociateDelegateFromResourceMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.DisassociateDelegateFromResource',
    '/#X-Amz-Target=WorkMailService.DisassociateDelegateFromResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceDisassociateDelegateFromResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.DisassociateDelegateFromResource']['post']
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
          (typeof client)['#X-Amz-Target=WorkMailService.DisassociateDelegateFromResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DisassociateDelegateFromResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DisassociateDelegateFromResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceDisassociateDelegateFromResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.DisassociateDelegateFromResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceDisassociateDelegateFromResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.DisassociateDelegateFromResource']['post']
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
                (typeof client)['#X-Amz-Target=WorkMailService.DisassociateDelegateFromResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DisassociateDelegateFromResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DisassociateDelegateFromResource']['post']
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
      getPostXAmzTargetWorkMailServiceDisassociateDelegateFromResourceMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceDisassociateMemberFromGroupMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.DisassociateMemberFromGroup',
    '/#X-Amz-Target=WorkMailService.DisassociateMemberFromGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceDisassociateMemberFromGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.DisassociateMemberFromGroup']['post']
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
          (typeof client)['#X-Amz-Target=WorkMailService.DisassociateMemberFromGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DisassociateMemberFromGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DisassociateMemberFromGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceDisassociateMemberFromGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.DisassociateMemberFromGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceDisassociateMemberFromGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.DisassociateMemberFromGroup']['post']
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
                (typeof client)['#X-Amz-Target=WorkMailService.DisassociateMemberFromGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DisassociateMemberFromGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DisassociateMemberFromGroup']['post']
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
      getPostXAmzTargetWorkMailServiceDisassociateMemberFromGroupMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceGetAccessControlEffectMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.GetAccessControlEffect',
    '/#X-Amz-Target=WorkMailService.GetAccessControlEffect',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceGetAccessControlEffectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.GetAccessControlEffect']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.GetAccessControlEffect']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.GetAccessControlEffect']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.GetAccessControlEffect']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceGetAccessControlEffectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.GetAccessControlEffect'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceGetAccessControlEffect<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.GetAccessControlEffect']['post']>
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
                (typeof client)['#X-Amz-Target=WorkMailService.GetAccessControlEffect']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.GetAccessControlEffect']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.GetAccessControlEffect']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceGetAccessControlEffectMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceGetDefaultRetentionPolicyMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.GetDefaultRetentionPolicy',
    '/#X-Amz-Target=WorkMailService.GetDefaultRetentionPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceGetDefaultRetentionPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.GetDefaultRetentionPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkMailService.GetDefaultRetentionPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.GetDefaultRetentionPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.GetDefaultRetentionPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceGetDefaultRetentionPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.GetDefaultRetentionPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceGetDefaultRetentionPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.GetDefaultRetentionPolicy']['post']>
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
                (typeof client)['#X-Amz-Target=WorkMailService.GetDefaultRetentionPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.GetDefaultRetentionPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.GetDefaultRetentionPolicy']['post']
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
      getPostXAmzTargetWorkMailServiceGetDefaultRetentionPolicyMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceGetImpersonationRoleMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.GetImpersonationRole',
    '/#X-Amz-Target=WorkMailService.GetImpersonationRole',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceGetImpersonationRoleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.GetImpersonationRole']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.GetImpersonationRole']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.GetImpersonationRole']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.GetImpersonationRole']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceGetImpersonationRoleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.GetImpersonationRole'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceGetImpersonationRole<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.GetImpersonationRole']['post']>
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
                (typeof client)['#X-Amz-Target=WorkMailService.GetImpersonationRole']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.GetImpersonationRole']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.GetImpersonationRole']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceGetImpersonationRoleMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceGetImpersonationRoleEffectMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.GetImpersonationRoleEffect',
    '/#X-Amz-Target=WorkMailService.GetImpersonationRoleEffect',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceGetImpersonationRoleEffectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.GetImpersonationRoleEffect']['post']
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
          (typeof client)['#X-Amz-Target=WorkMailService.GetImpersonationRoleEffect']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.GetImpersonationRoleEffect']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.GetImpersonationRoleEffect']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceGetImpersonationRoleEffectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.GetImpersonationRoleEffect'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceGetImpersonationRoleEffect<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.GetImpersonationRoleEffect']['post']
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
                (typeof client)['#X-Amz-Target=WorkMailService.GetImpersonationRoleEffect']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.GetImpersonationRoleEffect']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.GetImpersonationRoleEffect']['post']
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
      getPostXAmzTargetWorkMailServiceGetImpersonationRoleEffectMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceGetMailDomainMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.GetMailDomain',
    '/#X-Amz-Target=WorkMailService.GetMailDomain',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceGetMailDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.GetMailDomain']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.GetMailDomain']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.GetMailDomain']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.GetMailDomain']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceGetMailDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkMailService.GetMailDomain'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceGetMailDomain<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.GetMailDomain']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.GetMailDomain']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.GetMailDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.GetMailDomain']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceGetMailDomainMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceGetMailboxDetailsMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.GetMailboxDetails',
    '/#X-Amz-Target=WorkMailService.GetMailboxDetails',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceGetMailboxDetailsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.GetMailboxDetails']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.GetMailboxDetails']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.GetMailboxDetails']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.GetMailboxDetails']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceGetMailboxDetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkMailService.GetMailboxDetails'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceGetMailboxDetails<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.GetMailboxDetails']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.GetMailboxDetails']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.GetMailboxDetails']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.GetMailboxDetails']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceGetMailboxDetailsMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceGetMobileDeviceAccessEffectMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.GetMobileDeviceAccessEffect',
    '/#X-Amz-Target=WorkMailService.GetMobileDeviceAccessEffect',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceGetMobileDeviceAccessEffectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.GetMobileDeviceAccessEffect']['post']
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
          (typeof client)['#X-Amz-Target=WorkMailService.GetMobileDeviceAccessEffect']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.GetMobileDeviceAccessEffect']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.GetMobileDeviceAccessEffect']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceGetMobileDeviceAccessEffectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.GetMobileDeviceAccessEffect'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceGetMobileDeviceAccessEffect<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.GetMobileDeviceAccessEffect']['post']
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
                (typeof client)['#X-Amz-Target=WorkMailService.GetMobileDeviceAccessEffect']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.GetMobileDeviceAccessEffect']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.GetMobileDeviceAccessEffect']['post']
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
      getPostXAmzTargetWorkMailServiceGetMobileDeviceAccessEffectMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceGetMobileDeviceAccessOverrideMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.GetMobileDeviceAccessOverride',
    '/#X-Amz-Target=WorkMailService.GetMobileDeviceAccessOverride',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceGetMobileDeviceAccessOverrideMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.GetMobileDeviceAccessOverride']['post']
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
          (typeof client)['#X-Amz-Target=WorkMailService.GetMobileDeviceAccessOverride']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.GetMobileDeviceAccessOverride']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.GetMobileDeviceAccessOverride']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceGetMobileDeviceAccessOverrideMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.GetMobileDeviceAccessOverride'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceGetMobileDeviceAccessOverride<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.GetMobileDeviceAccessOverride']['post']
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
                (typeof client)['#X-Amz-Target=WorkMailService.GetMobileDeviceAccessOverride']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.GetMobileDeviceAccessOverride']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.GetMobileDeviceAccessOverride']['post']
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
      getPostXAmzTargetWorkMailServiceGetMobileDeviceAccessOverrideMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceListAccessControlRulesMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.ListAccessControlRules',
    '/#X-Amz-Target=WorkMailService.ListAccessControlRules',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceListAccessControlRulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListAccessControlRules']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListAccessControlRules']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.ListAccessControlRules']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.ListAccessControlRules']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceListAccessControlRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.ListAccessControlRules'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceListAccessControlRules<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListAccessControlRules']['post']>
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
                (typeof client)['#X-Amz-Target=WorkMailService.ListAccessControlRules']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListAccessControlRules']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListAccessControlRules']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceListAccessControlRulesMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceListAliasesMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.ListAliases',
    '/#X-Amz-Target=WorkMailService.ListAliases',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceListAliasesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListAliases']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListAliases']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.ListAliases']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.ListAliases']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceListAliasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkMailService.ListAliases'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceListAliases<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListAliases']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListAliases']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListAliases']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListAliases']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceListAliasesMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceListAvailabilityConfigurationsMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.ListAvailabilityConfigurations',
    '/#X-Amz-Target=WorkMailService.ListAvailabilityConfigurations',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceListAvailabilityConfigurationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.ListAvailabilityConfigurations']['post']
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
          (typeof client)['#X-Amz-Target=WorkMailService.ListAvailabilityConfigurations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.ListAvailabilityConfigurations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.ListAvailabilityConfigurations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceListAvailabilityConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.ListAvailabilityConfigurations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceListAvailabilityConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.ListAvailabilityConfigurations']['post']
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
                (typeof client)['#X-Amz-Target=WorkMailService.ListAvailabilityConfigurations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListAvailabilityConfigurations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListAvailabilityConfigurations']['post']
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
      getPostXAmzTargetWorkMailServiceListAvailabilityConfigurationsMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceListGroupMembersMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.ListGroupMembers',
    '/#X-Amz-Target=WorkMailService.ListGroupMembers',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceListGroupMembersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListGroupMembers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListGroupMembers']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.ListGroupMembers']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.ListGroupMembers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceListGroupMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkMailService.ListGroupMembers'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceListGroupMembers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListGroupMembers']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListGroupMembers']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListGroupMembers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListGroupMembers']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceListGroupMembersMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceListGroupsMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.ListGroups',
    '/#X-Amz-Target=WorkMailService.ListGroups',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceListGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.ListGroups']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.ListGroups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceListGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkMailService.ListGroups'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceListGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListGroups']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListGroups']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.ListGroups']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListGroups']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceListGroupsMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceListImpersonationRolesMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.ListImpersonationRoles',
    '/#X-Amz-Target=WorkMailService.ListImpersonationRoles',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceListImpersonationRolesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListImpersonationRoles']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListImpersonationRoles']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.ListImpersonationRoles']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.ListImpersonationRoles']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceListImpersonationRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.ListImpersonationRoles'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceListImpersonationRoles<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListImpersonationRoles']['post']>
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
                (typeof client)['#X-Amz-Target=WorkMailService.ListImpersonationRoles']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListImpersonationRoles']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListImpersonationRoles']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceListImpersonationRolesMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceListMailDomainsMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.ListMailDomains',
    '/#X-Amz-Target=WorkMailService.ListMailDomains',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceListMailDomainsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListMailDomains']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListMailDomains']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.ListMailDomains']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.ListMailDomains']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceListMailDomainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkMailService.ListMailDomains'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceListMailDomains<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListMailDomains']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListMailDomains']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListMailDomains']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListMailDomains']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceListMailDomainsMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceListMailboxExportJobsMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.ListMailboxExportJobs',
    '/#X-Amz-Target=WorkMailService.ListMailboxExportJobs',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceListMailboxExportJobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListMailboxExportJobs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListMailboxExportJobs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.ListMailboxExportJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.ListMailboxExportJobs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceListMailboxExportJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.ListMailboxExportJobs'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceListMailboxExportJobs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListMailboxExportJobs']['post']>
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
                (typeof client)['#X-Amz-Target=WorkMailService.ListMailboxExportJobs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListMailboxExportJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListMailboxExportJobs']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceListMailboxExportJobsMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceListMailboxPermissionsMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.ListMailboxPermissions',
    '/#X-Amz-Target=WorkMailService.ListMailboxPermissions',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceListMailboxPermissionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListMailboxPermissions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListMailboxPermissions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.ListMailboxPermissions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.ListMailboxPermissions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceListMailboxPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.ListMailboxPermissions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceListMailboxPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListMailboxPermissions']['post']>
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
                (typeof client)['#X-Amz-Target=WorkMailService.ListMailboxPermissions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListMailboxPermissions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListMailboxPermissions']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceListMailboxPermissionsMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceListMobileDeviceAccessOverridesMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.ListMobileDeviceAccessOverrides',
    '/#X-Amz-Target=WorkMailService.ListMobileDeviceAccessOverrides',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceListMobileDeviceAccessOverridesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.ListMobileDeviceAccessOverrides']['post']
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
          (typeof client)['#X-Amz-Target=WorkMailService.ListMobileDeviceAccessOverrides']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.ListMobileDeviceAccessOverrides']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.ListMobileDeviceAccessOverrides']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceListMobileDeviceAccessOverridesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.ListMobileDeviceAccessOverrides'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceListMobileDeviceAccessOverrides<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.ListMobileDeviceAccessOverrides']['post']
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
                (typeof client)['#X-Amz-Target=WorkMailService.ListMobileDeviceAccessOverrides']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListMobileDeviceAccessOverrides']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListMobileDeviceAccessOverrides']['post']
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
      getPostXAmzTargetWorkMailServiceListMobileDeviceAccessOverridesMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceListMobileDeviceAccessRulesMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.ListMobileDeviceAccessRules',
    '/#X-Amz-Target=WorkMailService.ListMobileDeviceAccessRules',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceListMobileDeviceAccessRulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.ListMobileDeviceAccessRules']['post']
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
          (typeof client)['#X-Amz-Target=WorkMailService.ListMobileDeviceAccessRules']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.ListMobileDeviceAccessRules']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.ListMobileDeviceAccessRules']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceListMobileDeviceAccessRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.ListMobileDeviceAccessRules'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceListMobileDeviceAccessRules<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.ListMobileDeviceAccessRules']['post']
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
                (typeof client)['#X-Amz-Target=WorkMailService.ListMobileDeviceAccessRules']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListMobileDeviceAccessRules']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListMobileDeviceAccessRules']['post']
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
      getPostXAmzTargetWorkMailServiceListMobileDeviceAccessRulesMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceListOrganizationsMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.ListOrganizations',
    '/#X-Amz-Target=WorkMailService.ListOrganizations',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceListOrganizationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListOrganizations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListOrganizations']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.ListOrganizations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.ListOrganizations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceListOrganizationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkMailService.ListOrganizations'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceListOrganizations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListOrganizations']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListOrganizations']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListOrganizations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListOrganizations']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceListOrganizationsMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceListResourceDelegatesMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.ListResourceDelegates',
    '/#X-Amz-Target=WorkMailService.ListResourceDelegates',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceListResourceDelegatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListResourceDelegates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListResourceDelegates']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.ListResourceDelegates']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.ListResourceDelegates']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceListResourceDelegatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.ListResourceDelegates'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceListResourceDelegates<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListResourceDelegates']['post']>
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
                (typeof client)['#X-Amz-Target=WorkMailService.ListResourceDelegates']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListResourceDelegates']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListResourceDelegates']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceListResourceDelegatesMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceListResourcesMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.ListResources',
    '/#X-Amz-Target=WorkMailService.ListResources',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceListResourcesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListResources']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListResources']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.ListResources']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.ListResources']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceListResourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkMailService.ListResources'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceListResources<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListResources']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListResources']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListResources']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListResources']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceListResourcesMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.ListTagsForResource',
    '/#X-Amz-Target=WorkMailService.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListTagsForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListTagsForResource']['post']>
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
                (typeof client)['#X-Amz-Target=WorkMailService.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListTagsForResource']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceListTagsForResourceMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceListUsersMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.ListUsers',
    '/#X-Amz-Target=WorkMailService.ListUsers',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceListUsersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListUsers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListUsers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.ListUsers']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.ListUsers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceListUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkMailService.ListUsers'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceListUsers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListUsers']['post']>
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
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListUsers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.ListUsers']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListUsers']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceListUsersMutationOptions<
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

export function getPostXAmzTargetWorkMailServicePutAccessControlRuleMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.PutAccessControlRule',
    '/#X-Amz-Target=WorkMailService.PutAccessControlRule',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServicePutAccessControlRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.PutAccessControlRule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.PutAccessControlRule']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.PutAccessControlRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.PutAccessControlRule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServicePutAccessControlRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.PutAccessControlRule'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServicePutAccessControlRule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.PutAccessControlRule']['post']>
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
                (typeof client)['#X-Amz-Target=WorkMailService.PutAccessControlRule']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.PutAccessControlRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.PutAccessControlRule']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServicePutAccessControlRuleMutationOptions<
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

export function getPostXAmzTargetWorkMailServicePutEmailMonitoringConfigurationMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.PutEmailMonitoringConfiguration',
    '/#X-Amz-Target=WorkMailService.PutEmailMonitoringConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServicePutEmailMonitoringConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.PutEmailMonitoringConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=WorkMailService.PutEmailMonitoringConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.PutEmailMonitoringConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.PutEmailMonitoringConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServicePutEmailMonitoringConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.PutEmailMonitoringConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServicePutEmailMonitoringConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.PutEmailMonitoringConfiguration']['post']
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
                (typeof client)['#X-Amz-Target=WorkMailService.PutEmailMonitoringConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.PutEmailMonitoringConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.PutEmailMonitoringConfiguration']['post']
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
      getPostXAmzTargetWorkMailServicePutEmailMonitoringConfigurationMutationOptions<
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

export function getPostXAmzTargetWorkMailServicePutInboundDmarcSettingsMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.PutInboundDmarcSettings',
    '/#X-Amz-Target=WorkMailService.PutInboundDmarcSettings',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServicePutInboundDmarcSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.PutInboundDmarcSettings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.PutInboundDmarcSettings']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.PutInboundDmarcSettings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.PutInboundDmarcSettings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServicePutInboundDmarcSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.PutInboundDmarcSettings'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServicePutInboundDmarcSettings<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.PutInboundDmarcSettings']['post']>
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
                (typeof client)['#X-Amz-Target=WorkMailService.PutInboundDmarcSettings']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.PutInboundDmarcSettings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.PutInboundDmarcSettings']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServicePutInboundDmarcSettingsMutationOptions<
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

export function getPostXAmzTargetWorkMailServicePutMailboxPermissionsMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.PutMailboxPermissions',
    '/#X-Amz-Target=WorkMailService.PutMailboxPermissions',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServicePutMailboxPermissionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.PutMailboxPermissions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.PutMailboxPermissions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.PutMailboxPermissions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.PutMailboxPermissions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServicePutMailboxPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.PutMailboxPermissions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServicePutMailboxPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.PutMailboxPermissions']['post']>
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
                (typeof client)['#X-Amz-Target=WorkMailService.PutMailboxPermissions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.PutMailboxPermissions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.PutMailboxPermissions']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServicePutMailboxPermissionsMutationOptions<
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

export function getPostXAmzTargetWorkMailServicePutMobileDeviceAccessOverrideMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.PutMobileDeviceAccessOverride',
    '/#X-Amz-Target=WorkMailService.PutMobileDeviceAccessOverride',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServicePutMobileDeviceAccessOverrideMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.PutMobileDeviceAccessOverride']['post']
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
          (typeof client)['#X-Amz-Target=WorkMailService.PutMobileDeviceAccessOverride']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.PutMobileDeviceAccessOverride']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.PutMobileDeviceAccessOverride']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServicePutMobileDeviceAccessOverrideMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.PutMobileDeviceAccessOverride'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServicePutMobileDeviceAccessOverride<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.PutMobileDeviceAccessOverride']['post']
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
                (typeof client)['#X-Amz-Target=WorkMailService.PutMobileDeviceAccessOverride']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.PutMobileDeviceAccessOverride']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.PutMobileDeviceAccessOverride']['post']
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
      getPostXAmzTargetWorkMailServicePutMobileDeviceAccessOverrideMutationOptions<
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

export function getPostXAmzTargetWorkMailServicePutRetentionPolicyMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.PutRetentionPolicy',
    '/#X-Amz-Target=WorkMailService.PutRetentionPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServicePutRetentionPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.PutRetentionPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.PutRetentionPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.PutRetentionPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.PutRetentionPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServicePutRetentionPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkMailService.PutRetentionPolicy'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServicePutRetentionPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.PutRetentionPolicy']['post']>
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
                (typeof client)['#X-Amz-Target=WorkMailService.PutRetentionPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.PutRetentionPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.PutRetentionPolicy']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServicePutRetentionPolicyMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceRegisterMailDomainMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.RegisterMailDomain',
    '/#X-Amz-Target=WorkMailService.RegisterMailDomain',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceRegisterMailDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.RegisterMailDomain']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.RegisterMailDomain']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.RegisterMailDomain']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.RegisterMailDomain']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceRegisterMailDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkMailService.RegisterMailDomain'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceRegisterMailDomain<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.RegisterMailDomain']['post']>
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
                (typeof client)['#X-Amz-Target=WorkMailService.RegisterMailDomain']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.RegisterMailDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.RegisterMailDomain']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceRegisterMailDomainMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceRegisterToWorkMailMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.RegisterToWorkMail',
    '/#X-Amz-Target=WorkMailService.RegisterToWorkMail',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceRegisterToWorkMailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.RegisterToWorkMail']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.RegisterToWorkMail']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.RegisterToWorkMail']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.RegisterToWorkMail']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceRegisterToWorkMailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkMailService.RegisterToWorkMail'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceRegisterToWorkMail<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.RegisterToWorkMail']['post']>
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
                (typeof client)['#X-Amz-Target=WorkMailService.RegisterToWorkMail']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.RegisterToWorkMail']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.RegisterToWorkMail']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceRegisterToWorkMailMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceResetPasswordMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.ResetPassword',
    '/#X-Amz-Target=WorkMailService.ResetPassword',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceResetPasswordMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ResetPassword']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ResetPassword']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.ResetPassword']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.ResetPassword']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceResetPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkMailService.ResetPassword'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceResetPassword<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ResetPassword']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ResetPassword']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ResetPassword']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ResetPassword']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceResetPasswordMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceStartMailboxExportJobMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.StartMailboxExportJob',
    '/#X-Amz-Target=WorkMailService.StartMailboxExportJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceStartMailboxExportJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.StartMailboxExportJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.StartMailboxExportJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.StartMailboxExportJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.StartMailboxExportJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceStartMailboxExportJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.StartMailboxExportJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceStartMailboxExportJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.StartMailboxExportJob']['post']>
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
                (typeof client)['#X-Amz-Target=WorkMailService.StartMailboxExportJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.StartMailboxExportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.StartMailboxExportJob']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceStartMailboxExportJobMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceTagResourceMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.TagResource',
    '/#X-Amz-Target=WorkMailService.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceTagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.TagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkMailService.TagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.TagResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.TagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.TagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceTagResourceMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceTestAvailabilityConfigurationMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.TestAvailabilityConfiguration',
    '/#X-Amz-Target=WorkMailService.TestAvailabilityConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceTestAvailabilityConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.TestAvailabilityConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=WorkMailService.TestAvailabilityConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.TestAvailabilityConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.TestAvailabilityConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceTestAvailabilityConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.TestAvailabilityConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceTestAvailabilityConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.TestAvailabilityConfiguration']['post']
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
                (typeof client)['#X-Amz-Target=WorkMailService.TestAvailabilityConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.TestAvailabilityConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.TestAvailabilityConfiguration']['post']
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
      getPostXAmzTargetWorkMailServiceTestAvailabilityConfigurationMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceUntagResourceMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.UntagResource',
    '/#X-Amz-Target=WorkMailService.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceUntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.UntagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.UntagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceUntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkMailService.UntagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.UntagResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.UntagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.UntagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceUntagResourceMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceUpdateAvailabilityConfigurationMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.UpdateAvailabilityConfiguration',
    '/#X-Amz-Target=WorkMailService.UpdateAvailabilityConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceUpdateAvailabilityConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.UpdateAvailabilityConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=WorkMailService.UpdateAvailabilityConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.UpdateAvailabilityConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.UpdateAvailabilityConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceUpdateAvailabilityConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.UpdateAvailabilityConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceUpdateAvailabilityConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.UpdateAvailabilityConfiguration']['post']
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
                (typeof client)['#X-Amz-Target=WorkMailService.UpdateAvailabilityConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.UpdateAvailabilityConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.UpdateAvailabilityConfiguration']['post']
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
      getPostXAmzTargetWorkMailServiceUpdateAvailabilityConfigurationMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceUpdateDefaultMailDomainMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.UpdateDefaultMailDomain',
    '/#X-Amz-Target=WorkMailService.UpdateDefaultMailDomain',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceUpdateDefaultMailDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.UpdateDefaultMailDomain']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.UpdateDefaultMailDomain']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.UpdateDefaultMailDomain']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.UpdateDefaultMailDomain']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceUpdateDefaultMailDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.UpdateDefaultMailDomain'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceUpdateDefaultMailDomain<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.UpdateDefaultMailDomain']['post']>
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
                (typeof client)['#X-Amz-Target=WorkMailService.UpdateDefaultMailDomain']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.UpdateDefaultMailDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.UpdateDefaultMailDomain']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceUpdateDefaultMailDomainMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceUpdateImpersonationRoleMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.UpdateImpersonationRole',
    '/#X-Amz-Target=WorkMailService.UpdateImpersonationRole',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceUpdateImpersonationRoleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.UpdateImpersonationRole']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.UpdateImpersonationRole']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.UpdateImpersonationRole']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.UpdateImpersonationRole']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceUpdateImpersonationRoleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.UpdateImpersonationRole'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceUpdateImpersonationRole<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.UpdateImpersonationRole']['post']>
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
                (typeof client)['#X-Amz-Target=WorkMailService.UpdateImpersonationRole']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.UpdateImpersonationRole']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.UpdateImpersonationRole']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceUpdateImpersonationRoleMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceUpdateMailboxQuotaMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.UpdateMailboxQuota',
    '/#X-Amz-Target=WorkMailService.UpdateMailboxQuota',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceUpdateMailboxQuotaMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.UpdateMailboxQuota']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.UpdateMailboxQuota']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.UpdateMailboxQuota']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.UpdateMailboxQuota']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceUpdateMailboxQuotaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkMailService.UpdateMailboxQuota'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceUpdateMailboxQuota<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.UpdateMailboxQuota']['post']>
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
                (typeof client)['#X-Amz-Target=WorkMailService.UpdateMailboxQuota']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.UpdateMailboxQuota']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.UpdateMailboxQuota']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceUpdateMailboxQuotaMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceUpdateMobileDeviceAccessRuleMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.UpdateMobileDeviceAccessRule',
    '/#X-Amz-Target=WorkMailService.UpdateMobileDeviceAccessRule',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceUpdateMobileDeviceAccessRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.UpdateMobileDeviceAccessRule']['post']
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
          (typeof client)['#X-Amz-Target=WorkMailService.UpdateMobileDeviceAccessRule']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.UpdateMobileDeviceAccessRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.UpdateMobileDeviceAccessRule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceUpdateMobileDeviceAccessRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.UpdateMobileDeviceAccessRule'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceUpdateMobileDeviceAccessRule<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.UpdateMobileDeviceAccessRule']['post']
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
                (typeof client)['#X-Amz-Target=WorkMailService.UpdateMobileDeviceAccessRule']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.UpdateMobileDeviceAccessRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.UpdateMobileDeviceAccessRule']['post']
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
      getPostXAmzTargetWorkMailServiceUpdateMobileDeviceAccessRuleMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceUpdatePrimaryEmailAddressMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.UpdatePrimaryEmailAddress',
    '/#X-Amz-Target=WorkMailService.UpdatePrimaryEmailAddress',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceUpdatePrimaryEmailAddressMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.UpdatePrimaryEmailAddress']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkMailService.UpdatePrimaryEmailAddress']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.UpdatePrimaryEmailAddress']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.UpdatePrimaryEmailAddress']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceUpdatePrimaryEmailAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkMailService.UpdatePrimaryEmailAddress'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceUpdatePrimaryEmailAddress<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.UpdatePrimaryEmailAddress']['post']>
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
                (typeof client)['#X-Amz-Target=WorkMailService.UpdatePrimaryEmailAddress']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.UpdatePrimaryEmailAddress']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.UpdatePrimaryEmailAddress']['post']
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
      getPostXAmzTargetWorkMailServiceUpdatePrimaryEmailAddressMutationOptions<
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

export function getPostXAmzTargetWorkMailServiceUpdateResourceMutationKey() {
  return [
    '#X-Amz-Target=WorkMailService.UpdateResource',
    '/#X-Amz-Target=WorkMailService.UpdateResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkMailServiceUpdateResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.UpdateResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.UpdateResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.UpdateResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.UpdateResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkMailServiceUpdateResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkMailService.UpdateResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkMailServiceUpdateResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.UpdateResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.UpdateResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.UpdateResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.UpdateResource']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkMailServiceUpdateResourceMutationOptions<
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
