import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetWorkspacesServiceAssociateConnectionAliasKey() {
  return ['#X-Amz-Target=WorkspacesService.AssociateConnectionAlias'] as const
}

export function getXAmzTargetWorkspacesServiceAssociateIpGroupsKey() {
  return ['#X-Amz-Target=WorkspacesService.AssociateIpGroups'] as const
}

export function getXAmzTargetWorkspacesServiceAuthorizeIpRulesKey() {
  return ['#X-Amz-Target=WorkspacesService.AuthorizeIpRules'] as const
}

export function getXAmzTargetWorkspacesServiceCopyWorkspaceImageKey() {
  return ['#X-Amz-Target=WorkspacesService.CopyWorkspaceImage'] as const
}

export function getXAmzTargetWorkspacesServiceCreateConnectClientAddInKey() {
  return ['#X-Amz-Target=WorkspacesService.CreateConnectClientAddIn'] as const
}

export function getXAmzTargetWorkspacesServiceCreateConnectionAliasKey() {
  return ['#X-Amz-Target=WorkspacesService.CreateConnectionAlias'] as const
}

export function getXAmzTargetWorkspacesServiceCreateIpGroupKey() {
  return ['#X-Amz-Target=WorkspacesService.CreateIpGroup'] as const
}

export function getXAmzTargetWorkspacesServiceCreateStandbyWorkspacesKey() {
  return ['#X-Amz-Target=WorkspacesService.CreateStandbyWorkspaces'] as const
}

export function getXAmzTargetWorkspacesServiceCreateTagsKey() {
  return ['#X-Amz-Target=WorkspacesService.CreateTags'] as const
}

export function getXAmzTargetWorkspacesServiceCreateUpdatedWorkspaceImageKey() {
  return ['#X-Amz-Target=WorkspacesService.CreateUpdatedWorkspaceImage'] as const
}

export function getXAmzTargetWorkspacesServiceCreateWorkspaceBundleKey() {
  return ['#X-Amz-Target=WorkspacesService.CreateWorkspaceBundle'] as const
}

export function getXAmzTargetWorkspacesServiceCreateWorkspaceImageKey() {
  return ['#X-Amz-Target=WorkspacesService.CreateWorkspaceImage'] as const
}

export function getXAmzTargetWorkspacesServiceCreateWorkspacesKey() {
  return ['#X-Amz-Target=WorkspacesService.CreateWorkspaces'] as const
}

export function getXAmzTargetWorkspacesServiceDeleteClientBrandingKey() {
  return ['#X-Amz-Target=WorkspacesService.DeleteClientBranding'] as const
}

export function getXAmzTargetWorkspacesServiceDeleteConnectClientAddInKey() {
  return ['#X-Amz-Target=WorkspacesService.DeleteConnectClientAddIn'] as const
}

export function getXAmzTargetWorkspacesServiceDeleteConnectionAliasKey() {
  return ['#X-Amz-Target=WorkspacesService.DeleteConnectionAlias'] as const
}

export function getXAmzTargetWorkspacesServiceDeleteIpGroupKey() {
  return ['#X-Amz-Target=WorkspacesService.DeleteIpGroup'] as const
}

export function getXAmzTargetWorkspacesServiceDeleteTagsKey() {
  return ['#X-Amz-Target=WorkspacesService.DeleteTags'] as const
}

export function getXAmzTargetWorkspacesServiceDeleteWorkspaceBundleKey() {
  return ['#X-Amz-Target=WorkspacesService.DeleteWorkspaceBundle'] as const
}

export function getXAmzTargetWorkspacesServiceDeleteWorkspaceImageKey() {
  return ['#X-Amz-Target=WorkspacesService.DeleteWorkspaceImage'] as const
}

export function getXAmzTargetWorkspacesServiceDeregisterWorkspaceDirectoryKey() {
  return ['#X-Amz-Target=WorkspacesService.DeregisterWorkspaceDirectory'] as const
}

export function getXAmzTargetWorkspacesServiceDescribeAccountKey() {
  return ['#X-Amz-Target=WorkspacesService.DescribeAccount'] as const
}

export function getXAmzTargetWorkspacesServiceDescribeAccountModificationsKey() {
  return ['#X-Amz-Target=WorkspacesService.DescribeAccountModifications'] as const
}

export function getXAmzTargetWorkspacesServiceDescribeClientBrandingKey() {
  return ['#X-Amz-Target=WorkspacesService.DescribeClientBranding'] as const
}

export function getXAmzTargetWorkspacesServiceDescribeClientPropertiesKey() {
  return ['#X-Amz-Target=WorkspacesService.DescribeClientProperties'] as const
}

export function getXAmzTargetWorkspacesServiceDescribeConnectClientAddInsKey() {
  return ['#X-Amz-Target=WorkspacesService.DescribeConnectClientAddIns'] as const
}

export function getXAmzTargetWorkspacesServiceDescribeConnectionAliasPermissionsKey() {
  return ['#X-Amz-Target=WorkspacesService.DescribeConnectionAliasPermissions'] as const
}

export function getXAmzTargetWorkspacesServiceDescribeConnectionAliasesKey() {
  return ['#X-Amz-Target=WorkspacesService.DescribeConnectionAliases'] as const
}

export function getXAmzTargetWorkspacesServiceDescribeIpGroupsKey() {
  return ['#X-Amz-Target=WorkspacesService.DescribeIpGroups'] as const
}

export function getXAmzTargetWorkspacesServiceDescribeTagsKey() {
  return ['#X-Amz-Target=WorkspacesService.DescribeTags'] as const
}

export function getXAmzTargetWorkspacesServiceDescribeWorkspaceBundlesKey() {
  return ['#X-Amz-Target=WorkspacesService.DescribeWorkspaceBundles'] as const
}

export function getXAmzTargetWorkspacesServiceDescribeWorkspaceDirectoriesKey() {
  return ['#X-Amz-Target=WorkspacesService.DescribeWorkspaceDirectories'] as const
}

export function getXAmzTargetWorkspacesServiceDescribeWorkspaceImagePermissionsKey() {
  return ['#X-Amz-Target=WorkspacesService.DescribeWorkspaceImagePermissions'] as const
}

export function getXAmzTargetWorkspacesServiceDescribeWorkspaceImagesKey() {
  return ['#X-Amz-Target=WorkspacesService.DescribeWorkspaceImages'] as const
}

export function getXAmzTargetWorkspacesServiceDescribeWorkspaceSnapshotsKey() {
  return ['#X-Amz-Target=WorkspacesService.DescribeWorkspaceSnapshots'] as const
}

export function getXAmzTargetWorkspacesServiceDescribeWorkspacesKey() {
  return ['#X-Amz-Target=WorkspacesService.DescribeWorkspaces'] as const
}

export function getXAmzTargetWorkspacesServiceDescribeWorkspacesConnectionStatusKey() {
  return ['#X-Amz-Target=WorkspacesService.DescribeWorkspacesConnectionStatus'] as const
}

export function getXAmzTargetWorkspacesServiceDisassociateConnectionAliasKey() {
  return ['#X-Amz-Target=WorkspacesService.DisassociateConnectionAlias'] as const
}

export function getXAmzTargetWorkspacesServiceDisassociateIpGroupsKey() {
  return ['#X-Amz-Target=WorkspacesService.DisassociateIpGroups'] as const
}

export function getXAmzTargetWorkspacesServiceImportClientBrandingKey() {
  return ['#X-Amz-Target=WorkspacesService.ImportClientBranding'] as const
}

export function getXAmzTargetWorkspacesServiceImportWorkspaceImageKey() {
  return ['#X-Amz-Target=WorkspacesService.ImportWorkspaceImage'] as const
}

export function getXAmzTargetWorkspacesServiceListAvailableManagementCidrRangesKey() {
  return ['#X-Amz-Target=WorkspacesService.ListAvailableManagementCidrRanges'] as const
}

export function getXAmzTargetWorkspacesServiceMigrateWorkspaceKey() {
  return ['#X-Amz-Target=WorkspacesService.MigrateWorkspace'] as const
}

export function getXAmzTargetWorkspacesServiceModifyAccountKey() {
  return ['#X-Amz-Target=WorkspacesService.ModifyAccount'] as const
}

export function getXAmzTargetWorkspacesServiceModifyCertificateBasedAuthPropertiesKey() {
  return ['#X-Amz-Target=WorkspacesService.ModifyCertificateBasedAuthProperties'] as const
}

export function getXAmzTargetWorkspacesServiceModifyClientPropertiesKey() {
  return ['#X-Amz-Target=WorkspacesService.ModifyClientProperties'] as const
}

export function getXAmzTargetWorkspacesServiceModifySamlPropertiesKey() {
  return ['#X-Amz-Target=WorkspacesService.ModifySamlProperties'] as const
}

export function getXAmzTargetWorkspacesServiceModifySelfservicePermissionsKey() {
  return ['#X-Amz-Target=WorkspacesService.ModifySelfservicePermissions'] as const
}

export function getXAmzTargetWorkspacesServiceModifyWorkspaceAccessPropertiesKey() {
  return ['#X-Amz-Target=WorkspacesService.ModifyWorkspaceAccessProperties'] as const
}

export function getXAmzTargetWorkspacesServiceModifyWorkspaceCreationPropertiesKey() {
  return ['#X-Amz-Target=WorkspacesService.ModifyWorkspaceCreationProperties'] as const
}

export function getXAmzTargetWorkspacesServiceModifyWorkspacePropertiesKey() {
  return ['#X-Amz-Target=WorkspacesService.ModifyWorkspaceProperties'] as const
}

export function getXAmzTargetWorkspacesServiceModifyWorkspaceStateKey() {
  return ['#X-Amz-Target=WorkspacesService.ModifyWorkspaceState'] as const
}

export function getXAmzTargetWorkspacesServiceRebootWorkspacesKey() {
  return ['#X-Amz-Target=WorkspacesService.RebootWorkspaces'] as const
}

export function getXAmzTargetWorkspacesServiceRebuildWorkspacesKey() {
  return ['#X-Amz-Target=WorkspacesService.RebuildWorkspaces'] as const
}

export function getXAmzTargetWorkspacesServiceRegisterWorkspaceDirectoryKey() {
  return ['#X-Amz-Target=WorkspacesService.RegisterWorkspaceDirectory'] as const
}

export function getXAmzTargetWorkspacesServiceRestoreWorkspaceKey() {
  return ['#X-Amz-Target=WorkspacesService.RestoreWorkspace'] as const
}

export function getXAmzTargetWorkspacesServiceRevokeIpRulesKey() {
  return ['#X-Amz-Target=WorkspacesService.RevokeIpRules'] as const
}

export function getXAmzTargetWorkspacesServiceStartWorkspacesKey() {
  return ['#X-Amz-Target=WorkspacesService.StartWorkspaces'] as const
}

export function getXAmzTargetWorkspacesServiceStopWorkspacesKey() {
  return ['#X-Amz-Target=WorkspacesService.StopWorkspaces'] as const
}

export function getXAmzTargetWorkspacesServiceTerminateWorkspacesKey() {
  return ['#X-Amz-Target=WorkspacesService.TerminateWorkspaces'] as const
}

export function getXAmzTargetWorkspacesServiceUpdateConnectClientAddInKey() {
  return ['#X-Amz-Target=WorkspacesService.UpdateConnectClientAddIn'] as const
}

export function getXAmzTargetWorkspacesServiceUpdateConnectionAliasPermissionKey() {
  return ['#X-Amz-Target=WorkspacesService.UpdateConnectionAliasPermission'] as const
}

export function getXAmzTargetWorkspacesServiceUpdateRulesOfIpGroupKey() {
  return ['#X-Amz-Target=WorkspacesService.UpdateRulesOfIpGroup'] as const
}

export function getXAmzTargetWorkspacesServiceUpdateWorkspaceBundleKey() {
  return ['#X-Amz-Target=WorkspacesService.UpdateWorkspaceBundle'] as const
}

export function getXAmzTargetWorkspacesServiceUpdateWorkspaceImagePermissionKey() {
  return ['#X-Amz-Target=WorkspacesService.UpdateWorkspaceImagePermission'] as const
}

export function getPostXAmzTargetWorkspacesServiceAssociateConnectionAliasMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.AssociateConnectionAlias',
    '/#X-Amz-Target=WorkspacesService.AssociateConnectionAlias',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceAssociateConnectionAliasMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.AssociateConnectionAlias']['post']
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
          (typeof client)['#X-Amz-Target=WorkspacesService.AssociateConnectionAlias']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.AssociateConnectionAlias']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.AssociateConnectionAlias']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceAssociateConnectionAliasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.AssociateConnectionAlias'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceAssociateConnectionAlias<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.AssociateConnectionAlias']['post']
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
                (typeof client)['#X-Amz-Target=WorkspacesService.AssociateConnectionAlias']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.AssociateConnectionAlias']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.AssociateConnectionAlias']['post']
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
      getPostXAmzTargetWorkspacesServiceAssociateConnectionAliasMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceAssociateIpGroupsMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.AssociateIpGroups',
    '/#X-Amz-Target=WorkspacesService.AssociateIpGroups',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceAssociateIpGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.AssociateIpGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.AssociateIpGroups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.AssociateIpGroups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.AssociateIpGroups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceAssociateIpGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.AssociateIpGroups'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceAssociateIpGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.AssociateIpGroups']['post']>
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
                (typeof client)['#X-Amz-Target=WorkspacesService.AssociateIpGroups']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.AssociateIpGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.AssociateIpGroups']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkspacesServiceAssociateIpGroupsMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceAuthorizeIpRulesMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.AuthorizeIpRules',
    '/#X-Amz-Target=WorkspacesService.AuthorizeIpRules',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceAuthorizeIpRulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.AuthorizeIpRules']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.AuthorizeIpRules']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.AuthorizeIpRules']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.AuthorizeIpRules']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceAuthorizeIpRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkspacesService.AuthorizeIpRules'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceAuthorizeIpRules<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.AuthorizeIpRules']['post']>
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
                (typeof client)['#X-Amz-Target=WorkspacesService.AuthorizeIpRules']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.AuthorizeIpRules']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.AuthorizeIpRules']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkspacesServiceAuthorizeIpRulesMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceCopyWorkspaceImageMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.CopyWorkspaceImage',
    '/#X-Amz-Target=WorkspacesService.CopyWorkspaceImage',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceCopyWorkspaceImageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.CopyWorkspaceImage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.CopyWorkspaceImage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.CopyWorkspaceImage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.CopyWorkspaceImage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceCopyWorkspaceImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.CopyWorkspaceImage'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceCopyWorkspaceImage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.CopyWorkspaceImage']['post']>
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
                (typeof client)['#X-Amz-Target=WorkspacesService.CopyWorkspaceImage']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.CopyWorkspaceImage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.CopyWorkspaceImage']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkspacesServiceCopyWorkspaceImageMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceCreateConnectClientAddInMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.CreateConnectClientAddIn',
    '/#X-Amz-Target=WorkspacesService.CreateConnectClientAddIn',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceCreateConnectClientAddInMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.CreateConnectClientAddIn']['post']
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
          (typeof client)['#X-Amz-Target=WorkspacesService.CreateConnectClientAddIn']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.CreateConnectClientAddIn']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.CreateConnectClientAddIn']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceCreateConnectClientAddInMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.CreateConnectClientAddIn'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceCreateConnectClientAddIn<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.CreateConnectClientAddIn']['post']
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
                (typeof client)['#X-Amz-Target=WorkspacesService.CreateConnectClientAddIn']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.CreateConnectClientAddIn']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.CreateConnectClientAddIn']['post']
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
      getPostXAmzTargetWorkspacesServiceCreateConnectClientAddInMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceCreateConnectionAliasMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.CreateConnectionAlias',
    '/#X-Amz-Target=WorkspacesService.CreateConnectionAlias',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceCreateConnectionAliasMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.CreateConnectionAlias']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.CreateConnectionAlias']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.CreateConnectionAlias']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.CreateConnectionAlias']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceCreateConnectionAliasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.CreateConnectionAlias'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceCreateConnectionAlias<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.CreateConnectionAlias']['post']>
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
                (typeof client)['#X-Amz-Target=WorkspacesService.CreateConnectionAlias']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.CreateConnectionAlias']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.CreateConnectionAlias']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkspacesServiceCreateConnectionAliasMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceCreateIpGroupMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.CreateIpGroup',
    '/#X-Amz-Target=WorkspacesService.CreateIpGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceCreateIpGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.CreateIpGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.CreateIpGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkspacesService.CreateIpGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.CreateIpGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceCreateIpGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkspacesService.CreateIpGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceCreateIpGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.CreateIpGroup']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.CreateIpGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.CreateIpGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.CreateIpGroup']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkspacesServiceCreateIpGroupMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceCreateStandbyWorkspacesMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.CreateStandbyWorkspaces',
    '/#X-Amz-Target=WorkspacesService.CreateStandbyWorkspaces',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceCreateStandbyWorkspacesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.CreateStandbyWorkspaces']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkspacesService.CreateStandbyWorkspaces']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.CreateStandbyWorkspaces']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.CreateStandbyWorkspaces']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceCreateStandbyWorkspacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.CreateStandbyWorkspaces'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceCreateStandbyWorkspaces<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.CreateStandbyWorkspaces']['post']>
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
                (typeof client)['#X-Amz-Target=WorkspacesService.CreateStandbyWorkspaces']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.CreateStandbyWorkspaces']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.CreateStandbyWorkspaces']['post']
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
      getPostXAmzTargetWorkspacesServiceCreateStandbyWorkspacesMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceCreateTagsMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.CreateTags',
    '/#X-Amz-Target=WorkspacesService.CreateTags',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceCreateTagsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.CreateTags']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.CreateTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkspacesService.CreateTags']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=WorkspacesService.CreateTags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceCreateTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkspacesService.CreateTags'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceCreateTags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.CreateTags']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.CreateTags']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.CreateTags']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.CreateTags']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkspacesServiceCreateTagsMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceCreateUpdatedWorkspaceImageMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.CreateUpdatedWorkspaceImage',
    '/#X-Amz-Target=WorkspacesService.CreateUpdatedWorkspaceImage',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceCreateUpdatedWorkspaceImageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.CreateUpdatedWorkspaceImage']['post']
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
          (typeof client)['#X-Amz-Target=WorkspacesService.CreateUpdatedWorkspaceImage']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.CreateUpdatedWorkspaceImage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.CreateUpdatedWorkspaceImage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceCreateUpdatedWorkspaceImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.CreateUpdatedWorkspaceImage'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceCreateUpdatedWorkspaceImage<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.CreateUpdatedWorkspaceImage']['post']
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
                (typeof client)['#X-Amz-Target=WorkspacesService.CreateUpdatedWorkspaceImage']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.CreateUpdatedWorkspaceImage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.CreateUpdatedWorkspaceImage']['post']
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
      getPostXAmzTargetWorkspacesServiceCreateUpdatedWorkspaceImageMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceCreateWorkspaceBundleMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.CreateWorkspaceBundle',
    '/#X-Amz-Target=WorkspacesService.CreateWorkspaceBundle',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceCreateWorkspaceBundleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaceBundle']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaceBundle']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaceBundle']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaceBundle']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceCreateWorkspaceBundleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.CreateWorkspaceBundle'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceCreateWorkspaceBundle<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaceBundle']['post']>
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
                (typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaceBundle']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaceBundle']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaceBundle']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkspacesServiceCreateWorkspaceBundleMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceCreateWorkspaceImageMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.CreateWorkspaceImage',
    '/#X-Amz-Target=WorkspacesService.CreateWorkspaceImage',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceCreateWorkspaceImageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaceImage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaceImage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaceImage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaceImage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceCreateWorkspaceImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.CreateWorkspaceImage'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceCreateWorkspaceImage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaceImage']['post']>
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
                (typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaceImage']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaceImage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaceImage']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkspacesServiceCreateWorkspaceImageMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceCreateWorkspacesMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.CreateWorkspaces',
    '/#X-Amz-Target=WorkspacesService.CreateWorkspaces',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceCreateWorkspacesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaces']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaces']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaces']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaces']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceCreateWorkspacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkspacesService.CreateWorkspaces'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceCreateWorkspaces<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaces']['post']>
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
                (typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaces']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaces']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaces']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkspacesServiceCreateWorkspacesMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceDeleteClientBrandingMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DeleteClientBranding',
    '/#X-Amz-Target=WorkspacesService.DeleteClientBranding',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceDeleteClientBrandingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DeleteClientBranding']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DeleteClientBranding']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DeleteClientBranding']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DeleteClientBranding']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceDeleteClientBrandingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.DeleteClientBranding'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceDeleteClientBranding<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DeleteClientBranding']['post']>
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
                (typeof client)['#X-Amz-Target=WorkspacesService.DeleteClientBranding']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DeleteClientBranding']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DeleteClientBranding']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkspacesServiceDeleteClientBrandingMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceDeleteConnectClientAddInMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DeleteConnectClientAddIn',
    '/#X-Amz-Target=WorkspacesService.DeleteConnectClientAddIn',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceDeleteConnectClientAddInMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.DeleteConnectClientAddIn']['post']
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
          (typeof client)['#X-Amz-Target=WorkspacesService.DeleteConnectClientAddIn']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DeleteConnectClientAddIn']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DeleteConnectClientAddIn']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceDeleteConnectClientAddInMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.DeleteConnectClientAddIn'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceDeleteConnectClientAddIn<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.DeleteConnectClientAddIn']['post']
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
                (typeof client)['#X-Amz-Target=WorkspacesService.DeleteConnectClientAddIn']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DeleteConnectClientAddIn']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DeleteConnectClientAddIn']['post']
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
      getPostXAmzTargetWorkspacesServiceDeleteConnectClientAddInMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceDeleteConnectionAliasMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DeleteConnectionAlias',
    '/#X-Amz-Target=WorkspacesService.DeleteConnectionAlias',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceDeleteConnectionAliasMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DeleteConnectionAlias']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DeleteConnectionAlias']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DeleteConnectionAlias']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DeleteConnectionAlias']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceDeleteConnectionAliasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.DeleteConnectionAlias'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceDeleteConnectionAlias<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DeleteConnectionAlias']['post']>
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
                (typeof client)['#X-Amz-Target=WorkspacesService.DeleteConnectionAlias']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DeleteConnectionAlias']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DeleteConnectionAlias']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkspacesServiceDeleteConnectionAliasMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceDeleteIpGroupMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DeleteIpGroup',
    '/#X-Amz-Target=WorkspacesService.DeleteIpGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceDeleteIpGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DeleteIpGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DeleteIpGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkspacesService.DeleteIpGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DeleteIpGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceDeleteIpGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkspacesService.DeleteIpGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceDeleteIpGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DeleteIpGroup']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DeleteIpGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DeleteIpGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DeleteIpGroup']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkspacesServiceDeleteIpGroupMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceDeleteTagsMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DeleteTags',
    '/#X-Amz-Target=WorkspacesService.DeleteTags',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceDeleteTagsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DeleteTags']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DeleteTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkspacesService.DeleteTags']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=WorkspacesService.DeleteTags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceDeleteTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkspacesService.DeleteTags'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceDeleteTags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DeleteTags']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DeleteTags']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DeleteTags']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DeleteTags']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkspacesServiceDeleteTagsMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceDeleteWorkspaceBundleMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DeleteWorkspaceBundle',
    '/#X-Amz-Target=WorkspacesService.DeleteWorkspaceBundle',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceDeleteWorkspaceBundleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DeleteWorkspaceBundle']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DeleteWorkspaceBundle']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DeleteWorkspaceBundle']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DeleteWorkspaceBundle']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceDeleteWorkspaceBundleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.DeleteWorkspaceBundle'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceDeleteWorkspaceBundle<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DeleteWorkspaceBundle']['post']>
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
                (typeof client)['#X-Amz-Target=WorkspacesService.DeleteWorkspaceBundle']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DeleteWorkspaceBundle']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DeleteWorkspaceBundle']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkspacesServiceDeleteWorkspaceBundleMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceDeleteWorkspaceImageMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DeleteWorkspaceImage',
    '/#X-Amz-Target=WorkspacesService.DeleteWorkspaceImage',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceDeleteWorkspaceImageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DeleteWorkspaceImage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DeleteWorkspaceImage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DeleteWorkspaceImage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DeleteWorkspaceImage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceDeleteWorkspaceImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.DeleteWorkspaceImage'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceDeleteWorkspaceImage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DeleteWorkspaceImage']['post']>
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
                (typeof client)['#X-Amz-Target=WorkspacesService.DeleteWorkspaceImage']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DeleteWorkspaceImage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DeleteWorkspaceImage']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkspacesServiceDeleteWorkspaceImageMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceDeregisterWorkspaceDirectoryMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DeregisterWorkspaceDirectory',
    '/#X-Amz-Target=WorkspacesService.DeregisterWorkspaceDirectory',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceDeregisterWorkspaceDirectoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.DeregisterWorkspaceDirectory']['post']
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
          (typeof client)['#X-Amz-Target=WorkspacesService.DeregisterWorkspaceDirectory']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DeregisterWorkspaceDirectory']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DeregisterWorkspaceDirectory']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceDeregisterWorkspaceDirectoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.DeregisterWorkspaceDirectory'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceDeregisterWorkspaceDirectory<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.DeregisterWorkspaceDirectory']['post']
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
                (typeof client)['#X-Amz-Target=WorkspacesService.DeregisterWorkspaceDirectory']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DeregisterWorkspaceDirectory']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DeregisterWorkspaceDirectory']['post']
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
      getPostXAmzTargetWorkspacesServiceDeregisterWorkspaceDirectoryMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceDescribeAccountMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DescribeAccount',
    '/#X-Amz-Target=WorkspacesService.DescribeAccount',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceDescribeAccountMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DescribeAccount']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DescribeAccount']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeAccount']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeAccount']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceDescribeAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkspacesService.DescribeAccount'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceDescribeAccount<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DescribeAccount']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DescribeAccount']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeAccount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeAccount']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkspacesServiceDescribeAccountMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceDescribeAccountModificationsMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DescribeAccountModifications',
    '/#X-Amz-Target=WorkspacesService.DescribeAccountModifications',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceDescribeAccountModificationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeAccountModifications']['post']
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
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeAccountModifications']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeAccountModifications']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeAccountModifications']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceDescribeAccountModificationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.DescribeAccountModifications'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceDescribeAccountModifications<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeAccountModifications']['post']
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
                (typeof client)['#X-Amz-Target=WorkspacesService.DescribeAccountModifications']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeAccountModifications']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeAccountModifications']['post']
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
      getPostXAmzTargetWorkspacesServiceDescribeAccountModificationsMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceDescribeClientBrandingMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DescribeClientBranding',
    '/#X-Amz-Target=WorkspacesService.DescribeClientBranding',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceDescribeClientBrandingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DescribeClientBranding']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeClientBranding']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeClientBranding']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeClientBranding']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceDescribeClientBrandingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.DescribeClientBranding'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceDescribeClientBranding<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DescribeClientBranding']['post']>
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
                (typeof client)['#X-Amz-Target=WorkspacesService.DescribeClientBranding']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeClientBranding']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeClientBranding']['post']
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
      getPostXAmzTargetWorkspacesServiceDescribeClientBrandingMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceDescribeClientPropertiesMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DescribeClientProperties',
    '/#X-Amz-Target=WorkspacesService.DescribeClientProperties',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceDescribeClientPropertiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeClientProperties']['post']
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
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeClientProperties']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeClientProperties']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeClientProperties']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceDescribeClientPropertiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.DescribeClientProperties'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceDescribeClientProperties<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeClientProperties']['post']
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
                (typeof client)['#X-Amz-Target=WorkspacesService.DescribeClientProperties']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeClientProperties']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeClientProperties']['post']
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
      getPostXAmzTargetWorkspacesServiceDescribeClientPropertiesMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceDescribeConnectClientAddInsMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DescribeConnectClientAddIns',
    '/#X-Amz-Target=WorkspacesService.DescribeConnectClientAddIns',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceDescribeConnectClientAddInsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectClientAddIns']['post']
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
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectClientAddIns']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectClientAddIns']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectClientAddIns']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceDescribeConnectClientAddInsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.DescribeConnectClientAddIns'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceDescribeConnectClientAddIns<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectClientAddIns']['post']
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
                (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectClientAddIns']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectClientAddIns']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectClientAddIns']['post']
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
      getPostXAmzTargetWorkspacesServiceDescribeConnectClientAddInsMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceDescribeConnectionAliasPermissionsMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DescribeConnectionAliasPermissions',
    '/#X-Amz-Target=WorkspacesService.DescribeConnectionAliasPermissions',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceDescribeConnectionAliasPermissionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectionAliasPermissions']['post']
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
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectionAliasPermissions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectionAliasPermissions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectionAliasPermissions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceDescribeConnectionAliasPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.DescribeConnectionAliasPermissions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceDescribeConnectionAliasPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectionAliasPermissions']['post']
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
                (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectionAliasPermissions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectionAliasPermissions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectionAliasPermissions']['post']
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
      getPostXAmzTargetWorkspacesServiceDescribeConnectionAliasPermissionsMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceDescribeConnectionAliasesMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DescribeConnectionAliases',
    '/#X-Amz-Target=WorkspacesService.DescribeConnectionAliases',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceDescribeConnectionAliasesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectionAliases']['post']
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
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectionAliases']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectionAliases']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectionAliases']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceDescribeConnectionAliasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.DescribeConnectionAliases'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceDescribeConnectionAliases<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectionAliases']['post']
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
                (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectionAliases']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectionAliases']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectionAliases']['post']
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
      getPostXAmzTargetWorkspacesServiceDescribeConnectionAliasesMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceDescribeIpGroupsMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DescribeIpGroups',
    '/#X-Amz-Target=WorkspacesService.DescribeIpGroups',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceDescribeIpGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DescribeIpGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DescribeIpGroups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeIpGroups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeIpGroups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceDescribeIpGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkspacesService.DescribeIpGroups'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceDescribeIpGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DescribeIpGroups']['post']>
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
                (typeof client)['#X-Amz-Target=WorkspacesService.DescribeIpGroups']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeIpGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeIpGroups']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkspacesServiceDescribeIpGroupsMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceDescribeTagsMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DescribeTags',
    '/#X-Amz-Target=WorkspacesService.DescribeTags',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceDescribeTagsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DescribeTags']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DescribeTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkspacesService.DescribeTags']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeTags']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceDescribeTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkspacesService.DescribeTags'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceDescribeTags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DescribeTags']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DescribeTags']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeTags']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeTags']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkspacesServiceDescribeTagsMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceDescribeWorkspaceBundlesMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DescribeWorkspaceBundles',
    '/#X-Amz-Target=WorkspacesService.DescribeWorkspaceBundles',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceDescribeWorkspaceBundlesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceBundles']['post']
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
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceBundles']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceBundles']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceBundles']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceDescribeWorkspaceBundlesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.DescribeWorkspaceBundles'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceDescribeWorkspaceBundles<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceBundles']['post']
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
                (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceBundles']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceBundles']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceBundles']['post']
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
      getPostXAmzTargetWorkspacesServiceDescribeWorkspaceBundlesMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceDescribeWorkspaceDirectoriesMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DescribeWorkspaceDirectories',
    '/#X-Amz-Target=WorkspacesService.DescribeWorkspaceDirectories',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceDescribeWorkspaceDirectoriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceDirectories']['post']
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
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceDirectories']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceDirectories']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceDirectories']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceDescribeWorkspaceDirectoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.DescribeWorkspaceDirectories'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceDescribeWorkspaceDirectories<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceDirectories']['post']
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
                (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceDirectories']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceDirectories']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceDirectories']['post']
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
      getPostXAmzTargetWorkspacesServiceDescribeWorkspaceDirectoriesMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceDescribeWorkspaceImagePermissionsMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DescribeWorkspaceImagePermissions',
    '/#X-Amz-Target=WorkspacesService.DescribeWorkspaceImagePermissions',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceDescribeWorkspaceImagePermissionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceImagePermissions']['post']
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
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceImagePermissions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceImagePermissions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceImagePermissions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceDescribeWorkspaceImagePermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.DescribeWorkspaceImagePermissions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceDescribeWorkspaceImagePermissions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceImagePermissions']['post']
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
                (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceImagePermissions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceImagePermissions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceImagePermissions']['post']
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
      getPostXAmzTargetWorkspacesServiceDescribeWorkspaceImagePermissionsMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceDescribeWorkspaceImagesMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DescribeWorkspaceImages',
    '/#X-Amz-Target=WorkspacesService.DescribeWorkspaceImages',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceDescribeWorkspaceImagesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceImages']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceImages']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceImages']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceImages']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceDescribeWorkspaceImagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.DescribeWorkspaceImages'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceDescribeWorkspaceImages<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceImages']['post']>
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
                (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceImages']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceImages']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceImages']['post']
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
      getPostXAmzTargetWorkspacesServiceDescribeWorkspaceImagesMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceDescribeWorkspaceSnapshotsMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DescribeWorkspaceSnapshots',
    '/#X-Amz-Target=WorkspacesService.DescribeWorkspaceSnapshots',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceDescribeWorkspaceSnapshotsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceSnapshots']['post']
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
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceSnapshots']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceSnapshots']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceSnapshots']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceDescribeWorkspaceSnapshotsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.DescribeWorkspaceSnapshots'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceDescribeWorkspaceSnapshots<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceSnapshots']['post']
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
                (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceSnapshots']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceSnapshots']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceSnapshots']['post']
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
      getPostXAmzTargetWorkspacesServiceDescribeWorkspaceSnapshotsMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceDescribeWorkspacesMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DescribeWorkspaces',
    '/#X-Amz-Target=WorkspacesService.DescribeWorkspaces',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceDescribeWorkspacesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaces']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaces']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaces']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaces']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceDescribeWorkspacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.DescribeWorkspaces'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceDescribeWorkspaces<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaces']['post']>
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
                (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaces']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaces']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaces']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkspacesServiceDescribeWorkspacesMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceDescribeWorkspacesConnectionStatusMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DescribeWorkspacesConnectionStatus',
    '/#X-Amz-Target=WorkspacesService.DescribeWorkspacesConnectionStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceDescribeWorkspacesConnectionStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspacesConnectionStatus']['post']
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
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspacesConnectionStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspacesConnectionStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspacesConnectionStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceDescribeWorkspacesConnectionStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.DescribeWorkspacesConnectionStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceDescribeWorkspacesConnectionStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspacesConnectionStatus']['post']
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
                (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspacesConnectionStatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspacesConnectionStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspacesConnectionStatus']['post']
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
      getPostXAmzTargetWorkspacesServiceDescribeWorkspacesConnectionStatusMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceDisassociateConnectionAliasMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DisassociateConnectionAlias',
    '/#X-Amz-Target=WorkspacesService.DisassociateConnectionAlias',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceDisassociateConnectionAliasMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.DisassociateConnectionAlias']['post']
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
          (typeof client)['#X-Amz-Target=WorkspacesService.DisassociateConnectionAlias']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DisassociateConnectionAlias']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DisassociateConnectionAlias']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceDisassociateConnectionAliasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.DisassociateConnectionAlias'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceDisassociateConnectionAlias<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.DisassociateConnectionAlias']['post']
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
                (typeof client)['#X-Amz-Target=WorkspacesService.DisassociateConnectionAlias']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DisassociateConnectionAlias']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DisassociateConnectionAlias']['post']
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
      getPostXAmzTargetWorkspacesServiceDisassociateConnectionAliasMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceDisassociateIpGroupsMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DisassociateIpGroups',
    '/#X-Amz-Target=WorkspacesService.DisassociateIpGroups',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceDisassociateIpGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DisassociateIpGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DisassociateIpGroups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DisassociateIpGroups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DisassociateIpGroups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceDisassociateIpGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.DisassociateIpGroups'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceDisassociateIpGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DisassociateIpGroups']['post']>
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
                (typeof client)['#X-Amz-Target=WorkspacesService.DisassociateIpGroups']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DisassociateIpGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DisassociateIpGroups']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkspacesServiceDisassociateIpGroupsMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceImportClientBrandingMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.ImportClientBranding',
    '/#X-Amz-Target=WorkspacesService.ImportClientBranding',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceImportClientBrandingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.ImportClientBranding']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.ImportClientBranding']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ImportClientBranding']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ImportClientBranding']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceImportClientBrandingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.ImportClientBranding'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceImportClientBranding<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.ImportClientBranding']['post']>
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
                (typeof client)['#X-Amz-Target=WorkspacesService.ImportClientBranding']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.ImportClientBranding']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.ImportClientBranding']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkspacesServiceImportClientBrandingMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceImportWorkspaceImageMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.ImportWorkspaceImage',
    '/#X-Amz-Target=WorkspacesService.ImportWorkspaceImage',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceImportWorkspaceImageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.ImportWorkspaceImage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.ImportWorkspaceImage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ImportWorkspaceImage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ImportWorkspaceImage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceImportWorkspaceImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.ImportWorkspaceImage'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceImportWorkspaceImage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.ImportWorkspaceImage']['post']>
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
                (typeof client)['#X-Amz-Target=WorkspacesService.ImportWorkspaceImage']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.ImportWorkspaceImage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.ImportWorkspaceImage']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkspacesServiceImportWorkspaceImageMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceListAvailableManagementCidrRangesMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.ListAvailableManagementCidrRanges',
    '/#X-Amz-Target=WorkspacesService.ListAvailableManagementCidrRanges',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceListAvailableManagementCidrRangesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.ListAvailableManagementCidrRanges']['post']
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
          (typeof client)['#X-Amz-Target=WorkspacesService.ListAvailableManagementCidrRanges']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ListAvailableManagementCidrRanges']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ListAvailableManagementCidrRanges']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceListAvailableManagementCidrRangesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.ListAvailableManagementCidrRanges'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceListAvailableManagementCidrRanges<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.ListAvailableManagementCidrRanges']['post']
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
                (typeof client)['#X-Amz-Target=WorkspacesService.ListAvailableManagementCidrRanges']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.ListAvailableManagementCidrRanges']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.ListAvailableManagementCidrRanges']['post']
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
      getPostXAmzTargetWorkspacesServiceListAvailableManagementCidrRangesMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceMigrateWorkspaceMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.MigrateWorkspace',
    '/#X-Amz-Target=WorkspacesService.MigrateWorkspace',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceMigrateWorkspaceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.MigrateWorkspace']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.MigrateWorkspace']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.MigrateWorkspace']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.MigrateWorkspace']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceMigrateWorkspaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkspacesService.MigrateWorkspace'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceMigrateWorkspace<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.MigrateWorkspace']['post']>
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
                (typeof client)['#X-Amz-Target=WorkspacesService.MigrateWorkspace']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.MigrateWorkspace']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.MigrateWorkspace']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkspacesServiceMigrateWorkspaceMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceModifyAccountMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.ModifyAccount',
    '/#X-Amz-Target=WorkspacesService.ModifyAccount',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceModifyAccountMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.ModifyAccount']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.ModifyAccount']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkspacesService.ModifyAccount']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifyAccount']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceModifyAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkspacesService.ModifyAccount'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceModifyAccount<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.ModifyAccount']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.ModifyAccount']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.ModifyAccount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.ModifyAccount']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkspacesServiceModifyAccountMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceModifyCertificateBasedAuthPropertiesMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.ModifyCertificateBasedAuthProperties',
    '/#X-Amz-Target=WorkspacesService.ModifyCertificateBasedAuthProperties',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceModifyCertificateBasedAuthPropertiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifyCertificateBasedAuthProperties']['post']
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
          (typeof client)['#X-Amz-Target=WorkspacesService.ModifyCertificateBasedAuthProperties']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifyCertificateBasedAuthProperties']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifyCertificateBasedAuthProperties']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetWorkspacesServiceModifyCertificateBasedAuthPropertiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.ModifyCertificateBasedAuthProperties'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceModifyCertificateBasedAuthProperties<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifyCertificateBasedAuthProperties']['post']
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
                (typeof client)['#X-Amz-Target=WorkspacesService.ModifyCertificateBasedAuthProperties']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.ModifyCertificateBasedAuthProperties']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.ModifyCertificateBasedAuthProperties']['post']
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
      getPostXAmzTargetWorkspacesServiceModifyCertificateBasedAuthPropertiesMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceModifyClientPropertiesMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.ModifyClientProperties',
    '/#X-Amz-Target=WorkspacesService.ModifyClientProperties',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceModifyClientPropertiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.ModifyClientProperties']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkspacesService.ModifyClientProperties']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifyClientProperties']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifyClientProperties']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceModifyClientPropertiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.ModifyClientProperties'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceModifyClientProperties<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.ModifyClientProperties']['post']>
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
                (typeof client)['#X-Amz-Target=WorkspacesService.ModifyClientProperties']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.ModifyClientProperties']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.ModifyClientProperties']['post']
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
      getPostXAmzTargetWorkspacesServiceModifyClientPropertiesMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceModifySamlPropertiesMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.ModifySamlProperties',
    '/#X-Amz-Target=WorkspacesService.ModifySamlProperties',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceModifySamlPropertiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.ModifySamlProperties']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.ModifySamlProperties']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifySamlProperties']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifySamlProperties']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceModifySamlPropertiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.ModifySamlProperties'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceModifySamlProperties<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.ModifySamlProperties']['post']>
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
                (typeof client)['#X-Amz-Target=WorkspacesService.ModifySamlProperties']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.ModifySamlProperties']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.ModifySamlProperties']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkspacesServiceModifySamlPropertiesMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceModifySelfservicePermissionsMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.ModifySelfservicePermissions',
    '/#X-Amz-Target=WorkspacesService.ModifySelfservicePermissions',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceModifySelfservicePermissionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifySelfservicePermissions']['post']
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
          (typeof client)['#X-Amz-Target=WorkspacesService.ModifySelfservicePermissions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifySelfservicePermissions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifySelfservicePermissions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceModifySelfservicePermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.ModifySelfservicePermissions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceModifySelfservicePermissions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifySelfservicePermissions']['post']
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
                (typeof client)['#X-Amz-Target=WorkspacesService.ModifySelfservicePermissions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.ModifySelfservicePermissions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.ModifySelfservicePermissions']['post']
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
      getPostXAmzTargetWorkspacesServiceModifySelfservicePermissionsMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceModifyWorkspaceAccessPropertiesMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.ModifyWorkspaceAccessProperties',
    '/#X-Amz-Target=WorkspacesService.ModifyWorkspaceAccessProperties',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceModifyWorkspaceAccessPropertiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceAccessProperties']['post']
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
          (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceAccessProperties']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceAccessProperties']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceAccessProperties']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceModifyWorkspaceAccessPropertiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.ModifyWorkspaceAccessProperties'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceModifyWorkspaceAccessProperties<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceAccessProperties']['post']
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
                (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceAccessProperties']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceAccessProperties']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceAccessProperties']['post']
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
      getPostXAmzTargetWorkspacesServiceModifyWorkspaceAccessPropertiesMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceModifyWorkspaceCreationPropertiesMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.ModifyWorkspaceCreationProperties',
    '/#X-Amz-Target=WorkspacesService.ModifyWorkspaceCreationProperties',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceModifyWorkspaceCreationPropertiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceCreationProperties']['post']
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
          (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceCreationProperties']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceCreationProperties']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceCreationProperties']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceModifyWorkspaceCreationPropertiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.ModifyWorkspaceCreationProperties'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceModifyWorkspaceCreationProperties<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceCreationProperties']['post']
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
                (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceCreationProperties']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceCreationProperties']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceCreationProperties']['post']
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
      getPostXAmzTargetWorkspacesServiceModifyWorkspaceCreationPropertiesMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceModifyWorkspacePropertiesMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.ModifyWorkspaceProperties',
    '/#X-Amz-Target=WorkspacesService.ModifyWorkspaceProperties',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceModifyWorkspacePropertiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceProperties']['post']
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
          (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceProperties']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceProperties']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceProperties']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceModifyWorkspacePropertiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.ModifyWorkspaceProperties'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceModifyWorkspaceProperties<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceProperties']['post']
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
                (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceProperties']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceProperties']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceProperties']['post']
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
      getPostXAmzTargetWorkspacesServiceModifyWorkspacePropertiesMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceModifyWorkspaceStateMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.ModifyWorkspaceState',
    '/#X-Amz-Target=WorkspacesService.ModifyWorkspaceState',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceModifyWorkspaceStateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceState']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceState']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceState']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceState']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceModifyWorkspaceStateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.ModifyWorkspaceState'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceModifyWorkspaceState<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceState']['post']>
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
                (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceState']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceState']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceState']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkspacesServiceModifyWorkspaceStateMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceRebootWorkspacesMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.RebootWorkspaces',
    '/#X-Amz-Target=WorkspacesService.RebootWorkspaces',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceRebootWorkspacesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.RebootWorkspaces']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.RebootWorkspaces']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.RebootWorkspaces']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.RebootWorkspaces']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceRebootWorkspacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkspacesService.RebootWorkspaces'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceRebootWorkspaces<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.RebootWorkspaces']['post']>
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
                (typeof client)['#X-Amz-Target=WorkspacesService.RebootWorkspaces']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.RebootWorkspaces']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.RebootWorkspaces']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkspacesServiceRebootWorkspacesMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceRebuildWorkspacesMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.RebuildWorkspaces',
    '/#X-Amz-Target=WorkspacesService.RebuildWorkspaces',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceRebuildWorkspacesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.RebuildWorkspaces']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.RebuildWorkspaces']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.RebuildWorkspaces']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.RebuildWorkspaces']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceRebuildWorkspacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.RebuildWorkspaces'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceRebuildWorkspaces<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.RebuildWorkspaces']['post']>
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
                (typeof client)['#X-Amz-Target=WorkspacesService.RebuildWorkspaces']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.RebuildWorkspaces']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.RebuildWorkspaces']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkspacesServiceRebuildWorkspacesMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceRegisterWorkspaceDirectoryMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.RegisterWorkspaceDirectory',
    '/#X-Amz-Target=WorkspacesService.RegisterWorkspaceDirectory',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceRegisterWorkspaceDirectoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.RegisterWorkspaceDirectory']['post']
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
          (typeof client)['#X-Amz-Target=WorkspacesService.RegisterWorkspaceDirectory']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.RegisterWorkspaceDirectory']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.RegisterWorkspaceDirectory']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceRegisterWorkspaceDirectoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.RegisterWorkspaceDirectory'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceRegisterWorkspaceDirectory<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.RegisterWorkspaceDirectory']['post']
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
                (typeof client)['#X-Amz-Target=WorkspacesService.RegisterWorkspaceDirectory']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.RegisterWorkspaceDirectory']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.RegisterWorkspaceDirectory']['post']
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
      getPostXAmzTargetWorkspacesServiceRegisterWorkspaceDirectoryMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceRestoreWorkspaceMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.RestoreWorkspace',
    '/#X-Amz-Target=WorkspacesService.RestoreWorkspace',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceRestoreWorkspaceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.RestoreWorkspace']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.RestoreWorkspace']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.RestoreWorkspace']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.RestoreWorkspace']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceRestoreWorkspaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkspacesService.RestoreWorkspace'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceRestoreWorkspace<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.RestoreWorkspace']['post']>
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
                (typeof client)['#X-Amz-Target=WorkspacesService.RestoreWorkspace']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.RestoreWorkspace']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.RestoreWorkspace']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkspacesServiceRestoreWorkspaceMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceRevokeIpRulesMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.RevokeIpRules',
    '/#X-Amz-Target=WorkspacesService.RevokeIpRules',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceRevokeIpRulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.RevokeIpRules']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.RevokeIpRules']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkspacesService.RevokeIpRules']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.RevokeIpRules']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceRevokeIpRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkspacesService.RevokeIpRules'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceRevokeIpRules<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.RevokeIpRules']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.RevokeIpRules']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.RevokeIpRules']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.RevokeIpRules']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkspacesServiceRevokeIpRulesMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceStartWorkspacesMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.StartWorkspaces',
    '/#X-Amz-Target=WorkspacesService.StartWorkspaces',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceStartWorkspacesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.StartWorkspaces']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.StartWorkspaces']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.StartWorkspaces']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.StartWorkspaces']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceStartWorkspacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkspacesService.StartWorkspaces'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceStartWorkspaces<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.StartWorkspaces']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.StartWorkspaces']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.StartWorkspaces']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.StartWorkspaces']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkspacesServiceStartWorkspacesMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceStopWorkspacesMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.StopWorkspaces',
    '/#X-Amz-Target=WorkspacesService.StopWorkspaces',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceStopWorkspacesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.StopWorkspaces']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.StopWorkspaces']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkspacesService.StopWorkspaces']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.StopWorkspaces']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceStopWorkspacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=WorkspacesService.StopWorkspaces'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceStopWorkspaces<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.StopWorkspaces']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.StopWorkspaces']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.StopWorkspaces']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.StopWorkspaces']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkspacesServiceStopWorkspacesMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceTerminateWorkspacesMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.TerminateWorkspaces',
    '/#X-Amz-Target=WorkspacesService.TerminateWorkspaces',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceTerminateWorkspacesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.TerminateWorkspaces']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.TerminateWorkspaces']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.TerminateWorkspaces']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.TerminateWorkspaces']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceTerminateWorkspacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.TerminateWorkspaces'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceTerminateWorkspaces<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.TerminateWorkspaces']['post']>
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
                (typeof client)['#X-Amz-Target=WorkspacesService.TerminateWorkspaces']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.TerminateWorkspaces']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.TerminateWorkspaces']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkspacesServiceTerminateWorkspacesMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceUpdateConnectClientAddInMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.UpdateConnectClientAddIn',
    '/#X-Amz-Target=WorkspacesService.UpdateConnectClientAddIn',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceUpdateConnectClientAddInMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.UpdateConnectClientAddIn']['post']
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
          (typeof client)['#X-Amz-Target=WorkspacesService.UpdateConnectClientAddIn']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.UpdateConnectClientAddIn']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.UpdateConnectClientAddIn']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceUpdateConnectClientAddInMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.UpdateConnectClientAddIn'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceUpdateConnectClientAddIn<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.UpdateConnectClientAddIn']['post']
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
                (typeof client)['#X-Amz-Target=WorkspacesService.UpdateConnectClientAddIn']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.UpdateConnectClientAddIn']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.UpdateConnectClientAddIn']['post']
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
      getPostXAmzTargetWorkspacesServiceUpdateConnectClientAddInMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceUpdateConnectionAliasPermissionMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.UpdateConnectionAliasPermission',
    '/#X-Amz-Target=WorkspacesService.UpdateConnectionAliasPermission',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceUpdateConnectionAliasPermissionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.UpdateConnectionAliasPermission']['post']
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
          (typeof client)['#X-Amz-Target=WorkspacesService.UpdateConnectionAliasPermission']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.UpdateConnectionAliasPermission']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.UpdateConnectionAliasPermission']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceUpdateConnectionAliasPermissionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.UpdateConnectionAliasPermission'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceUpdateConnectionAliasPermission<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.UpdateConnectionAliasPermission']['post']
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
                (typeof client)['#X-Amz-Target=WorkspacesService.UpdateConnectionAliasPermission']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.UpdateConnectionAliasPermission']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.UpdateConnectionAliasPermission']['post']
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
      getPostXAmzTargetWorkspacesServiceUpdateConnectionAliasPermissionMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceUpdateRulesOfIpGroupMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.UpdateRulesOfIpGroup',
    '/#X-Amz-Target=WorkspacesService.UpdateRulesOfIpGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceUpdateRulesOfIpGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.UpdateRulesOfIpGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.UpdateRulesOfIpGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.UpdateRulesOfIpGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.UpdateRulesOfIpGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceUpdateRulesOfIpGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.UpdateRulesOfIpGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceUpdateRulesOfIpGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.UpdateRulesOfIpGroup']['post']>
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
                (typeof client)['#X-Amz-Target=WorkspacesService.UpdateRulesOfIpGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.UpdateRulesOfIpGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.UpdateRulesOfIpGroup']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkspacesServiceUpdateRulesOfIpGroupMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceUpdateWorkspaceBundleMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.UpdateWorkspaceBundle',
    '/#X-Amz-Target=WorkspacesService.UpdateWorkspaceBundle',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceUpdateWorkspaceBundleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.UpdateWorkspaceBundle']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.UpdateWorkspaceBundle']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.UpdateWorkspaceBundle']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.UpdateWorkspaceBundle']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceUpdateWorkspaceBundleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.UpdateWorkspaceBundle'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceUpdateWorkspaceBundle<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.UpdateWorkspaceBundle']['post']>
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
                (typeof client)['#X-Amz-Target=WorkspacesService.UpdateWorkspaceBundle']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.UpdateWorkspaceBundle']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.UpdateWorkspaceBundle']['post']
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
    const mutationDefaults = getPostXAmzTargetWorkspacesServiceUpdateWorkspaceBundleMutationOptions<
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

export function getPostXAmzTargetWorkspacesServiceUpdateWorkspaceImagePermissionMutationKey() {
  return [
    '#X-Amz-Target=WorkspacesService.UpdateWorkspaceImagePermission',
    '/#X-Amz-Target=WorkspacesService.UpdateWorkspaceImagePermission',
    'POST',
  ] as const
}

export function getPostXAmzTargetWorkspacesServiceUpdateWorkspaceImagePermissionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.UpdateWorkspaceImagePermission']['post']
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
          (typeof client)['#X-Amz-Target=WorkspacesService.UpdateWorkspaceImagePermission']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.UpdateWorkspaceImagePermission']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.UpdateWorkspaceImagePermission']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetWorkspacesServiceUpdateWorkspaceImagePermissionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=WorkspacesService.UpdateWorkspaceImagePermission'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetWorkspacesServiceUpdateWorkspaceImagePermission<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.UpdateWorkspaceImagePermission']['post']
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
                (typeof client)['#X-Amz-Target=WorkspacesService.UpdateWorkspaceImagePermission']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.UpdateWorkspaceImagePermission']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.UpdateWorkspaceImagePermission']['post']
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
      getPostXAmzTargetWorkspacesServiceUpdateWorkspaceImagePermissionMutationOptions<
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
