import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostXAmzTargetWorkspacesServiceAssociateConnectionAliasKey() {
  return [
    '#X-Amz-Target=WorkspacesService.AssociateConnectionAlias',
    '/#X-Amz-Target=WorkspacesService.AssociateConnectionAlias',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceAssociateConnectionAlias<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.AssociateConnectionAlias']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkspacesService.AssociateConnectionAlias']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.AssociateConnectionAlias']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.AssociateConnectionAlias']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceAssociateConnectionAliasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkspacesService.AssociateConnectionAlias']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.AssociateConnectionAlias']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.AssociateConnectionAlias']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.AssociateConnectionAlias']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.AssociateConnectionAlias']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.AssociateConnectionAlias'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceAssociateIpGroupsKey() {
  return [
    '#X-Amz-Target=WorkspacesService.AssociateIpGroups',
    '/#X-Amz-Target=WorkspacesService.AssociateIpGroups',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceAssociateIpGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.AssociateIpGroups']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.AssociateIpGroups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.AssociateIpGroups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.AssociateIpGroups']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceAssociateIpGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.AssociateIpGroups']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.AssociateIpGroups']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.AssociateIpGroups']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.AssociateIpGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.AssociateIpGroups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.AssociateIpGroups'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceAuthorizeIpRulesKey() {
  return [
    '#X-Amz-Target=WorkspacesService.AuthorizeIpRules',
    '/#X-Amz-Target=WorkspacesService.AuthorizeIpRules',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceAuthorizeIpRules<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.AuthorizeIpRules']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.AuthorizeIpRules']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.AuthorizeIpRules']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.AuthorizeIpRules']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceAuthorizeIpRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.AuthorizeIpRules']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.AuthorizeIpRules']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.AuthorizeIpRules']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.AuthorizeIpRules']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.AuthorizeIpRules']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.AuthorizeIpRules'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceCopyWorkspaceImageKey() {
  return [
    '#X-Amz-Target=WorkspacesService.CopyWorkspaceImage',
    '/#X-Amz-Target=WorkspacesService.CopyWorkspaceImage',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceCopyWorkspaceImage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.CopyWorkspaceImage']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.CopyWorkspaceImage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.CopyWorkspaceImage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.CopyWorkspaceImage']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceCopyWorkspaceImageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.CopyWorkspaceImage']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.CopyWorkspaceImage']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.CopyWorkspaceImage']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.CopyWorkspaceImage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.CopyWorkspaceImage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.CopyWorkspaceImage'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceCreateConnectClientAddInKey() {
  return [
    '#X-Amz-Target=WorkspacesService.CreateConnectClientAddIn',
    '/#X-Amz-Target=WorkspacesService.CreateConnectClientAddIn',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceCreateConnectClientAddIn<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.CreateConnectClientAddIn']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkspacesService.CreateConnectClientAddIn']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.CreateConnectClientAddIn']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.CreateConnectClientAddIn']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceCreateConnectClientAddInKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkspacesService.CreateConnectClientAddIn']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.CreateConnectClientAddIn']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.CreateConnectClientAddIn']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.CreateConnectClientAddIn']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.CreateConnectClientAddIn']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.CreateConnectClientAddIn'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceCreateConnectionAliasKey() {
  return [
    '#X-Amz-Target=WorkspacesService.CreateConnectionAlias',
    '/#X-Amz-Target=WorkspacesService.CreateConnectionAlias',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceCreateConnectionAlias<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.CreateConnectionAlias']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.CreateConnectionAlias']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.CreateConnectionAlias']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.CreateConnectionAlias']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceCreateConnectionAliasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkspacesService.CreateConnectionAlias']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.CreateConnectionAlias']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.CreateConnectionAlias']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.CreateConnectionAlias']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.CreateConnectionAlias']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.CreateConnectionAlias'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceCreateIpGroupKey() {
  return [
    '#X-Amz-Target=WorkspacesService.CreateIpGroup',
    '/#X-Amz-Target=WorkspacesService.CreateIpGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceCreateIpGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.CreateIpGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.CreateIpGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkspacesService.CreateIpGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.CreateIpGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceCreateIpGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.CreateIpGroup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.CreateIpGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.CreateIpGroup']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.CreateIpGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.CreateIpGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=WorkspacesService.CreateIpGroup'].post(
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

export function getPostXAmzTargetWorkspacesServiceCreateStandbyWorkspacesKey() {
  return [
    '#X-Amz-Target=WorkspacesService.CreateStandbyWorkspaces',
    '/#X-Amz-Target=WorkspacesService.CreateStandbyWorkspaces',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceCreateStandbyWorkspaces<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.CreateStandbyWorkspaces']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkspacesService.CreateStandbyWorkspaces']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.CreateStandbyWorkspaces']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.CreateStandbyWorkspaces']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceCreateStandbyWorkspacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkspacesService.CreateStandbyWorkspaces']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.CreateStandbyWorkspaces']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.CreateStandbyWorkspaces']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.CreateStandbyWorkspaces']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.CreateStandbyWorkspaces']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.CreateStandbyWorkspaces'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceCreateTagsKey() {
  return [
    '#X-Amz-Target=WorkspacesService.CreateTags',
    '/#X-Amz-Target=WorkspacesService.CreateTags',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceCreateTags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.CreateTags']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.CreateTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkspacesService.CreateTags']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=WorkspacesService.CreateTags']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceCreateTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.CreateTags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=WorkspacesService.CreateTags']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.CreateTags']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.CreateTags']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.CreateTags']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=WorkspacesService.CreateTags'].post(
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

export function getPostXAmzTargetWorkspacesServiceCreateUpdatedWorkspaceImageKey() {
  return [
    '#X-Amz-Target=WorkspacesService.CreateUpdatedWorkspaceImage',
    '/#X-Amz-Target=WorkspacesService.CreateUpdatedWorkspaceImage',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceCreateUpdatedWorkspaceImage<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.CreateUpdatedWorkspaceImage']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkspacesService.CreateUpdatedWorkspaceImage']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.CreateUpdatedWorkspaceImage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.CreateUpdatedWorkspaceImage']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceCreateUpdatedWorkspaceImageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkspacesService.CreateUpdatedWorkspaceImage']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.CreateUpdatedWorkspaceImage']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.CreateUpdatedWorkspaceImage']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.CreateUpdatedWorkspaceImage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.CreateUpdatedWorkspaceImage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.CreateUpdatedWorkspaceImage'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceCreateWorkspaceBundleKey() {
  return [
    '#X-Amz-Target=WorkspacesService.CreateWorkspaceBundle',
    '/#X-Amz-Target=WorkspacesService.CreateWorkspaceBundle',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceCreateWorkspaceBundle<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaceBundle']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaceBundle']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaceBundle']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaceBundle']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceCreateWorkspaceBundleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaceBundle']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaceBundle']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaceBundle']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaceBundle']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaceBundle']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.CreateWorkspaceBundle'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceCreateWorkspaceImageKey() {
  return [
    '#X-Amz-Target=WorkspacesService.CreateWorkspaceImage',
    '/#X-Amz-Target=WorkspacesService.CreateWorkspaceImage',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceCreateWorkspaceImage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaceImage']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaceImage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaceImage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaceImage']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceCreateWorkspaceImageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaceImage']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaceImage']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaceImage']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaceImage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaceImage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.CreateWorkspaceImage'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceCreateWorkspacesKey() {
  return [
    '#X-Amz-Target=WorkspacesService.CreateWorkspaces',
    '/#X-Amz-Target=WorkspacesService.CreateWorkspaces',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceCreateWorkspaces<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaces']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaces']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaces']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaces']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceCreateWorkspacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaces']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaces']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaces']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaces']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.CreateWorkspaces']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.CreateWorkspaces'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceDeleteClientBrandingKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DeleteClientBranding',
    '/#X-Amz-Target=WorkspacesService.DeleteClientBranding',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceDeleteClientBranding<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DeleteClientBranding']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DeleteClientBranding']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DeleteClientBranding']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DeleteClientBranding']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceDeleteClientBrandingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkspacesService.DeleteClientBranding']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DeleteClientBranding']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DeleteClientBranding']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.DeleteClientBranding']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DeleteClientBranding']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.DeleteClientBranding'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceDeleteConnectClientAddInKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DeleteConnectClientAddIn',
    '/#X-Amz-Target=WorkspacesService.DeleteConnectClientAddIn',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceDeleteConnectClientAddIn<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.DeleteConnectClientAddIn']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkspacesService.DeleteConnectClientAddIn']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DeleteConnectClientAddIn']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DeleteConnectClientAddIn']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceDeleteConnectClientAddInKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkspacesService.DeleteConnectClientAddIn']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DeleteConnectClientAddIn']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DeleteConnectClientAddIn']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.DeleteConnectClientAddIn']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DeleteConnectClientAddIn']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.DeleteConnectClientAddIn'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceDeleteConnectionAliasKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DeleteConnectionAlias',
    '/#X-Amz-Target=WorkspacesService.DeleteConnectionAlias',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceDeleteConnectionAlias<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DeleteConnectionAlias']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DeleteConnectionAlias']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DeleteConnectionAlias']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DeleteConnectionAlias']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceDeleteConnectionAliasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkspacesService.DeleteConnectionAlias']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DeleteConnectionAlias']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DeleteConnectionAlias']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.DeleteConnectionAlias']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DeleteConnectionAlias']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.DeleteConnectionAlias'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceDeleteIpGroupKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DeleteIpGroup',
    '/#X-Amz-Target=WorkspacesService.DeleteIpGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceDeleteIpGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DeleteIpGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DeleteIpGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkspacesService.DeleteIpGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DeleteIpGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceDeleteIpGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DeleteIpGroup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DeleteIpGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DeleteIpGroup']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.DeleteIpGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DeleteIpGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=WorkspacesService.DeleteIpGroup'].post(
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

export function getPostXAmzTargetWorkspacesServiceDeleteTagsKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DeleteTags',
    '/#X-Amz-Target=WorkspacesService.DeleteTags',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceDeleteTags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DeleteTags']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DeleteTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkspacesService.DeleteTags']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=WorkspacesService.DeleteTags']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceDeleteTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DeleteTags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=WorkspacesService.DeleteTags']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DeleteTags']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.DeleteTags']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DeleteTags']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=WorkspacesService.DeleteTags'].post(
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

export function getPostXAmzTargetWorkspacesServiceDeleteWorkspaceBundleKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DeleteWorkspaceBundle',
    '/#X-Amz-Target=WorkspacesService.DeleteWorkspaceBundle',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceDeleteWorkspaceBundle<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DeleteWorkspaceBundle']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DeleteWorkspaceBundle']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DeleteWorkspaceBundle']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DeleteWorkspaceBundle']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceDeleteWorkspaceBundleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkspacesService.DeleteWorkspaceBundle']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DeleteWorkspaceBundle']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DeleteWorkspaceBundle']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.DeleteWorkspaceBundle']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DeleteWorkspaceBundle']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.DeleteWorkspaceBundle'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceDeleteWorkspaceImageKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DeleteWorkspaceImage',
    '/#X-Amz-Target=WorkspacesService.DeleteWorkspaceImage',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceDeleteWorkspaceImage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DeleteWorkspaceImage']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DeleteWorkspaceImage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DeleteWorkspaceImage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DeleteWorkspaceImage']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceDeleteWorkspaceImageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkspacesService.DeleteWorkspaceImage']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DeleteWorkspaceImage']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DeleteWorkspaceImage']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.DeleteWorkspaceImage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DeleteWorkspaceImage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.DeleteWorkspaceImage'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceDeregisterWorkspaceDirectoryKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DeregisterWorkspaceDirectory',
    '/#X-Amz-Target=WorkspacesService.DeregisterWorkspaceDirectory',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceDeregisterWorkspaceDirectory<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.DeregisterWorkspaceDirectory']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkspacesService.DeregisterWorkspaceDirectory']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DeregisterWorkspaceDirectory']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DeregisterWorkspaceDirectory']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceDeregisterWorkspaceDirectoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkspacesService.DeregisterWorkspaceDirectory']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DeregisterWorkspaceDirectory']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DeregisterWorkspaceDirectory']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.DeregisterWorkspaceDirectory']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DeregisterWorkspaceDirectory']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.DeregisterWorkspaceDirectory'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceDescribeAccountKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DescribeAccount',
    '/#X-Amz-Target=WorkspacesService.DescribeAccount',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceDescribeAccount<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DescribeAccount']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DescribeAccount']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeAccount']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeAccount']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceDescribeAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DescribeAccount']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeAccount']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeAccount']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeAccount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeAccount']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.DescribeAccount'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceDescribeAccountModificationsKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DescribeAccountModifications',
    '/#X-Amz-Target=WorkspacesService.DescribeAccountModifications',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceDescribeAccountModifications<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeAccountModifications']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeAccountModifications']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeAccountModifications']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeAccountModifications']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceDescribeAccountModificationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkspacesService.DescribeAccountModifications']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeAccountModifications']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeAccountModifications']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeAccountModifications']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeAccountModifications']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.DescribeAccountModifications'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceDescribeClientBrandingKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DescribeClientBranding',
    '/#X-Amz-Target=WorkspacesService.DescribeClientBranding',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceDescribeClientBranding<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DescribeClientBranding']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeClientBranding']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeClientBranding']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeClientBranding']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceDescribeClientBrandingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkspacesService.DescribeClientBranding']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeClientBranding']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeClientBranding']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeClientBranding']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeClientBranding']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.DescribeClientBranding'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceDescribeClientPropertiesKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DescribeClientProperties',
    '/#X-Amz-Target=WorkspacesService.DescribeClientProperties',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceDescribeClientProperties<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeClientProperties']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeClientProperties']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeClientProperties']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeClientProperties']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceDescribeClientPropertiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkspacesService.DescribeClientProperties']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeClientProperties']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeClientProperties']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeClientProperties']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeClientProperties']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.DescribeClientProperties'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceDescribeConnectClientAddInsKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DescribeConnectClientAddIns',
    '/#X-Amz-Target=WorkspacesService.DescribeConnectClientAddIns',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceDescribeConnectClientAddIns<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectClientAddIns']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectClientAddIns']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectClientAddIns']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectClientAddIns']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceDescribeConnectClientAddInsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectClientAddIns']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectClientAddIns']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectClientAddIns']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectClientAddIns']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectClientAddIns']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.DescribeConnectClientAddIns'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceDescribeConnectionAliasPermissionsKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DescribeConnectionAliasPermissions',
    '/#X-Amz-Target=WorkspacesService.DescribeConnectionAliasPermissions',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceDescribeConnectionAliasPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectionAliasPermissions']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectionAliasPermissions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectionAliasPermissions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectionAliasPermissions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetWorkspacesServiceDescribeConnectionAliasPermissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectionAliasPermissions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectionAliasPermissions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectionAliasPermissions']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectionAliasPermissions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectionAliasPermissions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.DescribeConnectionAliasPermissions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceDescribeConnectionAliasesKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DescribeConnectionAliases',
    '/#X-Amz-Target=WorkspacesService.DescribeConnectionAliases',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceDescribeConnectionAliases<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectionAliases']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectionAliases']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectionAliases']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectionAliases']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceDescribeConnectionAliasesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectionAliases']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectionAliases']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectionAliases']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectionAliases']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeConnectionAliases']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.DescribeConnectionAliases'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceDescribeIpGroupsKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DescribeIpGroups',
    '/#X-Amz-Target=WorkspacesService.DescribeIpGroups',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceDescribeIpGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DescribeIpGroups']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DescribeIpGroups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeIpGroups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeIpGroups']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceDescribeIpGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DescribeIpGroups']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeIpGroups']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeIpGroups']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeIpGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeIpGroups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.DescribeIpGroups'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceDescribeTagsKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DescribeTags',
    '/#X-Amz-Target=WorkspacesService.DescribeTags',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceDescribeTags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DescribeTags']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DescribeTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkspacesService.DescribeTags']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeTags']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceDescribeTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DescribeTags']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=WorkspacesService.DescribeTags']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeTags']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeTags']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeTags']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=WorkspacesService.DescribeTags'].post(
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

export function getPostXAmzTargetWorkspacesServiceDescribeWorkspaceBundlesKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DescribeWorkspaceBundles',
    '/#X-Amz-Target=WorkspacesService.DescribeWorkspaceBundles',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceDescribeWorkspaceBundles<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceBundles']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceBundles']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceBundles']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceBundles']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceDescribeWorkspaceBundlesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceBundles']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceBundles']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceBundles']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceBundles']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceBundles']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.DescribeWorkspaceBundles'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceDescribeWorkspaceDirectoriesKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DescribeWorkspaceDirectories',
    '/#X-Amz-Target=WorkspacesService.DescribeWorkspaceDirectories',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceDescribeWorkspaceDirectories<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceDirectories']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceDirectories']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceDirectories']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceDirectories']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceDescribeWorkspaceDirectoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceDirectories']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceDirectories']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceDirectories']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceDirectories']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceDirectories']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.DescribeWorkspaceDirectories'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceDescribeWorkspaceImagePermissionsKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DescribeWorkspaceImagePermissions',
    '/#X-Amz-Target=WorkspacesService.DescribeWorkspaceImagePermissions',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceDescribeWorkspaceImagePermissions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceImagePermissions']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceImagePermissions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceImagePermissions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceImagePermissions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetWorkspacesServiceDescribeWorkspaceImagePermissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceImagePermissions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceImagePermissions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceImagePermissions']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceImagePermissions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceImagePermissions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.DescribeWorkspaceImagePermissions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceDescribeWorkspaceImagesKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DescribeWorkspaceImages',
    '/#X-Amz-Target=WorkspacesService.DescribeWorkspaceImages',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceDescribeWorkspaceImages<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceImages']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceImages']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceImages']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceImages']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceDescribeWorkspaceImagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceImages']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceImages']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceImages']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceImages']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceImages']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.DescribeWorkspaceImages'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceDescribeWorkspaceSnapshotsKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DescribeWorkspaceSnapshots',
    '/#X-Amz-Target=WorkspacesService.DescribeWorkspaceSnapshots',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceDescribeWorkspaceSnapshots<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceSnapshots']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceSnapshots']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceSnapshots']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceSnapshots']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceDescribeWorkspaceSnapshotsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceSnapshots']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceSnapshots']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceSnapshots']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceSnapshots']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaceSnapshots']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.DescribeWorkspaceSnapshots'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceDescribeWorkspacesKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DescribeWorkspaces',
    '/#X-Amz-Target=WorkspacesService.DescribeWorkspaces',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceDescribeWorkspaces<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaces']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaces']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaces']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaces']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceDescribeWorkspacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaces']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaces']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaces']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaces']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspaces']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.DescribeWorkspaces'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceDescribeWorkspacesConnectionStatusKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DescribeWorkspacesConnectionStatus',
    '/#X-Amz-Target=WorkspacesService.DescribeWorkspacesConnectionStatus',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceDescribeWorkspacesConnectionStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspacesConnectionStatus']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspacesConnectionStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspacesConnectionStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspacesConnectionStatus']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetWorkspacesServiceDescribeWorkspacesConnectionStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspacesConnectionStatus']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspacesConnectionStatus']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspacesConnectionStatus']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspacesConnectionStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DescribeWorkspacesConnectionStatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.DescribeWorkspacesConnectionStatus'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceDisassociateConnectionAliasKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DisassociateConnectionAlias',
    '/#X-Amz-Target=WorkspacesService.DisassociateConnectionAlias',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceDisassociateConnectionAlias<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.DisassociateConnectionAlias']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkspacesService.DisassociateConnectionAlias']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DisassociateConnectionAlias']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DisassociateConnectionAlias']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceDisassociateConnectionAliasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkspacesService.DisassociateConnectionAlias']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DisassociateConnectionAlias']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DisassociateConnectionAlias']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.DisassociateConnectionAlias']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DisassociateConnectionAlias']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.DisassociateConnectionAlias'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceDisassociateIpGroupsKey() {
  return [
    '#X-Amz-Target=WorkspacesService.DisassociateIpGroups',
    '/#X-Amz-Target=WorkspacesService.DisassociateIpGroups',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceDisassociateIpGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DisassociateIpGroups']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.DisassociateIpGroups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DisassociateIpGroups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.DisassociateIpGroups']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceDisassociateIpGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkspacesService.DisassociateIpGroups']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DisassociateIpGroups']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.DisassociateIpGroups']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.DisassociateIpGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.DisassociateIpGroups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.DisassociateIpGroups'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceImportClientBrandingKey() {
  return [
    '#X-Amz-Target=WorkspacesService.ImportClientBranding',
    '/#X-Amz-Target=WorkspacesService.ImportClientBranding',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceImportClientBranding<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.ImportClientBranding']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.ImportClientBranding']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ImportClientBranding']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ImportClientBranding']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceImportClientBrandingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkspacesService.ImportClientBranding']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.ImportClientBranding']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.ImportClientBranding']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.ImportClientBranding']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.ImportClientBranding']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.ImportClientBranding'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceImportWorkspaceImageKey() {
  return [
    '#X-Amz-Target=WorkspacesService.ImportWorkspaceImage',
    '/#X-Amz-Target=WorkspacesService.ImportWorkspaceImage',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceImportWorkspaceImage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.ImportWorkspaceImage']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.ImportWorkspaceImage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ImportWorkspaceImage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ImportWorkspaceImage']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceImportWorkspaceImageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkspacesService.ImportWorkspaceImage']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.ImportWorkspaceImage']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.ImportWorkspaceImage']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.ImportWorkspaceImage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.ImportWorkspaceImage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.ImportWorkspaceImage'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceListAvailableManagementCidrRangesKey() {
  return [
    '#X-Amz-Target=WorkspacesService.ListAvailableManagementCidrRanges',
    '/#X-Amz-Target=WorkspacesService.ListAvailableManagementCidrRanges',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceListAvailableManagementCidrRanges<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.ListAvailableManagementCidrRanges']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkspacesService.ListAvailableManagementCidrRanges']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ListAvailableManagementCidrRanges']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ListAvailableManagementCidrRanges']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetWorkspacesServiceListAvailableManagementCidrRangesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkspacesService.ListAvailableManagementCidrRanges']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.ListAvailableManagementCidrRanges']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.ListAvailableManagementCidrRanges']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.ListAvailableManagementCidrRanges']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.ListAvailableManagementCidrRanges']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.ListAvailableManagementCidrRanges'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceMigrateWorkspaceKey() {
  return [
    '#X-Amz-Target=WorkspacesService.MigrateWorkspace',
    '/#X-Amz-Target=WorkspacesService.MigrateWorkspace',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceMigrateWorkspace<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.MigrateWorkspace']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.MigrateWorkspace']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.MigrateWorkspace']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.MigrateWorkspace']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceMigrateWorkspaceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.MigrateWorkspace']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.MigrateWorkspace']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.MigrateWorkspace']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.MigrateWorkspace']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.MigrateWorkspace']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.MigrateWorkspace'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceModifyAccountKey() {
  return [
    '#X-Amz-Target=WorkspacesService.ModifyAccount',
    '/#X-Amz-Target=WorkspacesService.ModifyAccount',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceModifyAccount<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.ModifyAccount']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.ModifyAccount']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkspacesService.ModifyAccount']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifyAccount']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceModifyAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.ModifyAccount']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.ModifyAccount']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.ModifyAccount']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.ModifyAccount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.ModifyAccount']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=WorkspacesService.ModifyAccount'].post(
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

export function getPostXAmzTargetWorkspacesServiceModifyCertificateBasedAuthPropertiesKey() {
  return [
    '#X-Amz-Target=WorkspacesService.ModifyCertificateBasedAuthProperties',
    '/#X-Amz-Target=WorkspacesService.ModifyCertificateBasedAuthProperties',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceModifyCertificateBasedAuthProperties<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifyCertificateBasedAuthProperties']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkspacesService.ModifyCertificateBasedAuthProperties']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifyCertificateBasedAuthProperties']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifyCertificateBasedAuthProperties']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetWorkspacesServiceModifyCertificateBasedAuthPropertiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkspacesService.ModifyCertificateBasedAuthProperties']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.ModifyCertificateBasedAuthProperties']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.ModifyCertificateBasedAuthProperties']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.ModifyCertificateBasedAuthProperties']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.ModifyCertificateBasedAuthProperties']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.ModifyCertificateBasedAuthProperties'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceModifyClientPropertiesKey() {
  return [
    '#X-Amz-Target=WorkspacesService.ModifyClientProperties',
    '/#X-Amz-Target=WorkspacesService.ModifyClientProperties',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceModifyClientProperties<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.ModifyClientProperties']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkspacesService.ModifyClientProperties']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifyClientProperties']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifyClientProperties']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceModifyClientPropertiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkspacesService.ModifyClientProperties']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.ModifyClientProperties']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.ModifyClientProperties']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.ModifyClientProperties']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.ModifyClientProperties']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.ModifyClientProperties'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceModifySamlPropertiesKey() {
  return [
    '#X-Amz-Target=WorkspacesService.ModifySamlProperties',
    '/#X-Amz-Target=WorkspacesService.ModifySamlProperties',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceModifySamlProperties<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.ModifySamlProperties']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.ModifySamlProperties']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifySamlProperties']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifySamlProperties']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceModifySamlPropertiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkspacesService.ModifySamlProperties']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.ModifySamlProperties']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.ModifySamlProperties']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.ModifySamlProperties']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.ModifySamlProperties']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.ModifySamlProperties'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceModifySelfservicePermissionsKey() {
  return [
    '#X-Amz-Target=WorkspacesService.ModifySelfservicePermissions',
    '/#X-Amz-Target=WorkspacesService.ModifySelfservicePermissions',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceModifySelfservicePermissions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifySelfservicePermissions']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkspacesService.ModifySelfservicePermissions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifySelfservicePermissions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifySelfservicePermissions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceModifySelfservicePermissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkspacesService.ModifySelfservicePermissions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.ModifySelfservicePermissions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.ModifySelfservicePermissions']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.ModifySelfservicePermissions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.ModifySelfservicePermissions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.ModifySelfservicePermissions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceModifyWorkspaceAccessPropertiesKey() {
  return [
    '#X-Amz-Target=WorkspacesService.ModifyWorkspaceAccessProperties',
    '/#X-Amz-Target=WorkspacesService.ModifyWorkspaceAccessProperties',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceModifyWorkspaceAccessProperties<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceAccessProperties']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceAccessProperties']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceAccessProperties']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceAccessProperties']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceModifyWorkspaceAccessPropertiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceAccessProperties']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceAccessProperties']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceAccessProperties']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceAccessProperties']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceAccessProperties']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.ModifyWorkspaceAccessProperties'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceModifyWorkspaceCreationPropertiesKey() {
  return [
    '#X-Amz-Target=WorkspacesService.ModifyWorkspaceCreationProperties',
    '/#X-Amz-Target=WorkspacesService.ModifyWorkspaceCreationProperties',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceModifyWorkspaceCreationProperties<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceCreationProperties']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceCreationProperties']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceCreationProperties']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceCreationProperties']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetWorkspacesServiceModifyWorkspaceCreationPropertiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceCreationProperties']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceCreationProperties']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceCreationProperties']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceCreationProperties']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceCreationProperties']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.ModifyWorkspaceCreationProperties'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceModifyWorkspacePropertiesKey() {
  return [
    '#X-Amz-Target=WorkspacesService.ModifyWorkspaceProperties',
    '/#X-Amz-Target=WorkspacesService.ModifyWorkspaceProperties',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceModifyWorkspaceProperties<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceProperties']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceProperties']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceProperties']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceProperties']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceModifyWorkspacePropertiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceProperties']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceProperties']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceProperties']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceProperties']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceProperties']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.ModifyWorkspaceProperties'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceModifyWorkspaceStateKey() {
  return [
    '#X-Amz-Target=WorkspacesService.ModifyWorkspaceState',
    '/#X-Amz-Target=WorkspacesService.ModifyWorkspaceState',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceModifyWorkspaceState<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceState']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceState']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceState']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceState']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceModifyWorkspaceStateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceState']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceState']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceState']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceState']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.ModifyWorkspaceState']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.ModifyWorkspaceState'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceRebootWorkspacesKey() {
  return [
    '#X-Amz-Target=WorkspacesService.RebootWorkspaces',
    '/#X-Amz-Target=WorkspacesService.RebootWorkspaces',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceRebootWorkspaces<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.RebootWorkspaces']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.RebootWorkspaces']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.RebootWorkspaces']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.RebootWorkspaces']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceRebootWorkspacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.RebootWorkspaces']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.RebootWorkspaces']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.RebootWorkspaces']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.RebootWorkspaces']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.RebootWorkspaces']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.RebootWorkspaces'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceRebuildWorkspacesKey() {
  return [
    '#X-Amz-Target=WorkspacesService.RebuildWorkspaces',
    '/#X-Amz-Target=WorkspacesService.RebuildWorkspaces',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceRebuildWorkspaces<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.RebuildWorkspaces']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.RebuildWorkspaces']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.RebuildWorkspaces']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.RebuildWorkspaces']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceRebuildWorkspacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.RebuildWorkspaces']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.RebuildWorkspaces']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.RebuildWorkspaces']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.RebuildWorkspaces']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.RebuildWorkspaces']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.RebuildWorkspaces'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceRegisterWorkspaceDirectoryKey() {
  return [
    '#X-Amz-Target=WorkspacesService.RegisterWorkspaceDirectory',
    '/#X-Amz-Target=WorkspacesService.RegisterWorkspaceDirectory',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceRegisterWorkspaceDirectory<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.RegisterWorkspaceDirectory']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkspacesService.RegisterWorkspaceDirectory']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.RegisterWorkspaceDirectory']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.RegisterWorkspaceDirectory']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceRegisterWorkspaceDirectoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkspacesService.RegisterWorkspaceDirectory']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.RegisterWorkspaceDirectory']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.RegisterWorkspaceDirectory']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.RegisterWorkspaceDirectory']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.RegisterWorkspaceDirectory']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.RegisterWorkspaceDirectory'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceRestoreWorkspaceKey() {
  return [
    '#X-Amz-Target=WorkspacesService.RestoreWorkspace',
    '/#X-Amz-Target=WorkspacesService.RestoreWorkspace',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceRestoreWorkspace<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.RestoreWorkspace']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.RestoreWorkspace']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.RestoreWorkspace']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.RestoreWorkspace']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceRestoreWorkspaceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.RestoreWorkspace']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.RestoreWorkspace']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.RestoreWorkspace']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.RestoreWorkspace']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.RestoreWorkspace']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.RestoreWorkspace'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceRevokeIpRulesKey() {
  return [
    '#X-Amz-Target=WorkspacesService.RevokeIpRules',
    '/#X-Amz-Target=WorkspacesService.RevokeIpRules',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceRevokeIpRules<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.RevokeIpRules']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.RevokeIpRules']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkspacesService.RevokeIpRules']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.RevokeIpRules']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceRevokeIpRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.RevokeIpRules']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.RevokeIpRules']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.RevokeIpRules']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.RevokeIpRules']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.RevokeIpRules']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=WorkspacesService.RevokeIpRules'].post(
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

export function getPostXAmzTargetWorkspacesServiceStartWorkspacesKey() {
  return [
    '#X-Amz-Target=WorkspacesService.StartWorkspaces',
    '/#X-Amz-Target=WorkspacesService.StartWorkspaces',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceStartWorkspaces<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.StartWorkspaces']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.StartWorkspaces']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.StartWorkspaces']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.StartWorkspaces']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceStartWorkspacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.StartWorkspaces']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.StartWorkspaces']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.StartWorkspaces']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.StartWorkspaces']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.StartWorkspaces']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.StartWorkspaces'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceStopWorkspacesKey() {
  return [
    '#X-Amz-Target=WorkspacesService.StopWorkspaces',
    '/#X-Amz-Target=WorkspacesService.StopWorkspaces',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceStopWorkspaces<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.StopWorkspaces']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.StopWorkspaces']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=WorkspacesService.StopWorkspaces']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.StopWorkspaces']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceStopWorkspacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.StopWorkspaces']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.StopWorkspaces']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.StopWorkspaces']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.StopWorkspaces']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.StopWorkspaces']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=WorkspacesService.StopWorkspaces'].post(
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

export function getPostXAmzTargetWorkspacesServiceTerminateWorkspacesKey() {
  return [
    '#X-Amz-Target=WorkspacesService.TerminateWorkspaces',
    '/#X-Amz-Target=WorkspacesService.TerminateWorkspaces',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceTerminateWorkspaces<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.TerminateWorkspaces']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.TerminateWorkspaces']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.TerminateWorkspaces']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.TerminateWorkspaces']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceTerminateWorkspacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.TerminateWorkspaces']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.TerminateWorkspaces']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.TerminateWorkspaces']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.TerminateWorkspaces']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.TerminateWorkspaces']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.TerminateWorkspaces'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceUpdateConnectClientAddInKey() {
  return [
    '#X-Amz-Target=WorkspacesService.UpdateConnectClientAddIn',
    '/#X-Amz-Target=WorkspacesService.UpdateConnectClientAddIn',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceUpdateConnectClientAddIn<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.UpdateConnectClientAddIn']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkspacesService.UpdateConnectClientAddIn']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.UpdateConnectClientAddIn']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.UpdateConnectClientAddIn']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceUpdateConnectClientAddInKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkspacesService.UpdateConnectClientAddIn']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.UpdateConnectClientAddIn']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.UpdateConnectClientAddIn']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.UpdateConnectClientAddIn']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.UpdateConnectClientAddIn']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.UpdateConnectClientAddIn'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceUpdateConnectionAliasPermissionKey() {
  return [
    '#X-Amz-Target=WorkspacesService.UpdateConnectionAliasPermission',
    '/#X-Amz-Target=WorkspacesService.UpdateConnectionAliasPermission',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceUpdateConnectionAliasPermission<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.UpdateConnectionAliasPermission']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkspacesService.UpdateConnectionAliasPermission']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.UpdateConnectionAliasPermission']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.UpdateConnectionAliasPermission']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceUpdateConnectionAliasPermissionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkspacesService.UpdateConnectionAliasPermission']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.UpdateConnectionAliasPermission']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.UpdateConnectionAliasPermission']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.UpdateConnectionAliasPermission']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.UpdateConnectionAliasPermission']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.UpdateConnectionAliasPermission'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceUpdateRulesOfIpGroupKey() {
  return [
    '#X-Amz-Target=WorkspacesService.UpdateRulesOfIpGroup',
    '/#X-Amz-Target=WorkspacesService.UpdateRulesOfIpGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceUpdateRulesOfIpGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.UpdateRulesOfIpGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.UpdateRulesOfIpGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.UpdateRulesOfIpGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.UpdateRulesOfIpGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceUpdateRulesOfIpGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkspacesService.UpdateRulesOfIpGroup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.UpdateRulesOfIpGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.UpdateRulesOfIpGroup']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.UpdateRulesOfIpGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.UpdateRulesOfIpGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.UpdateRulesOfIpGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceUpdateWorkspaceBundleKey() {
  return [
    '#X-Amz-Target=WorkspacesService.UpdateWorkspaceBundle',
    '/#X-Amz-Target=WorkspacesService.UpdateWorkspaceBundle',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceUpdateWorkspaceBundle<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.UpdateWorkspaceBundle']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=WorkspacesService.UpdateWorkspaceBundle']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.UpdateWorkspaceBundle']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.UpdateWorkspaceBundle']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceUpdateWorkspaceBundleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkspacesService.UpdateWorkspaceBundle']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.UpdateWorkspaceBundle']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.UpdateWorkspaceBundle']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.UpdateWorkspaceBundle']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.UpdateWorkspaceBundle']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.UpdateWorkspaceBundle'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetWorkspacesServiceUpdateWorkspaceImagePermissionKey() {
  return [
    '#X-Amz-Target=WorkspacesService.UpdateWorkspaceImagePermission',
    '/#X-Amz-Target=WorkspacesService.UpdateWorkspaceImagePermission',
    'POST',
  ] as const
}

export function usePostXAmzTargetWorkspacesServiceUpdateWorkspaceImagePermission<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=WorkspacesService.UpdateWorkspaceImagePermission']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=WorkspacesService.UpdateWorkspaceImagePermission']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.UpdateWorkspaceImagePermission']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=WorkspacesService.UpdateWorkspaceImagePermission']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetWorkspacesServiceUpdateWorkspaceImagePermissionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=WorkspacesService.UpdateWorkspaceImagePermission']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.UpdateWorkspaceImagePermission']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=WorkspacesService.UpdateWorkspaceImagePermission']['post']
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
              (typeof client)['#X-Amz-Target=WorkspacesService.UpdateWorkspaceImagePermission']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=WorkspacesService.UpdateWorkspaceImagePermission']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=WorkspacesService.UpdateWorkspaceImagePermission'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
