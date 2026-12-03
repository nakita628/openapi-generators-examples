import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostXAmzTargetWorkMailServiceAssociateDelegateToResourceKey() {
  return [
    '#X-Amz-Target=WorkMailService.AssociateDelegateToResource',
    '/#X-Amz-Target=WorkMailService.AssociateDelegateToResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceAssociateDelegateToResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.AssociateDelegateToResource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkMailService.AssociateDelegateToResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.AssociateDelegateToResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.AssociateDelegateToResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceAssociateDelegateToResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkMailService.AssociateDelegateToResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.AssociateDelegateToResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.AssociateDelegateToResource']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.AssociateDelegateToResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.AssociateDelegateToResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.AssociateDelegateToResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceAssociateMemberToGroupKey() {
  return [
    '#X-Amz-Target=WorkMailService.AssociateMemberToGroup',
    '/#X-Amz-Target=WorkMailService.AssociateMemberToGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceAssociateMemberToGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.AssociateMemberToGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.AssociateMemberToGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.AssociateMemberToGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.AssociateMemberToGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceAssociateMemberToGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkMailService.AssociateMemberToGroup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.AssociateMemberToGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.AssociateMemberToGroup']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.AssociateMemberToGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.AssociateMemberToGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.AssociateMemberToGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceAssumeImpersonationRoleKey() {
  return [
    '#X-Amz-Target=WorkMailService.AssumeImpersonationRole',
    '/#X-Amz-Target=WorkMailService.AssumeImpersonationRole',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceAssumeImpersonationRole<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.AssumeImpersonationRole']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.AssumeImpersonationRole']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.AssumeImpersonationRole']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.AssumeImpersonationRole']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceAssumeImpersonationRoleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkMailService.AssumeImpersonationRole']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.AssumeImpersonationRole']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.AssumeImpersonationRole']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.AssumeImpersonationRole']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.AssumeImpersonationRole']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.AssumeImpersonationRole'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceCancelMailboxExportJobKey() {
  return [
    '#X-Amz-Target=WorkMailService.CancelMailboxExportJob',
    '/#X-Amz-Target=WorkMailService.CancelMailboxExportJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceCancelMailboxExportJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.CancelMailboxExportJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.CancelMailboxExportJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.CancelMailboxExportJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.CancelMailboxExportJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceCancelMailboxExportJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkMailService.CancelMailboxExportJob']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.CancelMailboxExportJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.CancelMailboxExportJob']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.CancelMailboxExportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.CancelMailboxExportJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.CancelMailboxExportJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceCreateAliasKey() {
  return [
    '#X-Amz-Target=WorkMailService.CreateAlias',
    '/#X-Amz-Target=WorkMailService.CreateAlias',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceCreateAlias<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.CreateAlias']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.CreateAlias']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.CreateAlias']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.CreateAlias']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceCreateAliasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.CreateAlias']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.CreateAlias']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.CreateAlias']['post']>[1]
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
              (typeof client)['#X-Amz-Target=WorkMailService.CreateAlias']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.CreateAlias']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=WorkMailService.CreateAlias'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceCreateAvailabilityConfigurationKey() {
  return [
    '#X-Amz-Target=WorkMailService.CreateAvailabilityConfiguration',
    '/#X-Amz-Target=WorkMailService.CreateAvailabilityConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceCreateAvailabilityConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.CreateAvailabilityConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkMailService.CreateAvailabilityConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.CreateAvailabilityConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.CreateAvailabilityConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceCreateAvailabilityConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkMailService.CreateAvailabilityConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.CreateAvailabilityConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.CreateAvailabilityConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.CreateAvailabilityConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.CreateAvailabilityConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.CreateAvailabilityConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceCreateGroupKey() {
  return [
    '#X-Amz-Target=WorkMailService.CreateGroup',
    '/#X-Amz-Target=WorkMailService.CreateGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceCreateGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.CreateGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.CreateGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.CreateGroup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.CreateGroup']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceCreateGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.CreateGroup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.CreateGroup']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.CreateGroup']['post']>[1]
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
              (typeof client)['#X-Amz-Target=WorkMailService.CreateGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.CreateGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=WorkMailService.CreateGroup'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceCreateImpersonationRoleKey() {
  return [
    '#X-Amz-Target=WorkMailService.CreateImpersonationRole',
    '/#X-Amz-Target=WorkMailService.CreateImpersonationRole',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceCreateImpersonationRole<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.CreateImpersonationRole']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.CreateImpersonationRole']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.CreateImpersonationRole']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.CreateImpersonationRole']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceCreateImpersonationRoleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkMailService.CreateImpersonationRole']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.CreateImpersonationRole']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.CreateImpersonationRole']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.CreateImpersonationRole']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.CreateImpersonationRole']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.CreateImpersonationRole'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceCreateMobileDeviceAccessRuleKey() {
  return [
    '#X-Amz-Target=WorkMailService.CreateMobileDeviceAccessRule',
    '/#X-Amz-Target=WorkMailService.CreateMobileDeviceAccessRule',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceCreateMobileDeviceAccessRule<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.CreateMobileDeviceAccessRule']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkMailService.CreateMobileDeviceAccessRule']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.CreateMobileDeviceAccessRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.CreateMobileDeviceAccessRule']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceCreateMobileDeviceAccessRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkMailService.CreateMobileDeviceAccessRule']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.CreateMobileDeviceAccessRule']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.CreateMobileDeviceAccessRule']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.CreateMobileDeviceAccessRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.CreateMobileDeviceAccessRule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.CreateMobileDeviceAccessRule'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceCreateOrganizationKey() {
  return [
    '#X-Amz-Target=WorkMailService.CreateOrganization',
    '/#X-Amz-Target=WorkMailService.CreateOrganization',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceCreateOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.CreateOrganization']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.CreateOrganization']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.CreateOrganization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.CreateOrganization']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceCreateOrganizationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.CreateOrganization']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.CreateOrganization']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.CreateOrganization']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.CreateOrganization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.CreateOrganization']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.CreateOrganization'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceCreateResourceKey() {
  return [
    '#X-Amz-Target=WorkMailService.CreateResource',
    '/#X-Amz-Target=WorkMailService.CreateResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceCreateResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.CreateResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.CreateResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.CreateResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.CreateResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceCreateResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.CreateResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.CreateResource']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.CreateResource']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.CreateResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.CreateResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=WorkMailService.CreateResource'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceCreateUserKey() {
  return [
    '#X-Amz-Target=WorkMailService.CreateUser',
    '/#X-Amz-Target=WorkMailService.CreateUser',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceCreateUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.CreateUser']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.CreateUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.CreateUser']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.CreateUser']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceCreateUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.CreateUser']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.CreateUser']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.CreateUser']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.CreateUser']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.CreateUser']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=WorkMailService.CreateUser'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceDeleteAccessControlRuleKey() {
  return [
    '#X-Amz-Target=WorkMailService.DeleteAccessControlRule',
    '/#X-Amz-Target=WorkMailService.DeleteAccessControlRule',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceDeleteAccessControlRule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteAccessControlRule']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteAccessControlRule']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteAccessControlRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteAccessControlRule']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceDeleteAccessControlRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkMailService.DeleteAccessControlRule']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.DeleteAccessControlRule']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.DeleteAccessControlRule']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteAccessControlRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteAccessControlRule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.DeleteAccessControlRule'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceDeleteAliasKey() {
  return [
    '#X-Amz-Target=WorkMailService.DeleteAlias',
    '/#X-Amz-Target=WorkMailService.DeleteAlias',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceDeleteAlias<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteAlias']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteAlias']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.DeleteAlias']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.DeleteAlias']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceDeleteAliasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteAlias']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.DeleteAlias']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.DeleteAlias']['post']>[1]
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
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteAlias']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteAlias']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=WorkMailService.DeleteAlias'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceDeleteAvailabilityConfigurationKey() {
  return [
    '#X-Amz-Target=WorkMailService.DeleteAvailabilityConfiguration',
    '/#X-Amz-Target=WorkMailService.DeleteAvailabilityConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceDeleteAvailabilityConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteAvailabilityConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkMailService.DeleteAvailabilityConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteAvailabilityConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteAvailabilityConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceDeleteAvailabilityConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkMailService.DeleteAvailabilityConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.DeleteAvailabilityConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.DeleteAvailabilityConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteAvailabilityConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteAvailabilityConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.DeleteAvailabilityConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceDeleteEmailMonitoringConfigurationKey() {
  return [
    '#X-Amz-Target=WorkMailService.DeleteEmailMonitoringConfiguration',
    '/#X-Amz-Target=WorkMailService.DeleteEmailMonitoringConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceDeleteEmailMonitoringConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteEmailMonitoringConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkMailService.DeleteEmailMonitoringConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteEmailMonitoringConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteEmailMonitoringConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetWorkMailServiceDeleteEmailMonitoringConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkMailService.DeleteEmailMonitoringConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.DeleteEmailMonitoringConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.DeleteEmailMonitoringConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteEmailMonitoringConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteEmailMonitoringConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.DeleteEmailMonitoringConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceDeleteGroupKey() {
  return [
    '#X-Amz-Target=WorkMailService.DeleteGroup',
    '/#X-Amz-Target=WorkMailService.DeleteGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceDeleteGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.DeleteGroup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.DeleteGroup']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceDeleteGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteGroup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.DeleteGroup']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.DeleteGroup']['post']>[1]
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
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=WorkMailService.DeleteGroup'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceDeleteImpersonationRoleKey() {
  return [
    '#X-Amz-Target=WorkMailService.DeleteImpersonationRole',
    '/#X-Amz-Target=WorkMailService.DeleteImpersonationRole',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceDeleteImpersonationRole<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteImpersonationRole']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteImpersonationRole']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteImpersonationRole']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteImpersonationRole']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceDeleteImpersonationRoleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkMailService.DeleteImpersonationRole']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.DeleteImpersonationRole']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.DeleteImpersonationRole']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteImpersonationRole']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteImpersonationRole']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.DeleteImpersonationRole'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceDeleteMailboxPermissionsKey() {
  return [
    '#X-Amz-Target=WorkMailService.DeleteMailboxPermissions',
    '/#X-Amz-Target=WorkMailService.DeleteMailboxPermissions',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceDeleteMailboxPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteMailboxPermissions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkMailService.DeleteMailboxPermissions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteMailboxPermissions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteMailboxPermissions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceDeleteMailboxPermissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkMailService.DeleteMailboxPermissions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.DeleteMailboxPermissions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.DeleteMailboxPermissions']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteMailboxPermissions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteMailboxPermissions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.DeleteMailboxPermissions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceDeleteMobileDeviceAccessOverrideKey() {
  return [
    '#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessOverride',
    '/#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessOverride',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceDeleteMobileDeviceAccessOverride<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessOverride']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessOverride']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessOverride']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessOverride']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceDeleteMobileDeviceAccessOverrideKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessOverride']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessOverride']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessOverride']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessOverride']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessOverride']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessOverride'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceDeleteMobileDeviceAccessRuleKey() {
  return [
    '#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessRule',
    '/#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessRule',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceDeleteMobileDeviceAccessRule<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessRule']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessRule']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessRule']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceDeleteMobileDeviceAccessRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessRule']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessRule']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessRule']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessRule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessRule'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceDeleteOrganizationKey() {
  return [
    '#X-Amz-Target=WorkMailService.DeleteOrganization',
    '/#X-Amz-Target=WorkMailService.DeleteOrganization',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceDeleteOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteOrganization']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteOrganization']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteOrganization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteOrganization']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceDeleteOrganizationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteOrganization']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.DeleteOrganization']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.DeleteOrganization']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteOrganization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteOrganization']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.DeleteOrganization'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceDeleteResourceKey() {
  return [
    '#X-Amz-Target=WorkMailService.DeleteResource',
    '/#X-Amz-Target=WorkMailService.DeleteResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceDeleteResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.DeleteResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceDeleteResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.DeleteResource']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.DeleteResource']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=WorkMailService.DeleteResource'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceDeleteRetentionPolicyKey() {
  return [
    '#X-Amz-Target=WorkMailService.DeleteRetentionPolicy',
    '/#X-Amz-Target=WorkMailService.DeleteRetentionPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceDeleteRetentionPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteRetentionPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteRetentionPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteRetentionPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeleteRetentionPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceDeleteRetentionPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteRetentionPolicy']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.DeleteRetentionPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.DeleteRetentionPolicy']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteRetentionPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteRetentionPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.DeleteRetentionPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceDeleteUserKey() {
  return [
    '#X-Amz-Target=WorkMailService.DeleteUser',
    '/#X-Amz-Target=WorkMailService.DeleteUser',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceDeleteUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteUser']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.DeleteUser']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.DeleteUser']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceDeleteUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeleteUser']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.DeleteUser']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.DeleteUser']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.DeleteUser']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DeleteUser']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=WorkMailService.DeleteUser'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceDeregisterFromWorkMailKey() {
  return [
    '#X-Amz-Target=WorkMailService.DeregisterFromWorkMail',
    '/#X-Amz-Target=WorkMailService.DeregisterFromWorkMail',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceDeregisterFromWorkMail<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeregisterFromWorkMail']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeregisterFromWorkMail']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeregisterFromWorkMail']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeregisterFromWorkMail']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceDeregisterFromWorkMailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkMailService.DeregisterFromWorkMail']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.DeregisterFromWorkMail']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.DeregisterFromWorkMail']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.DeregisterFromWorkMail']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DeregisterFromWorkMail']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.DeregisterFromWorkMail'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceDeregisterMailDomainKey() {
  return [
    '#X-Amz-Target=WorkMailService.DeregisterMailDomain',
    '/#X-Amz-Target=WorkMailService.DeregisterMailDomain',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceDeregisterMailDomain<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeregisterMailDomain']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeregisterMailDomain']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeregisterMailDomain']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DeregisterMailDomain']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceDeregisterMailDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DeregisterMailDomain']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.DeregisterMailDomain']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.DeregisterMailDomain']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.DeregisterMailDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DeregisterMailDomain']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.DeregisterMailDomain'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceDescribeEmailMonitoringConfigurationKey() {
  return [
    '#X-Amz-Target=WorkMailService.DescribeEmailMonitoringConfiguration',
    '/#X-Amz-Target=WorkMailService.DescribeEmailMonitoringConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceDescribeEmailMonitoringConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.DescribeEmailMonitoringConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkMailService.DescribeEmailMonitoringConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DescribeEmailMonitoringConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DescribeEmailMonitoringConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetWorkMailServiceDescribeEmailMonitoringConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkMailService.DescribeEmailMonitoringConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.DescribeEmailMonitoringConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.DescribeEmailMonitoringConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.DescribeEmailMonitoringConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DescribeEmailMonitoringConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.DescribeEmailMonitoringConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceDescribeGroupKey() {
  return [
    '#X-Amz-Target=WorkMailService.DescribeGroup',
    '/#X-Amz-Target=WorkMailService.DescribeGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceDescribeGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DescribeGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DescribeGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.DescribeGroup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.DescribeGroup']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceDescribeGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DescribeGroup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.DescribeGroup']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.DescribeGroup']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.DescribeGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DescribeGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=WorkMailService.DescribeGroup'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceDescribeInboundDmarcSettingsKey() {
  return [
    '#X-Amz-Target=WorkMailService.DescribeInboundDmarcSettings',
    '/#X-Amz-Target=WorkMailService.DescribeInboundDmarcSettings',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceDescribeInboundDmarcSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.DescribeInboundDmarcSettings']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkMailService.DescribeInboundDmarcSettings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DescribeInboundDmarcSettings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DescribeInboundDmarcSettings']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceDescribeInboundDmarcSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkMailService.DescribeInboundDmarcSettings']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.DescribeInboundDmarcSettings']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.DescribeInboundDmarcSettings']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.DescribeInboundDmarcSettings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DescribeInboundDmarcSettings']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.DescribeInboundDmarcSettings'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceDescribeMailboxExportJobKey() {
  return [
    '#X-Amz-Target=WorkMailService.DescribeMailboxExportJob',
    '/#X-Amz-Target=WorkMailService.DescribeMailboxExportJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceDescribeMailboxExportJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DescribeMailboxExportJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkMailService.DescribeMailboxExportJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DescribeMailboxExportJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DescribeMailboxExportJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceDescribeMailboxExportJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkMailService.DescribeMailboxExportJob']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.DescribeMailboxExportJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.DescribeMailboxExportJob']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.DescribeMailboxExportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DescribeMailboxExportJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.DescribeMailboxExportJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceDescribeOrganizationKey() {
  return [
    '#X-Amz-Target=WorkMailService.DescribeOrganization',
    '/#X-Amz-Target=WorkMailService.DescribeOrganization',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceDescribeOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DescribeOrganization']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DescribeOrganization']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DescribeOrganization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DescribeOrganization']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceDescribeOrganizationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DescribeOrganization']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.DescribeOrganization']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.DescribeOrganization']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.DescribeOrganization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DescribeOrganization']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.DescribeOrganization'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceDescribeResourceKey() {
  return [
    '#X-Amz-Target=WorkMailService.DescribeResource',
    '/#X-Amz-Target=WorkMailService.DescribeResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceDescribeResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DescribeResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DescribeResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.DescribeResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DescribeResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceDescribeResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DescribeResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.DescribeResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.DescribeResource']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.DescribeResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DescribeResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=WorkMailService.DescribeResource'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceDescribeUserKey() {
  return [
    '#X-Amz-Target=WorkMailService.DescribeUser',
    '/#X-Amz-Target=WorkMailService.DescribeUser',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceDescribeUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DescribeUser']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DescribeUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.DescribeUser']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.DescribeUser']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceDescribeUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.DescribeUser']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.DescribeUser']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.DescribeUser']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.DescribeUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DescribeUser']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=WorkMailService.DescribeUser'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceDisassociateDelegateFromResourceKey() {
  return [
    '#X-Amz-Target=WorkMailService.DisassociateDelegateFromResource',
    '/#X-Amz-Target=WorkMailService.DisassociateDelegateFromResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceDisassociateDelegateFromResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.DisassociateDelegateFromResource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkMailService.DisassociateDelegateFromResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DisassociateDelegateFromResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DisassociateDelegateFromResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceDisassociateDelegateFromResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkMailService.DisassociateDelegateFromResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.DisassociateDelegateFromResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.DisassociateDelegateFromResource']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.DisassociateDelegateFromResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DisassociateDelegateFromResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.DisassociateDelegateFromResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceDisassociateMemberFromGroupKey() {
  return [
    '#X-Amz-Target=WorkMailService.DisassociateMemberFromGroup',
    '/#X-Amz-Target=WorkMailService.DisassociateMemberFromGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceDisassociateMemberFromGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.DisassociateMemberFromGroup']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkMailService.DisassociateMemberFromGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DisassociateMemberFromGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.DisassociateMemberFromGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceDisassociateMemberFromGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkMailService.DisassociateMemberFromGroup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.DisassociateMemberFromGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.DisassociateMemberFromGroup']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.DisassociateMemberFromGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.DisassociateMemberFromGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.DisassociateMemberFromGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceGetAccessControlEffectKey() {
  return [
    '#X-Amz-Target=WorkMailService.GetAccessControlEffect',
    '/#X-Amz-Target=WorkMailService.GetAccessControlEffect',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceGetAccessControlEffect<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.GetAccessControlEffect']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.GetAccessControlEffect']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.GetAccessControlEffect']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.GetAccessControlEffect']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceGetAccessControlEffectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkMailService.GetAccessControlEffect']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.GetAccessControlEffect']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.GetAccessControlEffect']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.GetAccessControlEffect']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.GetAccessControlEffect']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.GetAccessControlEffect'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceGetDefaultRetentionPolicyKey() {
  return [
    '#X-Amz-Target=WorkMailService.GetDefaultRetentionPolicy',
    '/#X-Amz-Target=WorkMailService.GetDefaultRetentionPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceGetDefaultRetentionPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.GetDefaultRetentionPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkMailService.GetDefaultRetentionPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.GetDefaultRetentionPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.GetDefaultRetentionPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceGetDefaultRetentionPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkMailService.GetDefaultRetentionPolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.GetDefaultRetentionPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.GetDefaultRetentionPolicy']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.GetDefaultRetentionPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.GetDefaultRetentionPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.GetDefaultRetentionPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceGetImpersonationRoleKey() {
  return [
    '#X-Amz-Target=WorkMailService.GetImpersonationRole',
    '/#X-Amz-Target=WorkMailService.GetImpersonationRole',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceGetImpersonationRole<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.GetImpersonationRole']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.GetImpersonationRole']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.GetImpersonationRole']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.GetImpersonationRole']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceGetImpersonationRoleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.GetImpersonationRole']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.GetImpersonationRole']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.GetImpersonationRole']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.GetImpersonationRole']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.GetImpersonationRole']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.GetImpersonationRole'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceGetImpersonationRoleEffectKey() {
  return [
    '#X-Amz-Target=WorkMailService.GetImpersonationRoleEffect',
    '/#X-Amz-Target=WorkMailService.GetImpersonationRoleEffect',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceGetImpersonationRoleEffect<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.GetImpersonationRoleEffect']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkMailService.GetImpersonationRoleEffect']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.GetImpersonationRoleEffect']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.GetImpersonationRoleEffect']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceGetImpersonationRoleEffectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkMailService.GetImpersonationRoleEffect']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.GetImpersonationRoleEffect']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.GetImpersonationRoleEffect']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.GetImpersonationRoleEffect']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.GetImpersonationRoleEffect']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.GetImpersonationRoleEffect'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceGetMailDomainKey() {
  return [
    '#X-Amz-Target=WorkMailService.GetMailDomain',
    '/#X-Amz-Target=WorkMailService.GetMailDomain',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceGetMailDomain<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.GetMailDomain']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.GetMailDomain']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.GetMailDomain']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.GetMailDomain']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceGetMailDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.GetMailDomain']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.GetMailDomain']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.GetMailDomain']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.GetMailDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.GetMailDomain']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=WorkMailService.GetMailDomain'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceGetMailboxDetailsKey() {
  return [
    '#X-Amz-Target=WorkMailService.GetMailboxDetails',
    '/#X-Amz-Target=WorkMailService.GetMailboxDetails',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceGetMailboxDetails<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.GetMailboxDetails']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.GetMailboxDetails']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.GetMailboxDetails']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.GetMailboxDetails']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceGetMailboxDetailsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.GetMailboxDetails']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.GetMailboxDetails']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.GetMailboxDetails']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.GetMailboxDetails']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.GetMailboxDetails']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.GetMailboxDetails'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceGetMobileDeviceAccessEffectKey() {
  return [
    '#X-Amz-Target=WorkMailService.GetMobileDeviceAccessEffect',
    '/#X-Amz-Target=WorkMailService.GetMobileDeviceAccessEffect',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceGetMobileDeviceAccessEffect<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.GetMobileDeviceAccessEffect']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkMailService.GetMobileDeviceAccessEffect']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.GetMobileDeviceAccessEffect']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.GetMobileDeviceAccessEffect']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceGetMobileDeviceAccessEffectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkMailService.GetMobileDeviceAccessEffect']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.GetMobileDeviceAccessEffect']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.GetMobileDeviceAccessEffect']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.GetMobileDeviceAccessEffect']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.GetMobileDeviceAccessEffect']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.GetMobileDeviceAccessEffect'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceGetMobileDeviceAccessOverrideKey() {
  return [
    '#X-Amz-Target=WorkMailService.GetMobileDeviceAccessOverride',
    '/#X-Amz-Target=WorkMailService.GetMobileDeviceAccessOverride',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceGetMobileDeviceAccessOverride<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.GetMobileDeviceAccessOverride']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkMailService.GetMobileDeviceAccessOverride']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.GetMobileDeviceAccessOverride']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.GetMobileDeviceAccessOverride']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceGetMobileDeviceAccessOverrideKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkMailService.GetMobileDeviceAccessOverride']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.GetMobileDeviceAccessOverride']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.GetMobileDeviceAccessOverride']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.GetMobileDeviceAccessOverride']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.GetMobileDeviceAccessOverride']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.GetMobileDeviceAccessOverride'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceListAccessControlRulesKey() {
  return [
    '#X-Amz-Target=WorkMailService.ListAccessControlRules',
    '/#X-Amz-Target=WorkMailService.ListAccessControlRules',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceListAccessControlRules<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListAccessControlRules']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListAccessControlRules']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.ListAccessControlRules']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.ListAccessControlRules']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceListAccessControlRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkMailService.ListAccessControlRules']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.ListAccessControlRules']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.ListAccessControlRules']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.ListAccessControlRules']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListAccessControlRules']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.ListAccessControlRules'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceListAliasesKey() {
  return [
    '#X-Amz-Target=WorkMailService.ListAliases',
    '/#X-Amz-Target=WorkMailService.ListAliases',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceListAliases<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListAliases']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListAliases']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.ListAliases']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.ListAliases']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceListAliasesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListAliases']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.ListAliases']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.ListAliases']['post']>[1]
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
              (typeof client)['#X-Amz-Target=WorkMailService.ListAliases']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListAliases']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=WorkMailService.ListAliases'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceListAvailabilityConfigurationsKey() {
  return [
    '#X-Amz-Target=WorkMailService.ListAvailabilityConfigurations',
    '/#X-Amz-Target=WorkMailService.ListAvailabilityConfigurations',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceListAvailabilityConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.ListAvailabilityConfigurations']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkMailService.ListAvailabilityConfigurations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.ListAvailabilityConfigurations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.ListAvailabilityConfigurations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceListAvailabilityConfigurationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkMailService.ListAvailabilityConfigurations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.ListAvailabilityConfigurations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.ListAvailabilityConfigurations']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.ListAvailabilityConfigurations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListAvailabilityConfigurations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.ListAvailabilityConfigurations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceListGroupMembersKey() {
  return [
    '#X-Amz-Target=WorkMailService.ListGroupMembers',
    '/#X-Amz-Target=WorkMailService.ListGroupMembers',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceListGroupMembers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListGroupMembers']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListGroupMembers']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.ListGroupMembers']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.ListGroupMembers']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceListGroupMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListGroupMembers']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.ListGroupMembers']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.ListGroupMembers']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.ListGroupMembers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListGroupMembers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=WorkMailService.ListGroupMembers'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceListGroupsKey() {
  return [
    '#X-Amz-Target=WorkMailService.ListGroups',
    '/#X-Amz-Target=WorkMailService.ListGroups',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceListGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListGroups']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.ListGroups']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.ListGroups']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceListGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListGroups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.ListGroups']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.ListGroups']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.ListGroups']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListGroups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=WorkMailService.ListGroups'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceListImpersonationRolesKey() {
  return [
    '#X-Amz-Target=WorkMailService.ListImpersonationRoles',
    '/#X-Amz-Target=WorkMailService.ListImpersonationRoles',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceListImpersonationRoles<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListImpersonationRoles']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListImpersonationRoles']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.ListImpersonationRoles']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.ListImpersonationRoles']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceListImpersonationRolesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkMailService.ListImpersonationRoles']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.ListImpersonationRoles']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.ListImpersonationRoles']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.ListImpersonationRoles']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListImpersonationRoles']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.ListImpersonationRoles'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceListMailDomainsKey() {
  return [
    '#X-Amz-Target=WorkMailService.ListMailDomains',
    '/#X-Amz-Target=WorkMailService.ListMailDomains',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceListMailDomains<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListMailDomains']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListMailDomains']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.ListMailDomains']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.ListMailDomains']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceListMailDomainsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListMailDomains']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.ListMailDomains']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.ListMailDomains']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.ListMailDomains']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListMailDomains']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=WorkMailService.ListMailDomains'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceListMailboxExportJobsKey() {
  return [
    '#X-Amz-Target=WorkMailService.ListMailboxExportJobs',
    '/#X-Amz-Target=WorkMailService.ListMailboxExportJobs',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceListMailboxExportJobs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListMailboxExportJobs']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListMailboxExportJobs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.ListMailboxExportJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.ListMailboxExportJobs']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceListMailboxExportJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListMailboxExportJobs']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.ListMailboxExportJobs']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.ListMailboxExportJobs']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.ListMailboxExportJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListMailboxExportJobs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.ListMailboxExportJobs'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceListMailboxPermissionsKey() {
  return [
    '#X-Amz-Target=WorkMailService.ListMailboxPermissions',
    '/#X-Amz-Target=WorkMailService.ListMailboxPermissions',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceListMailboxPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListMailboxPermissions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListMailboxPermissions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.ListMailboxPermissions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.ListMailboxPermissions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceListMailboxPermissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkMailService.ListMailboxPermissions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.ListMailboxPermissions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.ListMailboxPermissions']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.ListMailboxPermissions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListMailboxPermissions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.ListMailboxPermissions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceListMobileDeviceAccessOverridesKey() {
  return [
    '#X-Amz-Target=WorkMailService.ListMobileDeviceAccessOverrides',
    '/#X-Amz-Target=WorkMailService.ListMobileDeviceAccessOverrides',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceListMobileDeviceAccessOverrides<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.ListMobileDeviceAccessOverrides']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkMailService.ListMobileDeviceAccessOverrides']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.ListMobileDeviceAccessOverrides']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.ListMobileDeviceAccessOverrides']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceListMobileDeviceAccessOverridesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkMailService.ListMobileDeviceAccessOverrides']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.ListMobileDeviceAccessOverrides']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.ListMobileDeviceAccessOverrides']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.ListMobileDeviceAccessOverrides']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListMobileDeviceAccessOverrides']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.ListMobileDeviceAccessOverrides'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceListMobileDeviceAccessRulesKey() {
  return [
    '#X-Amz-Target=WorkMailService.ListMobileDeviceAccessRules',
    '/#X-Amz-Target=WorkMailService.ListMobileDeviceAccessRules',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceListMobileDeviceAccessRules<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.ListMobileDeviceAccessRules']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkMailService.ListMobileDeviceAccessRules']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.ListMobileDeviceAccessRules']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.ListMobileDeviceAccessRules']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceListMobileDeviceAccessRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkMailService.ListMobileDeviceAccessRules']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.ListMobileDeviceAccessRules']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.ListMobileDeviceAccessRules']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.ListMobileDeviceAccessRules']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListMobileDeviceAccessRules']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.ListMobileDeviceAccessRules'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceListOrganizationsKey() {
  return [
    '#X-Amz-Target=WorkMailService.ListOrganizations',
    '/#X-Amz-Target=WorkMailService.ListOrganizations',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceListOrganizations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListOrganizations']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListOrganizations']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.ListOrganizations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.ListOrganizations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceListOrganizationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListOrganizations']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.ListOrganizations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.ListOrganizations']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.ListOrganizations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListOrganizations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.ListOrganizations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceListResourceDelegatesKey() {
  return [
    '#X-Amz-Target=WorkMailService.ListResourceDelegates',
    '/#X-Amz-Target=WorkMailService.ListResourceDelegates',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceListResourceDelegates<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListResourceDelegates']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListResourceDelegates']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.ListResourceDelegates']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.ListResourceDelegates']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceListResourceDelegatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListResourceDelegates']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.ListResourceDelegates']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.ListResourceDelegates']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.ListResourceDelegates']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListResourceDelegates']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.ListResourceDelegates'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceListResourcesKey() {
  return [
    '#X-Amz-Target=WorkMailService.ListResources',
    '/#X-Amz-Target=WorkMailService.ListResources',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceListResources<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListResources']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListResources']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.ListResources']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.ListResources']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceListResourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListResources']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.ListResources']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.ListResources']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.ListResources']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListResources']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=WorkMailService.ListResources'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceListTagsForResourceKey() {
  return [
    '#X-Amz-Target=WorkMailService.ListTagsForResource',
    '/#X-Amz-Target=WorkMailService.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListTagsForResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListTagsForResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.ListTagsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.ListTagsForResource']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.ListTagsForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceListUsersKey() {
  return [
    '#X-Amz-Target=WorkMailService.ListUsers',
    '/#X-Amz-Target=WorkMailService.ListUsers',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceListUsers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListUsers']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListUsers']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.ListUsers']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.ListUsers']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceListUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ListUsers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.ListUsers']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.ListUsers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.ListUsers']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ListUsers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=WorkMailService.ListUsers'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServicePutAccessControlRuleKey() {
  return [
    '#X-Amz-Target=WorkMailService.PutAccessControlRule',
    '/#X-Amz-Target=WorkMailService.PutAccessControlRule',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServicePutAccessControlRule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.PutAccessControlRule']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.PutAccessControlRule']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.PutAccessControlRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.PutAccessControlRule']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServicePutAccessControlRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.PutAccessControlRule']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.PutAccessControlRule']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.PutAccessControlRule']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.PutAccessControlRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.PutAccessControlRule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.PutAccessControlRule'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServicePutEmailMonitoringConfigurationKey() {
  return [
    '#X-Amz-Target=WorkMailService.PutEmailMonitoringConfiguration',
    '/#X-Amz-Target=WorkMailService.PutEmailMonitoringConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServicePutEmailMonitoringConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.PutEmailMonitoringConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkMailService.PutEmailMonitoringConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.PutEmailMonitoringConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.PutEmailMonitoringConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServicePutEmailMonitoringConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkMailService.PutEmailMonitoringConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.PutEmailMonitoringConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.PutEmailMonitoringConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.PutEmailMonitoringConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.PutEmailMonitoringConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.PutEmailMonitoringConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServicePutInboundDmarcSettingsKey() {
  return [
    '#X-Amz-Target=WorkMailService.PutInboundDmarcSettings',
    '/#X-Amz-Target=WorkMailService.PutInboundDmarcSettings',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServicePutInboundDmarcSettings<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.PutInboundDmarcSettings']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.PutInboundDmarcSettings']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.PutInboundDmarcSettings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.PutInboundDmarcSettings']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServicePutInboundDmarcSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkMailService.PutInboundDmarcSettings']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.PutInboundDmarcSettings']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.PutInboundDmarcSettings']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.PutInboundDmarcSettings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.PutInboundDmarcSettings']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.PutInboundDmarcSettings'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServicePutMailboxPermissionsKey() {
  return [
    '#X-Amz-Target=WorkMailService.PutMailboxPermissions',
    '/#X-Amz-Target=WorkMailService.PutMailboxPermissions',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServicePutMailboxPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.PutMailboxPermissions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.PutMailboxPermissions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.PutMailboxPermissions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.PutMailboxPermissions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServicePutMailboxPermissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.PutMailboxPermissions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.PutMailboxPermissions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.PutMailboxPermissions']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.PutMailboxPermissions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.PutMailboxPermissions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.PutMailboxPermissions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServicePutMobileDeviceAccessOverrideKey() {
  return [
    '#X-Amz-Target=WorkMailService.PutMobileDeviceAccessOverride',
    '/#X-Amz-Target=WorkMailService.PutMobileDeviceAccessOverride',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServicePutMobileDeviceAccessOverride<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.PutMobileDeviceAccessOverride']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkMailService.PutMobileDeviceAccessOverride']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.PutMobileDeviceAccessOverride']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.PutMobileDeviceAccessOverride']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServicePutMobileDeviceAccessOverrideKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkMailService.PutMobileDeviceAccessOverride']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.PutMobileDeviceAccessOverride']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.PutMobileDeviceAccessOverride']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.PutMobileDeviceAccessOverride']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.PutMobileDeviceAccessOverride']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.PutMobileDeviceAccessOverride'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServicePutRetentionPolicyKey() {
  return [
    '#X-Amz-Target=WorkMailService.PutRetentionPolicy',
    '/#X-Amz-Target=WorkMailService.PutRetentionPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServicePutRetentionPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.PutRetentionPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.PutRetentionPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.PutRetentionPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.PutRetentionPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServicePutRetentionPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.PutRetentionPolicy']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.PutRetentionPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.PutRetentionPolicy']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.PutRetentionPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.PutRetentionPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.PutRetentionPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceRegisterMailDomainKey() {
  return [
    '#X-Amz-Target=WorkMailService.RegisterMailDomain',
    '/#X-Amz-Target=WorkMailService.RegisterMailDomain',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceRegisterMailDomain<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.RegisterMailDomain']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.RegisterMailDomain']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.RegisterMailDomain']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.RegisterMailDomain']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceRegisterMailDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.RegisterMailDomain']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.RegisterMailDomain']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.RegisterMailDomain']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.RegisterMailDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.RegisterMailDomain']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.RegisterMailDomain'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceRegisterToWorkMailKey() {
  return [
    '#X-Amz-Target=WorkMailService.RegisterToWorkMail',
    '/#X-Amz-Target=WorkMailService.RegisterToWorkMail',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceRegisterToWorkMail<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.RegisterToWorkMail']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.RegisterToWorkMail']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.RegisterToWorkMail']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.RegisterToWorkMail']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceRegisterToWorkMailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.RegisterToWorkMail']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.RegisterToWorkMail']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.RegisterToWorkMail']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.RegisterToWorkMail']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.RegisterToWorkMail']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.RegisterToWorkMail'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceResetPasswordKey() {
  return [
    '#X-Amz-Target=WorkMailService.ResetPassword',
    '/#X-Amz-Target=WorkMailService.ResetPassword',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceResetPassword<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ResetPassword']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ResetPassword']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.ResetPassword']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.ResetPassword']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceResetPasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.ResetPassword']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.ResetPassword']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.ResetPassword']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.ResetPassword']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.ResetPassword']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=WorkMailService.ResetPassword'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceStartMailboxExportJobKey() {
  return [
    '#X-Amz-Target=WorkMailService.StartMailboxExportJob',
    '/#X-Amz-Target=WorkMailService.StartMailboxExportJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceStartMailboxExportJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.StartMailboxExportJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.StartMailboxExportJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.StartMailboxExportJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.StartMailboxExportJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceStartMailboxExportJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.StartMailboxExportJob']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.StartMailboxExportJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.StartMailboxExportJob']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.StartMailboxExportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.StartMailboxExportJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.StartMailboxExportJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceTagResourceKey() {
  return [
    '#X-Amz-Target=WorkMailService.TagResource',
    '/#X-Amz-Target=WorkMailService.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.TagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.TagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceTagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.TagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.TagResource']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.TagResource']['post']>[1]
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
              (typeof client)['#X-Amz-Target=WorkMailService.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.TagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=WorkMailService.TagResource'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceTestAvailabilityConfigurationKey() {
  return [
    '#X-Amz-Target=WorkMailService.TestAvailabilityConfiguration',
    '/#X-Amz-Target=WorkMailService.TestAvailabilityConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceTestAvailabilityConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.TestAvailabilityConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkMailService.TestAvailabilityConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.TestAvailabilityConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.TestAvailabilityConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceTestAvailabilityConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkMailService.TestAvailabilityConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.TestAvailabilityConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.TestAvailabilityConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.TestAvailabilityConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.TestAvailabilityConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.TestAvailabilityConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceUntagResourceKey() {
  return [
    '#X-Amz-Target=WorkMailService.UntagResource',
    '/#X-Amz-Target=WorkMailService.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.UntagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.UntagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.UntagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceUntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.UntagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.UntagResource']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.UntagResource']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=WorkMailService.UntagResource'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceUpdateAvailabilityConfigurationKey() {
  return [
    '#X-Amz-Target=WorkMailService.UpdateAvailabilityConfiguration',
    '/#X-Amz-Target=WorkMailService.UpdateAvailabilityConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceUpdateAvailabilityConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.UpdateAvailabilityConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkMailService.UpdateAvailabilityConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.UpdateAvailabilityConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.UpdateAvailabilityConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceUpdateAvailabilityConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkMailService.UpdateAvailabilityConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.UpdateAvailabilityConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.UpdateAvailabilityConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.UpdateAvailabilityConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.UpdateAvailabilityConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.UpdateAvailabilityConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceUpdateDefaultMailDomainKey() {
  return [
    '#X-Amz-Target=WorkMailService.UpdateDefaultMailDomain',
    '/#X-Amz-Target=WorkMailService.UpdateDefaultMailDomain',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceUpdateDefaultMailDomain<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.UpdateDefaultMailDomain']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.UpdateDefaultMailDomain']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.UpdateDefaultMailDomain']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.UpdateDefaultMailDomain']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceUpdateDefaultMailDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkMailService.UpdateDefaultMailDomain']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.UpdateDefaultMailDomain']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.UpdateDefaultMailDomain']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.UpdateDefaultMailDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.UpdateDefaultMailDomain']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.UpdateDefaultMailDomain'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceUpdateImpersonationRoleKey() {
  return [
    '#X-Amz-Target=WorkMailService.UpdateImpersonationRole',
    '/#X-Amz-Target=WorkMailService.UpdateImpersonationRole',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceUpdateImpersonationRole<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.UpdateImpersonationRole']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.UpdateImpersonationRole']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.UpdateImpersonationRole']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.UpdateImpersonationRole']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceUpdateImpersonationRoleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkMailService.UpdateImpersonationRole']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.UpdateImpersonationRole']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.UpdateImpersonationRole']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.UpdateImpersonationRole']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.UpdateImpersonationRole']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.UpdateImpersonationRole'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceUpdateMailboxQuotaKey() {
  return [
    '#X-Amz-Target=WorkMailService.UpdateMailboxQuota',
    '/#X-Amz-Target=WorkMailService.UpdateMailboxQuota',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceUpdateMailboxQuota<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.UpdateMailboxQuota']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.UpdateMailboxQuota']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.UpdateMailboxQuota']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.UpdateMailboxQuota']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceUpdateMailboxQuotaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.UpdateMailboxQuota']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.UpdateMailboxQuota']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.UpdateMailboxQuota']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.UpdateMailboxQuota']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.UpdateMailboxQuota']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.UpdateMailboxQuota'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceUpdateMobileDeviceAccessRuleKey() {
  return [
    '#X-Amz-Target=WorkMailService.UpdateMobileDeviceAccessRule',
    '/#X-Amz-Target=WorkMailService.UpdateMobileDeviceAccessRule',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceUpdateMobileDeviceAccessRule<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkMailService.UpdateMobileDeviceAccessRule']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkMailService.UpdateMobileDeviceAccessRule']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.UpdateMobileDeviceAccessRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.UpdateMobileDeviceAccessRule']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceUpdateMobileDeviceAccessRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkMailService.UpdateMobileDeviceAccessRule']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.UpdateMobileDeviceAccessRule']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.UpdateMobileDeviceAccessRule']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.UpdateMobileDeviceAccessRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.UpdateMobileDeviceAccessRule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.UpdateMobileDeviceAccessRule'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceUpdatePrimaryEmailAddressKey() {
  return [
    '#X-Amz-Target=WorkMailService.UpdatePrimaryEmailAddress',
    '/#X-Amz-Target=WorkMailService.UpdatePrimaryEmailAddress',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceUpdatePrimaryEmailAddress<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.UpdatePrimaryEmailAddress']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkMailService.UpdatePrimaryEmailAddress']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.UpdatePrimaryEmailAddress']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.UpdatePrimaryEmailAddress']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceUpdatePrimaryEmailAddressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkMailService.UpdatePrimaryEmailAddress']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.UpdatePrimaryEmailAddress']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.UpdatePrimaryEmailAddress']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.UpdatePrimaryEmailAddress']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.UpdatePrimaryEmailAddress']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkMailService.UpdatePrimaryEmailAddress'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkMailServiceUpdateResourceKey() {
  return [
    '#X-Amz-Target=WorkMailService.UpdateResource',
    '/#X-Amz-Target=WorkMailService.UpdateResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkMailServiceUpdateResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.UpdateResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.UpdateResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.UpdateResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkMailService.UpdateResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkMailServiceUpdateResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=WorkMailService.UpdateResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=WorkMailService.UpdateResource']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkMailService.UpdateResource']['post']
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
              (typeof client)['#X-Amz-Target=WorkMailService.UpdateResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkMailService.UpdateResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=WorkMailService.UpdateResource'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
