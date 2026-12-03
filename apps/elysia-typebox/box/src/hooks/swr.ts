import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAiKey() {
  return ['ai'] as const
}

export function getAiAgentDefaultKey() {
  return ['ai_agent_default'] as const
}

export function getAiAgentsKey() {
  return ['ai_agents'] as const
}

export function getAuthorizeKey() {
  return ['authorize'] as const
}

export function getCollaborationWhitelistEntriesKey() {
  return ['collaboration_whitelist_entries'] as const
}

export function getCollaborationWhitelistExemptTargetsKey() {
  return ['collaboration_whitelist_exempt_targets'] as const
}

export function getCollaborationsKey() {
  return ['collaborations'] as const
}

export function getCollectionsKey() {
  return ['collections'] as const
}

export function getCommentsKey() {
  return ['comments'] as const
}

export function getDevicePinnersKey() {
  return ['device_pinners'] as const
}

export function getEnterprisesKey() {
  return ['enterprises'] as const
}

export function getEventsKey() {
  return ['events'] as const
}

export function getFileRequestsKey() {
  return ['file_requests'] as const
}

export function getFileVersionLegalHoldsKey() {
  return ['file_version_legal_holds'] as const
}

export function getFileVersionRetentionsKey() {
  return ['file_version_retentions'] as const
}

export function getFilesKey() {
  return ['files'] as const
}

export function getFolderLocksKey() {
  return ['folder_locks'] as const
}

export function getFoldersKey() {
  return ['folders'] as const
}

export function getGroupMembershipsKey() {
  return ['group_memberships'] as const
}

export function getGroupsKey() {
  return ['groups'] as const
}

export function getIntegrationMappingsKey() {
  return ['integration_mappings'] as const
}

export function getInvitesKey() {
  return ['invites'] as const
}

export function getLegalHoldPoliciesKey() {
  return ['legal_hold_policies'] as const
}

export function getLegalHoldPolicyAssignmentsKey() {
  return ['legal_hold_policy_assignments'] as const
}

export function getMetadataCascadePoliciesKey() {
  return ['metadata_cascade_policies'] as const
}

export function getMetadataQueriesKey() {
  return ['metadata_queries'] as const
}

export function getMetadataTaxonomiesKey() {
  return ['metadata_taxonomies'] as const
}

export function getMetadataTemplatesKey() {
  return ['metadata_templates'] as const
}

export function getOauth2Key() {
  return ['oauth2'] as const
}

export function getRecentItemsKey() {
  return ['recent_items'] as const
}

export function getRetentionPoliciesKey() {
  return ['retention_policies'] as const
}

export function getRetentionPolicyAssignmentsKey() {
  return ['retention_policy_assignments'] as const
}

export function getSearchKey() {
  return ['search'] as const
}

export function getSharedItemsKey() {
  return ['shared_items'] as const
}

export function getSharedItemsAppItemsKey() {
  return ['shared_items#app_items'] as const
}

export function getSharedItemsFoldersKey() {
  return ['shared_items#folders'] as const
}

export function getSharedItemsWebLinksKey() {
  return ['shared_items#web_links'] as const
}

export function getShieldInformationBarrierReportsKey() {
  return ['shield_information_barrier_reports'] as const
}

export function getShieldInformationBarrierSegmentMembersKey() {
  return ['shield_information_barrier_segment_members'] as const
}

export function getShieldInformationBarrierSegmentRestrictionsKey() {
  return ['shield_information_barrier_segment_restrictions'] as const
}

export function getShieldInformationBarrierSegmentsKey() {
  return ['shield_information_barrier_segments'] as const
}

export function getShieldInformationBarriersKey() {
  return ['shield_information_barriers'] as const
}

export function getSignRequestsKey() {
  return ['sign_requests'] as const
}

export function getSignTemplatesKey() {
  return ['sign_templates'] as const
}

export function getSkillInvocationsKey() {
  return ['skill_invocations'] as const
}

export function getStoragePoliciesKey() {
  return ['storage_policies'] as const
}

export function getStoragePolicyAssignmentsKey() {
  return ['storage_policy_assignments'] as const
}

export function getTaskAssignmentsKey() {
  return ['task_assignments'] as const
}

export function getTasksKey() {
  return ['tasks'] as const
}

export function getTermsOfServiceUserStatusesKey() {
  return ['terms_of_service_user_statuses'] as const
}

export function getTermsOfServicesKey() {
  return ['terms_of_services'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getWebLinksKey() {
  return ['web_links'] as const
}

export function getWebhooksKey() {
  return ['webhooks'] as const
}

export function getWorkflowsKey() {
  return ['workflows'] as const
}

export function getZipDownloadsKey() {
  return ['zip_downloads'] as const
}

export function getGetAuthorizeKey(options: Parameters<typeof client.authorize.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['authorize', '/authorize', keyArgs] as const
}

export function useGetAuthorize<
  TError = Exclude<Awaited<ReturnType<typeof client.authorize.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.authorize.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.authorize.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthorizeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.authorize.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.authorize.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthorize<
  TError = Exclude<Awaited<ReturnType<typeof client.authorize.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.authorize.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.authorize.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthorizeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.authorize.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.authorize.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOauth2TokenKey() {
  return ['oauth2', '/oauth2/token', 'POST'] as const
}

export function usePostOauth2Token<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.token.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth2.token.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.oauth2.token.post>[0]
      options?: Parameters<typeof client.oauth2.token.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauth2TokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.oauth2.token.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.oauth2.token.post>[0]
        options?: Parameters<typeof client.oauth2.token.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.oauth2.token.post>[0]
            options?: Parameters<typeof client.oauth2.token.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth2.token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOauth2TokenRefreshKey() {
  return ['oauth2', '/oauth2/token#refresh', 'POST'] as const
}

export function usePostOauth2TokenRefresh<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2)['token#refresh']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.oauth2)['token#refresh']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.oauth2)['token#refresh']['post']>[0]
      options?: Parameters<(typeof client.oauth2)['token#refresh']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauth2TokenRefreshKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.oauth2)['token#refresh']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.oauth2)['token#refresh']['post']>[0]
        options?: Parameters<(typeof client.oauth2)['token#refresh']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.oauth2)['token#refresh']['post']>[0]
            options?: Parameters<(typeof client.oauth2)['token#refresh']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth2['token#refresh'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOauth2RevokeKey() {
  return ['oauth2', '/oauth2/revoke', 'POST'] as const
}

export function usePostOauth2Revoke<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.revoke.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth2.revoke.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.oauth2.revoke.post>[0]
      options?: Parameters<typeof client.oauth2.revoke.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauth2RevokeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.oauth2.revoke.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.oauth2.revoke.post>[0]
        options?: Parameters<typeof client.oauth2.revoke.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.oauth2.revoke.post>[0]
            options?: Parameters<typeof client.oauth2.revoke.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth2.revoke.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFilesFileIdKey(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/{file_id}', params, keyArgs] as const
}

export function useGetFilesFileId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.files>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilesFileIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFilesFileId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.files>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilesFileIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutFilesFileIdKey() {
  return ['files', '/files/{file_id}', 'PUT'] as const
}

export function usePutFilesFileId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.files>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.files>['put']>[0]
        options?: Parameters<ReturnType<typeof client.files>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutFilesFileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.files>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.files>['put']>[0]
        options?: Parameters<ReturnType<typeof client.files>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.files>['put']>[0]
            options?: Parameters<ReturnType<typeof client.files>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.files(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFilesFileIdKey() {
  return ['files', '/files/{file_id}', 'POST'] as const
}

export function usePostFilesFileId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.files>['post']>[0]
        options?: Parameters<ReturnType<typeof client.files>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFilesFileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.files>['post']>[0]
        options?: Parameters<ReturnType<typeof client.files>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.files>['post']>[0]
            options?: Parameters<ReturnType<typeof client.files>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.files(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteFilesFileIdKey() {
  return ['files', '/files/{file_id}', 'DELETE'] as const
}

export function useDeleteFilesFileId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.files>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.files>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFilesFileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.files>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.files>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.files>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.files>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.files(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFilesFileIdAppItemAssociationsKey(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['app_item_associations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/{file_id}/app_item_associations', params, keyArgs] as const
}

export function useGetFilesFileIdAppItemAssociations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['app_item_associations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['app_item_associations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.files>['app_item_associations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilesFileIdAppItemAssociationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['app_item_associations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files(params).app_item_associations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFilesFileIdAppItemAssociations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['app_item_associations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['app_item_associations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.files>['app_item_associations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilesFileIdAppItemAssociationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['app_item_associations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files(params).app_item_associations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFilesFileIdContentKey(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['content']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/{file_id}/content', params, keyArgs] as const
}

export function useGetFilesFileIdContent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['content']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.files>['content']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilesFileIdContentKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['content']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files(params).content.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFilesFileIdContent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['content']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.files>['content']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilesFileIdContentKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['content']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files(params).content.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostFilesFileIdContentKey() {
  return ['files', '/files/{file_id}/content', 'POST'] as const
}

export function usePostFilesFileIdContent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['content']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['content']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.files>['content']['post']>[0]
        options?: Parameters<ReturnType<typeof client.files>['content']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFilesFileIdContentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['content']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.files>['content']['post']>[0]
        options?: Parameters<ReturnType<typeof client.files>['content']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.files>['content']['post']>[0]
            options?: Parameters<ReturnType<typeof client.files>['content']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.files(params).content.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFilesContentKey() {
  return ['files', '/files/content', 'POST'] as const
}

export function usePostFilesContent<
  TError = Exclude<Awaited<ReturnType<typeof client.files.content.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.files.content.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.files.content.post>[0]
      options?: Parameters<typeof client.files.content.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFilesContentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.files.content.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.files.content.post>[0]
        options?: Parameters<typeof client.files.content.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.files.content.post>[0]
            options?: Parameters<typeof client.files.content.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.files.content.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsFilesContentKey() {
  return ['files', '/files/content', 'OPTIONS'] as const
}

export function useOptionsFilesContent<
  TError = Exclude<Awaited<ReturnType<typeof client.files.content.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.files.content.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.files.content.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsFilesContentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.files.content.options>>, { error: null }>['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.files.content.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.files.content.options>[0] } },
      ) => {
        const { data, error } = await client.files.content.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFilesUploadSessionsKey() {
  return ['files', '/files/upload_sessions', 'POST'] as const
}

export function usePostFilesUploadSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.files.upload_sessions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.files.upload_sessions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.files.upload_sessions.post>[0]
      options?: Parameters<typeof client.files.upload_sessions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFilesUploadSessionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.files.upload_sessions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.files.upload_sessions.post>[0]
        options?: Parameters<typeof client.files.upload_sessions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.files.upload_sessions.post>[0]
            options?: Parameters<typeof client.files.upload_sessions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.files.upload_sessions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFilesFileIdUploadSessionsKey() {
  return ['files', '/files/{file_id}/upload_sessions', 'POST'] as const
}

export function usePostFilesFileIdUploadSessions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['upload_sessions']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['upload_sessions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.files>['upload_sessions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.files>['upload_sessions']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFilesFileIdUploadSessionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['upload_sessions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.files>['upload_sessions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.files>['upload_sessions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.files>['upload_sessions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.files>['upload_sessions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .files(params)
          .upload_sessions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFilesUploadSessionsUploadSessionIdKey(
  params: Parameters<typeof client.files.upload_sessions>[0],
) {
  return ['files', '/files/upload_sessions/{upload_session_id}', params] as const
}

export function useGetFilesUploadSessionsUploadSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files.upload_sessions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.files.upload_sessions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilesUploadSessionsUploadSessionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files.upload_sessions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFilesUploadSessionsUploadSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files.upload_sessions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.files.upload_sessions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilesUploadSessionsUploadSessionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files.upload_sessions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutFilesUploadSessionsUploadSessionIdKey() {
  return ['files', '/files/upload_sessions/{upload_session_id}', 'PUT'] as const
}

export function usePutFilesUploadSessionsUploadSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files.upload_sessions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.files.upload_sessions>['put']>[0]
        options: Parameters<ReturnType<typeof client.files.upload_sessions>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutFilesUploadSessionsUploadSessionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.files.upload_sessions>['put']>[0]
        options: Parameters<ReturnType<typeof client.files.upload_sessions>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.files.upload_sessions>['put']>[0]
            options: Parameters<ReturnType<typeof client.files.upload_sessions>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.files
          .upload_sessions(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteFilesUploadSessionsUploadSessionIdKey() {
  return ['files', '/files/upload_sessions/{upload_session_id}', 'DELETE'] as const
}

export function useDeleteFilesUploadSessionsUploadSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files.upload_sessions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.files.upload_sessions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.files.upload_sessions>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFilesUploadSessionsUploadSessionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.files.upload_sessions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.files.upload_sessions>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.files.upload_sessions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.files.upload_sessions>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.files
          .upload_sessions(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFilesUploadSessionsUploadSessionIdPartsKey(
  params: Parameters<typeof client.files.upload_sessions>[0],
  options?: Parameters<ReturnType<typeof client.files.upload_sessions>['parts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/upload_sessions/{upload_session_id}/parts', params, keyArgs] as const
}

export function useGetFilesUploadSessionsUploadSessionIdParts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['parts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files.upload_sessions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['parts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.files.upload_sessions>['parts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilesUploadSessionsUploadSessionIdPartsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['parts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files.upload_sessions(params).parts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFilesUploadSessionsUploadSessionIdParts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['parts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files.upload_sessions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['parts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.files.upload_sessions>['parts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilesUploadSessionsUploadSessionIdPartsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['parts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files.upload_sessions(params).parts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostFilesUploadSessionsUploadSessionIdPlanKey() {
  return ['files', '/files/upload_sessions/{upload_session_id}/plan', 'POST'] as const
}

export function usePostFilesUploadSessionsUploadSessionIdPlan<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['plan']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files.upload_sessions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['plan']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.files.upload_sessions>['plan']['post']>[0]
        options?: Parameters<ReturnType<typeof client.files.upload_sessions>['plan']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFilesUploadSessionsUploadSessionIdPlanKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['plan']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.files.upload_sessions>['plan']['post']>[0]
        options?: Parameters<ReturnType<typeof client.files.upload_sessions>['plan']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.files.upload_sessions>['plan']['post']>[0]
            options?: Parameters<ReturnType<typeof client.files.upload_sessions>['plan']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.files
          .upload_sessions(params)
          .plan.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFilesUploadSessionsUploadSessionIdCommitKey() {
  return ['files', '/files/upload_sessions/{upload_session_id}/commit', 'POST'] as const
}

export function usePostFilesUploadSessionsUploadSessionIdCommit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['commit']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files.upload_sessions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['commit']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.files.upload_sessions>['commit']['post']>[0]
        options: Parameters<ReturnType<typeof client.files.upload_sessions>['commit']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFilesUploadSessionsUploadSessionIdCommitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['commit']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.files.upload_sessions>['commit']['post']>[0]
        options: Parameters<ReturnType<typeof client.files.upload_sessions>['commit']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.files.upload_sessions>['commit']['post']>[0]
            options: Parameters<
              ReturnType<typeof client.files.upload_sessions>['commit']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.files
          .upload_sessions(params)
          .commit.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFilesFileIdCopyKey() {
  return ['files', '/files/{file_id}/copy', 'POST'] as const
}

export function usePostFilesFileIdCopy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['copy']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['copy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.files>['copy']['post']>[0]
        options?: Parameters<ReturnType<typeof client.files>['copy']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFilesFileIdCopyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['copy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.files>['copy']['post']>[0]
        options?: Parameters<ReturnType<typeof client.files>['copy']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.files>['copy']['post']>[0]
            options?: Parameters<ReturnType<typeof client.files>['copy']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.files(params).copy.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFilesFileIdCollaborationsKey(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['collaborations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/{file_id}/collaborations', params, keyArgs] as const
}

export function useGetFilesFileIdCollaborations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['collaborations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['collaborations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.files>['collaborations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilesFileIdCollaborationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['collaborations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files(params).collaborations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFilesFileIdCollaborations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['collaborations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['collaborations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.files>['collaborations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilesFileIdCollaborationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['collaborations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files(params).collaborations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFilesFileIdCommentsKey(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['comments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/{file_id}/comments', params, keyArgs] as const
}

export function useGetFilesFileIdComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['comments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.files>['comments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilesFileIdCommentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['comments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files(params).comments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFilesFileIdComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['comments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.files>['comments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilesFileIdCommentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['comments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files(params).comments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFilesFileIdTasksKey(params: Parameters<typeof client.files>[0]) {
  return ['files', '/files/{file_id}/tasks', params] as const
}

export function useGetFilesFileIdTasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.files>['tasks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilesFileIdTasksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files(params).tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFilesFileIdTasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.files>['tasks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilesFileIdTasksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files(params).tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFilesFileIdTrashKey(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['trash']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/{file_id}/trash', params, keyArgs] as const
}

export function useGetFilesFileIdTrash<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['trash']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['trash']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.files>['trash']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilesFileIdTrashKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['trash']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files(params).trash.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFilesFileIdTrash<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['trash']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['trash']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.files>['trash']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilesFileIdTrashKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['trash']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files(params).trash.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteFilesFileIdTrashKey() {
  return ['files', '/files/{file_id}/trash', 'DELETE'] as const
}

export function useDeleteFilesFileIdTrash<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['trash']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['trash']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.files>['trash']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.files>['trash']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFilesFileIdTrashKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['trash']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.files>['trash']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.files>['trash']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.files>['trash']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.files>['trash']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.files(params).trash.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFilesFileIdVersionsKey(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/{file_id}/versions', params, keyArgs] as const
}

export function useGetFilesFileIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.files>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilesFileIdVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFilesFileIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.files>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilesFileIdVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFilesFileIdVersionsFileVersionIdKey(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['versions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.files>['versions']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/{file_id}/versions/{file_version_id}', params, params2, keyArgs] as const
}

export function useGetFilesFileIdVersionsFileVersionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['versions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['versions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.files>['versions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilesFileIdVersionsFileVersionIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['versions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files(params).versions(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFilesFileIdVersionsFileVersionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['versions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['versions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.files>['versions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilesFileIdVersionsFileVersionIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['versions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files(params).versions(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutFilesFileIdVersionsFileVersionIdKey() {
  return ['files', '/files/{file_id}/versions/{file_version_id}', 'PUT'] as const
}

export function usePutFilesFileIdVersionsFileVersionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['versions']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['versions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['versions']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.files>['versions']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.files>['versions']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutFilesFileIdVersionsFileVersionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['versions']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.files>['versions']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.files>['versions']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.files>['versions']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.files>['versions']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .files(params)
          .versions(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteFilesFileIdVersionsFileVersionIdKey() {
  return ['files', '/files/{file_id}/versions/{file_version_id}', 'DELETE'] as const
}

export function useDeleteFilesFileIdVersionsFileVersionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['versions']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['versions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['versions']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.files>['versions']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.files>['versions']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFilesFileIdVersionsFileVersionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['versions']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.files>['versions']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.files>['versions']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.files>['versions']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.files>['versions']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .files(params)
          .versions(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFilesFileIdVersionsCurrentKey() {
  return ['files', '/files/{file_id}/versions/current', 'POST'] as const
}

export function usePostFilesFileIdVersionsCurrent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['versions']['current']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['versions']['current']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.files>['versions']['current']['post']>[0]
        options?: Parameters<ReturnType<typeof client.files>['versions']['current']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFilesFileIdVersionsCurrentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['versions']['current']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.files>['versions']['current']['post']>[0]
        options?: Parameters<ReturnType<typeof client.files>['versions']['current']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.files>['versions']['current']['post']>[0]
            options?: Parameters<ReturnType<typeof client.files>['versions']['current']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .files(params)
          .versions.current.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFilesFileIdMetadataKey(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['metadata']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/{file_id}/metadata', params, keyArgs] as const
}

export function useGetFilesFileIdMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['metadata']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.files>['metadata']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilesFileIdMetadataKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['metadata']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files(params).metadata.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFilesFileIdMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['metadata']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.files>['metadata']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilesFileIdMetadataKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['metadata']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files(params).metadata.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoKey(
  params: Parameters<typeof client.files>[0],
) {
  return [
    'files',
    '/files/{file_id}/metadata/enterprise/securityClassification-6VMVochwUWo',
    params,
  ] as const
}

export function useGetFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWo<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.files
        >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.files
            >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        typeof client.files
      >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.files
            >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .files(params)
          .metadata.enterprise['securityClassification-6VMVochwUWo'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWo<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.files
        >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.files
            >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        typeof client.files
      >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.files
            >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .files(params)
          .metadata.enterprise['securityClassification-6VMVochwUWo'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoKey() {
  return [
    'files',
    '/files/{file_id}/metadata/enterprise/securityClassification-6VMVochwUWo',
    'PUT',
  ] as const
}

export function usePutFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWo<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.files
        >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.files
            >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.files
          >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.files
          >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.files
            >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.files
          >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.files
          >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['put']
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
              ReturnType<
                typeof client.files
              >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.files
              >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .files(params)
          .metadata.enterprise['securityClassification-6VMVochwUWo'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoKey() {
  return [
    'files',
    '/files/{file_id}/metadata/enterprise/securityClassification-6VMVochwUWo',
    'POST',
  ] as const
}

export function usePostFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWo<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.files
        >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.files
            >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.files
          >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.files
          >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.files
            >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.files
          >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.files
          >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['post']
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
              ReturnType<
                typeof client.files
              >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.files
              >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .files(params)
          .metadata.enterprise['securityClassification-6VMVochwUWo'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoKey() {
  return [
    'files',
    '/files/{file_id}/metadata/enterprise/securityClassification-6VMVochwUWo',
    'DELETE',
  ] as const
}

export function useDeleteFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWo<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.files
        >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.files
            >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            typeof client.files
          >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.files
          >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.files
            >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            typeof client.files
          >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.files
          >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['delete']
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
            body?: Parameters<
              ReturnType<
                typeof client.files
              >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.files
              >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .files(params)
          .metadata.enterprise['securityClassification-6VMVochwUWo'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFilesFileIdMetadataScopeTemplateKeyKey(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['metadata']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.files>['metadata']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'files',
    '/files/{file_id}/metadata/{scope}/{template_key}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetFilesFileIdMetadataScopeTemplateKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['metadata']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.files>['metadata']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilesFileIdMetadataScopeTemplateKeyKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .files(params)
          .metadata(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFilesFileIdMetadataScopeTemplateKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['metadata']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.files>['metadata']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilesFileIdMetadataScopeTemplateKeyKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .files(params)
          .metadata(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutFilesFileIdMetadataScopeTemplateKeyKey() {
  return ['files', '/files/{file_id}/metadata/{scope}/{template_key}', 'PUT'] as const
}

export function usePutFilesFileIdMetadataScopeTemplateKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['metadata']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.files>['metadata']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutFilesFileIdMetadataScopeTemplateKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['put']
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
              ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .files(params)
          .metadata(params2)(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFilesFileIdMetadataScopeTemplateKeyKey() {
  return ['files', '/files/{file_id}/metadata/{scope}/{template_key}', 'POST'] as const
}

export function usePostFilesFileIdMetadataScopeTemplateKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['metadata']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.files>['metadata']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFilesFileIdMetadataScopeTemplateKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['post']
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
              ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .files(params)
          .metadata(params2)(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteFilesFileIdMetadataScopeTemplateKeyKey() {
  return ['files', '/files/{file_id}/metadata/{scope}/{template_key}', 'DELETE'] as const
}

export function useDeleteFilesFileIdMetadataScopeTemplateKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['metadata']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.files>['metadata']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFilesFileIdMetadataScopeTemplateKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['delete']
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
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .files(params)
          .metadata(params2)(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFilesFileIdMetadataGlobalBoxSkillsCardsKey(
  params: Parameters<typeof client.files>[0],
) {
  return ['files', '/files/{file_id}/metadata/global/boxSkillsCards', params] as const
}

export function useGetFilesFileIdMetadataGlobalBoxSkillsCards<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilesFileIdMetadataGlobalBoxSkillsCardsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .files(params)
          .metadata.global.boxSkillsCards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFilesFileIdMetadataGlobalBoxSkillsCards<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilesFileIdMetadataGlobalBoxSkillsCardsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .files(params)
          .metadata.global.boxSkillsCards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutFilesFileIdMetadataGlobalBoxSkillsCardsKey() {
  return ['files', '/files/{file_id}/metadata/global/boxSkillsCards', 'PUT'] as const
}

export function usePutFilesFileIdMetadataGlobalBoxSkillsCards<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutFilesFileIdMetadataGlobalBoxSkillsCardsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['put']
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
              ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .files(params)
          .metadata.global.boxSkillsCards.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFilesFileIdMetadataGlobalBoxSkillsCardsKey() {
  return ['files', '/files/{file_id}/metadata/global/boxSkillsCards', 'POST'] as const
}

export function usePostFilesFileIdMetadataGlobalBoxSkillsCards<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFilesFileIdMetadataGlobalBoxSkillsCardsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['post']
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
              ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .files(params)
          .metadata.global.boxSkillsCards.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteFilesFileIdMetadataGlobalBoxSkillsCardsKey() {
  return ['files', '/files/{file_id}/metadata/global/boxSkillsCards', 'DELETE'] as const
}

export function useDeleteFilesFileIdMetadataGlobalBoxSkillsCards<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFilesFileIdMetadataGlobalBoxSkillsCardsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['delete']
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
            body?: Parameters<
              ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .files(params)
          .metadata.global.boxSkillsCards.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFilesFileIdWatermarkKey(params: Parameters<typeof client.files>[0]) {
  return ['files', '/files/{file_id}/watermark', params] as const
}

export function useGetFilesFileIdWatermark<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['watermark']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['watermark']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.files>['watermark']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilesFileIdWatermarkKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['watermark']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files(params).watermark.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFilesFileIdWatermark<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['watermark']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['watermark']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.files>['watermark']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilesFileIdWatermarkKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['watermark']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files(params).watermark.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutFilesFileIdWatermarkKey() {
  return ['files', '/files/{file_id}/watermark', 'PUT'] as const
}

export function usePutFilesFileIdWatermark<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['watermark']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['watermark']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.files>['watermark']['put']>[0]
        options?: Parameters<ReturnType<typeof client.files>['watermark']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutFilesFileIdWatermarkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['watermark']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.files>['watermark']['put']>[0]
        options?: Parameters<ReturnType<typeof client.files>['watermark']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.files>['watermark']['put']>[0]
            options?: Parameters<ReturnType<typeof client.files>['watermark']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.files(params).watermark.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteFilesFileIdWatermarkKey() {
  return ['files', '/files/{file_id}/watermark', 'DELETE'] as const
}

export function useDeleteFilesFileIdWatermark<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['watermark']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['watermark']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.files>['watermark']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.files>['watermark']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFilesFileIdWatermarkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.files>['watermark']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.files>['watermark']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.files>['watermark']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.files>['watermark']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.files>['watermark']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.files(params).watermark.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFileRequestsFileRequestIdKey(
  params: Parameters<typeof client.file_requests>[0],
) {
  return ['file_requests', '/file_requests/{file_request_id}', params] as const
}

export function useGetFileRequestsFileRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file_requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.file_requests>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.file_requests>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.file_requests>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFileRequestsFileRequestIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.file_requests>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.file_requests(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFileRequestsFileRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file_requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.file_requests>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.file_requests>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.file_requests>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFileRequestsFileRequestIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.file_requests>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.file_requests(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutFileRequestsFileRequestIdKey() {
  return ['file_requests', '/file_requests/{file_request_id}', 'PUT'] as const
}

export function usePutFileRequestsFileRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file_requests>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.file_requests>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.file_requests>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.file_requests>['put']>[0]
        options?: Parameters<ReturnType<typeof client.file_requests>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutFileRequestsFileRequestIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.file_requests>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.file_requests>['put']>[0]
        options?: Parameters<ReturnType<typeof client.file_requests>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.file_requests>['put']>[0]
            options?: Parameters<ReturnType<typeof client.file_requests>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.file_requests(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteFileRequestsFileRequestIdKey() {
  return ['file_requests', '/file_requests/{file_request_id}', 'DELETE'] as const
}

export function useDeleteFileRequestsFileRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file_requests>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.file_requests>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.file_requests>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.file_requests>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.file_requests>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFileRequestsFileRequestIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.file_requests>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.file_requests>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.file_requests>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.file_requests>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.file_requests>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.file_requests(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFileRequestsFileRequestIdCopyKey() {
  return ['file_requests', '/file_requests/{file_request_id}/copy', 'POST'] as const
}

export function usePostFileRequestsFileRequestIdCopy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file_requests>['copy']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.file_requests>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.file_requests>['copy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.file_requests>['copy']['post']>[0]
        options?: Parameters<ReturnType<typeof client.file_requests>['copy']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFileRequestsFileRequestIdCopyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.file_requests>['copy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.file_requests>['copy']['post']>[0]
        options?: Parameters<ReturnType<typeof client.file_requests>['copy']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.file_requests>['copy']['post']>[0]
            options?: Parameters<ReturnType<typeof client.file_requests>['copy']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.file_requests(params).copy.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFoldersFolderIdKey(
  params: Parameters<typeof client.folders>[0],
  options?: Parameters<ReturnType<typeof client.folders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['folders', '/folders/{folder_id}', params, keyArgs] as const
}

export function useGetFoldersFolderId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.folders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFoldersFolderIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.folders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFoldersFolderId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.folders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFoldersFolderIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.folders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutFoldersFolderIdKey() {
  return ['folders', '/folders/{folder_id}', 'PUT'] as const
}

export function usePutFoldersFolderId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.folders>['put']>[0]
        options?: Parameters<ReturnType<typeof client.folders>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutFoldersFolderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.folders>['put']>[0]
        options?: Parameters<ReturnType<typeof client.folders>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.folders>['put']>[0]
            options?: Parameters<ReturnType<typeof client.folders>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.folders(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFoldersFolderIdKey() {
  return ['folders', '/folders/{folder_id}', 'POST'] as const
}

export function usePostFoldersFolderId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.folders>['post']>[0]
        options?: Parameters<ReturnType<typeof client.folders>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFoldersFolderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.folders>['post']>[0]
        options?: Parameters<ReturnType<typeof client.folders>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.folders>['post']>[0]
            options?: Parameters<ReturnType<typeof client.folders>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.folders(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteFoldersFolderIdKey() {
  return ['folders', '/folders/{folder_id}', 'DELETE'] as const
}

export function useDeleteFoldersFolderId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.folders>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.folders>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFoldersFolderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.folders>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.folders>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.folders>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.folders>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.folders(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFoldersFolderIdAppItemAssociationsKey(
  params: Parameters<typeof client.folders>[0],
  options?: Parameters<ReturnType<typeof client.folders>['app_item_associations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['folders', '/folders/{folder_id}/app_item_associations', params, keyArgs] as const
}

export function useGetFoldersFolderIdAppItemAssociations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['app_item_associations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['app_item_associations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.folders>['app_item_associations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFoldersFolderIdAppItemAssociationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['app_item_associations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .folders(params)
          .app_item_associations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFoldersFolderIdAppItemAssociations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['app_item_associations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['app_item_associations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.folders>['app_item_associations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFoldersFolderIdAppItemAssociationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['app_item_associations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .folders(params)
          .app_item_associations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFoldersFolderIdItemsKey(
  params: Parameters<typeof client.folders>[0],
  options?: Parameters<ReturnType<typeof client.folders>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['folders', '/folders/{folder_id}/items', params, keyArgs] as const
}

export function useGetFoldersFolderIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['items']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.folders>['items']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFoldersFolderIdItemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.folders(params).items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFoldersFolderIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['items']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.folders>['items']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFoldersFolderIdItemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.folders(params).items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostFoldersKey() {
  return ['folders', '/folders', 'POST'] as const
}

export function usePostFolders<
  TError = Exclude<Awaited<ReturnType<typeof client.folders.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.folders.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.folders.post>[0]
      options?: Parameters<typeof client.folders.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFoldersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.folders.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.folders.post>[0]
        options?: Parameters<typeof client.folders.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.folders.post>[0]
            options?: Parameters<typeof client.folders.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.folders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFoldersFolderIdCopyKey() {
  return ['folders', '/folders/{folder_id}/copy', 'POST'] as const
}

export function usePostFoldersFolderIdCopy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['copy']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['copy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.folders>['copy']['post']>[0]
        options?: Parameters<ReturnType<typeof client.folders>['copy']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFoldersFolderIdCopyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['copy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.folders>['copy']['post']>[0]
        options?: Parameters<ReturnType<typeof client.folders>['copy']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.folders>['copy']['post']>[0]
            options?: Parameters<ReturnType<typeof client.folders>['copy']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.folders(params).copy.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFoldersFolderIdCollaborationsKey(
  params: Parameters<typeof client.folders>[0],
  options?: Parameters<ReturnType<typeof client.folders>['collaborations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['folders', '/folders/{folder_id}/collaborations', params, keyArgs] as const
}

export function useGetFoldersFolderIdCollaborations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['collaborations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['collaborations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.folders>['collaborations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFoldersFolderIdCollaborationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['collaborations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.folders(params).collaborations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFoldersFolderIdCollaborations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['collaborations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['collaborations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.folders>['collaborations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFoldersFolderIdCollaborationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['collaborations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.folders(params).collaborations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFoldersFolderIdTrashKey(
  params: Parameters<typeof client.folders>[0],
  options?: Parameters<ReturnType<typeof client.folders>['trash']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['folders', '/folders/{folder_id}/trash', params, keyArgs] as const
}

export function useGetFoldersFolderIdTrash<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['trash']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['trash']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.folders>['trash']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFoldersFolderIdTrashKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['trash']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.folders(params).trash.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFoldersFolderIdTrash<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['trash']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['trash']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.folders>['trash']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFoldersFolderIdTrashKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['trash']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.folders(params).trash.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteFoldersFolderIdTrashKey() {
  return ['folders', '/folders/{folder_id}/trash', 'DELETE'] as const
}

export function useDeleteFoldersFolderIdTrash<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['trash']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['trash']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.folders>['trash']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.folders>['trash']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFoldersFolderIdTrashKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['trash']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.folders>['trash']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.folders>['trash']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.folders>['trash']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.folders>['trash']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.folders(params).trash.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFoldersFolderIdMetadataKey(
  params: Parameters<typeof client.folders>[0],
  options?: Parameters<ReturnType<typeof client.folders>['metadata']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['folders', '/folders/{folder_id}/metadata', params, keyArgs] as const
}

export function useGetFoldersFolderIdMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['metadata']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.folders>['metadata']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFoldersFolderIdMetadataKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['metadata']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.folders(params).metadata.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFoldersFolderIdMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['metadata']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.folders>['metadata']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFoldersFolderIdMetadataKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['metadata']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.folders(params).metadata.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoKey(
  params: Parameters<typeof client.folders>[0],
) {
  return [
    'folders',
    '/folders/{folder_id}/metadata/enterprise/securityClassification-6VMVochwUWo',
    params,
  ] as const
}

export function useGetFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWo<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.folders
        >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.folders
            >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        typeof client.folders
      >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.folders
            >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .folders(params)
          .metadata.enterprise['securityClassification-6VMVochwUWo'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWo<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.folders
        >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.folders
            >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        typeof client.folders
      >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.folders
            >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .folders(params)
          .metadata.enterprise['securityClassification-6VMVochwUWo'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoKey() {
  return [
    'folders',
    '/folders/{folder_id}/metadata/enterprise/securityClassification-6VMVochwUWo',
    'PUT',
  ] as const
}

export function usePutFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWo<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.folders
        >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.folders
            >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.folders
          >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.folders
          >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.folders
            >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.folders
          >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.folders
          >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['put']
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
              ReturnType<
                typeof client.folders
              >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.folders
              >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .folders(params)
          .metadata.enterprise['securityClassification-6VMVochwUWo'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoKey() {
  return [
    'folders',
    '/folders/{folder_id}/metadata/enterprise/securityClassification-6VMVochwUWo',
    'POST',
  ] as const
}

export function usePostFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWo<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.folders
        >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.folders
            >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.folders
          >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.folders
          >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.folders
            >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.folders
          >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.folders
          >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['post']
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
              ReturnType<
                typeof client.folders
              >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.folders
              >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .folders(params)
          .metadata.enterprise['securityClassification-6VMVochwUWo'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoKey() {
  return [
    'folders',
    '/folders/{folder_id}/metadata/enterprise/securityClassification-6VMVochwUWo',
    'DELETE',
  ] as const
}

export function useDeleteFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWo<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.folders
        >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.folders
            >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            typeof client.folders
          >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.folders
          >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.folders
            >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            typeof client.folders
          >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.folders
          >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['delete']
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
            body?: Parameters<
              ReturnType<
                typeof client.folders
              >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.folders
              >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .folders(params)
          .metadata.enterprise['securityClassification-6VMVochwUWo'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFoldersFolderIdMetadataScopeTemplateKeyKey(
  params: Parameters<typeof client.folders>[0],
  params2: Parameters<ReturnType<typeof client.folders>['metadata']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.folders>['metadata']>>[0],
) {
  return [
    'folders',
    '/folders/{folder_id}/metadata/{scope}/{template_key}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetFoldersFolderIdMetadataScopeTemplateKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.folders>[0],
  params2: Parameters<ReturnType<typeof client.folders>['metadata']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.folders>['metadata']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFoldersFolderIdMetadataScopeTemplateKeyKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .folders(params)
          .metadata(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFoldersFolderIdMetadataScopeTemplateKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.folders>[0],
  params2: Parameters<ReturnType<typeof client.folders>['metadata']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.folders>['metadata']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFoldersFolderIdMetadataScopeTemplateKeyKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .folders(params)
          .metadata(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutFoldersFolderIdMetadataScopeTemplateKeyKey() {
  return ['folders', '/folders/{folder_id}/metadata/{scope}/{template_key}', 'PUT'] as const
}

export function usePutFoldersFolderIdMetadataScopeTemplateKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.folders>[0],
  params2: Parameters<ReturnType<typeof client.folders>['metadata']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.folders>['metadata']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutFoldersFolderIdMetadataScopeTemplateKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['put']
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
              ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .folders(params)
          .metadata(params2)(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFoldersFolderIdMetadataScopeTemplateKeyKey() {
  return ['folders', '/folders/{folder_id}/metadata/{scope}/{template_key}', 'POST'] as const
}

export function usePostFoldersFolderIdMetadataScopeTemplateKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.folders>[0],
  params2: Parameters<ReturnType<typeof client.folders>['metadata']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.folders>['metadata']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFoldersFolderIdMetadataScopeTemplateKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['post']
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
              ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .folders(params)
          .metadata(params2)(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteFoldersFolderIdMetadataScopeTemplateKeyKey() {
  return ['folders', '/folders/{folder_id}/metadata/{scope}/{template_key}', 'DELETE'] as const
}

export function useDeleteFoldersFolderIdMetadataScopeTemplateKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.folders>[0],
  params2: Parameters<ReturnType<typeof client.folders>['metadata']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.folders>['metadata']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFoldersFolderIdMetadataScopeTemplateKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['delete']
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
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .folders(params)
          .metadata(params2)(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFoldersTrashItemsKey(
  options?: Parameters<typeof client.folders.trash.items.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['folders', '/folders/trash/items', keyArgs] as const
}

export function useGetFoldersTrashItems<
  TError = Exclude<Awaited<ReturnType<typeof client.folders.trash.items.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.folders.trash.items.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.folders.trash.items.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFoldersTrashItemsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.folders.trash.items.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.folders.trash.items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFoldersTrashItems<
  TError = Exclude<Awaited<ReturnType<typeof client.folders.trash.items.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.folders.trash.items.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.folders.trash.items.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFoldersTrashItemsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.folders.trash.items.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.folders.trash.items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFoldersFolderIdWatermarkKey(params: Parameters<typeof client.folders>[0]) {
  return ['folders', '/folders/{folder_id}/watermark', params] as const
}

export function useGetFoldersFolderIdWatermark<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['watermark']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['watermark']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.folders>['watermark']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFoldersFolderIdWatermarkKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['watermark']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.folders(params).watermark.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFoldersFolderIdWatermark<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['watermark']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['watermark']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.folders>['watermark']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFoldersFolderIdWatermarkKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['watermark']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.folders(params).watermark.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutFoldersFolderIdWatermarkKey() {
  return ['folders', '/folders/{folder_id}/watermark', 'PUT'] as const
}

export function usePutFoldersFolderIdWatermark<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['watermark']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['watermark']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.folders>['watermark']['put']>[0]
        options?: Parameters<ReturnType<typeof client.folders>['watermark']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutFoldersFolderIdWatermarkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['watermark']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.folders>['watermark']['put']>[0]
        options?: Parameters<ReturnType<typeof client.folders>['watermark']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.folders>['watermark']['put']>[0]
            options?: Parameters<ReturnType<typeof client.folders>['watermark']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.folders(params).watermark.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteFoldersFolderIdWatermarkKey() {
  return ['folders', '/folders/{folder_id}/watermark', 'DELETE'] as const
}

export function useDeleteFoldersFolderIdWatermark<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['watermark']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['watermark']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.folders>['watermark']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.folders>['watermark']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFoldersFolderIdWatermarkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['watermark']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.folders>['watermark']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.folders>['watermark']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.folders>['watermark']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.folders>['watermark']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.folders(params).watermark.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFolderLocksKey(options: Parameters<typeof client.folder_locks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['folder_locks', '/folder_locks', keyArgs] as const
}

export function useGetFolderLocks<
  TError = Exclude<Awaited<ReturnType<typeof client.folder_locks.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.folder_locks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.folder_locks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFolderLocksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.folder_locks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.folder_locks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFolderLocks<
  TError = Exclude<Awaited<ReturnType<typeof client.folder_locks.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.folder_locks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.folder_locks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFolderLocksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.folder_locks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.folder_locks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostFolderLocksKey() {
  return ['folder_locks', '/folder_locks', 'POST'] as const
}

export function usePostFolderLocks<
  TError = Exclude<Awaited<ReturnType<typeof client.folder_locks.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.folder_locks.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.folder_locks.post>[0]
      options?: Parameters<typeof client.folder_locks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFolderLocksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.folder_locks.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.folder_locks.post>[0]
        options?: Parameters<typeof client.folder_locks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.folder_locks.post>[0]
            options?: Parameters<typeof client.folder_locks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.folder_locks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteFolderLocksFolderLockIdKey() {
  return ['folder_locks', '/folder_locks/{folder_lock_id}', 'DELETE'] as const
}

export function useDeleteFolderLocksFolderLockId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folder_locks>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.folder_locks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folder_locks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.folder_locks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.folder_locks>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFolderLocksFolderLockIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folder_locks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.folder_locks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.folder_locks>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.folder_locks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.folder_locks>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.folder_locks(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMetadataTemplatesKey(
  options: Parameters<typeof client.metadata_templates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metadata_templates', '/metadata_templates', keyArgs] as const
}

export function useGetMetadataTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.metadata_templates.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.metadata_templates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.metadata_templates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetadataTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.metadata_templates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metadata_templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetadataTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.metadata_templates.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.metadata_templates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.metadata_templates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetadataTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.metadata_templates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metadata_templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaKey() {
  return [
    'metadata_templates',
    '/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema',
  ] as const
}

export function useGetMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchema<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.metadata_templates.enterprise[
            'securityClassification-6VMVochwUWo'
          ].schema.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchema<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.metadata_templates.enterprise[
            'securityClassification-6VMVochwUWo'
          ].schema.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaAddKey() {
  return [
    'metadata_templates',
    '/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema#add',
    'PUT',
  ] as const
}

export function usePutMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaAdd<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema#add']['put']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema#add']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema#add']['put']
      >[0]
      options?: Parameters<
        (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema#add']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema#add']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema#add']['put']
        >[0]
        options?: Parameters<
          (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema#add']['put']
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
              (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema#add']['put']
            >[0]
            options?: Parameters<
              (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema#add']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.metadata_templates.enterprise[
          'securityClassification-6VMVochwUWo'
        ]['schema#add'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaUpdateKey() {
  return [
    'metadata_templates',
    '/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema#update',
    'PUT',
  ] as const
}

export function usePutMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema#update']['put']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema#update']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema#update']['put']
      >[0]
      options?: Parameters<
        (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema#update']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema#update']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema#update']['put']
        >[0]
        options?: Parameters<
          (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema#update']['put']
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
              (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema#update']['put']
            >[0]
            options?: Parameters<
              (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema#update']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.metadata_templates.enterprise[
          'securityClassification-6VMVochwUWo'
        ]['schema#update'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMetadataTemplatesScopeTemplateKeySchemaKey(
  params: Parameters<typeof client.metadata_templates>[0],
  params2: Parameters<ReturnType<typeof client.metadata_templates>>[0],
) {
  return [
    'metadata_templates',
    '/metadata_templates/{scope}/{template_key}/schema',
    params,
    params2,
  ] as const
}

export function useGetMetadataTemplatesScopeTemplateKeySchema<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata_templates>[0],
  params2: Parameters<ReturnType<typeof client.metadata_templates>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetadataTemplatesScopeTemplateKeySchemaKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .metadata_templates(params)(params2)
          .schema.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetadataTemplatesScopeTemplateKeySchema<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata_templates>[0],
  params2: Parameters<ReturnType<typeof client.metadata_templates>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetadataTemplatesScopeTemplateKeySchemaKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .metadata_templates(params)(params2)
          .schema.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutMetadataTemplatesScopeTemplateKeySchemaKey() {
  return ['metadata_templates', '/metadata_templates/{scope}/{template_key}/schema', 'PUT'] as const
}

export function usePutMetadataTemplatesScopeTemplateKeySchema<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata_templates>[0],
  params2: Parameters<ReturnType<typeof client.metadata_templates>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMetadataTemplatesScopeTemplateKeySchemaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['put']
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
              ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .metadata_templates(params)(params2)
          .schema.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteMetadataTemplatesScopeTemplateKeySchemaKey() {
  return [
    'metadata_templates',
    '/metadata_templates/{scope}/{template_key}/schema',
    'DELETE',
  ] as const
}

export function useDeleteMetadataTemplatesScopeTemplateKeySchema<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata_templates>[0],
  params2: Parameters<ReturnType<typeof client.metadata_templates>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMetadataTemplatesScopeTemplateKeySchemaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['delete']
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
            body?: Parameters<
              ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .metadata_templates(params)(params2)
          .schema.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMetadataTemplatesTemplateIdKey(
  params: Parameters<typeof client.metadata_templates>[0],
) {
  return ['metadata_templates', '/metadata_templates/{template_id}', params] as const
}

export function useGetMetadataTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata_templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata_templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata_templates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.metadata_templates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetadataTemplatesTemplateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata_templates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metadata_templates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetadataTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata_templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata_templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata_templates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.metadata_templates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetadataTemplatesTemplateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata_templates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metadata_templates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMetadataTemplatesGlobalKey(
  options?: Parameters<typeof client.metadata_templates.global.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metadata_templates', '/metadata_templates/global', keyArgs] as const
}

export function useGetMetadataTemplatesGlobal<
  TError = Exclude<Awaited<ReturnType<typeof client.metadata_templates.global.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.metadata_templates.global.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.metadata_templates.global.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetadataTemplatesGlobalKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.metadata_templates.global.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metadata_templates.global.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetadataTemplatesGlobal<
  TError = Exclude<Awaited<ReturnType<typeof client.metadata_templates.global.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.metadata_templates.global.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.metadata_templates.global.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetadataTemplatesGlobalKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.metadata_templates.global.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metadata_templates.global.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMetadataTemplatesEnterpriseKey(
  options?: Parameters<typeof client.metadata_templates.enterprise.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metadata_templates', '/metadata_templates/enterprise', keyArgs] as const
}

export function useGetMetadataTemplatesEnterprise<
  TError = Exclude<
    Awaited<ReturnType<typeof client.metadata_templates.enterprise.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.metadata_templates.enterprise.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.metadata_templates.enterprise.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetadataTemplatesEnterpriseKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.metadata_templates.enterprise.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metadata_templates.enterprise.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetadataTemplatesEnterprise<
  TError = Exclude<
    Awaited<ReturnType<typeof client.metadata_templates.enterprise.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.metadata_templates.enterprise.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.metadata_templates.enterprise.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetadataTemplatesEnterpriseKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.metadata_templates.enterprise.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metadata_templates.enterprise.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMetadataTemplatesSchemaKey() {
  return ['metadata_templates', '/metadata_templates/schema', 'POST'] as const
}

export function usePostMetadataTemplatesSchema<
  TError = Exclude<
    Awaited<ReturnType<typeof client.metadata_templates.schema.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.metadata_templates.schema.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.metadata_templates.schema.post>[0]
      options?: Parameters<typeof client.metadata_templates.schema.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMetadataTemplatesSchemaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.metadata_templates.schema.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.metadata_templates.schema.post>[0]
        options?: Parameters<typeof client.metadata_templates.schema.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.metadata_templates.schema.post>[0]
            options?: Parameters<typeof client.metadata_templates.schema.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.metadata_templates.schema.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMetadataTemplatesSchemaClassificationsKey() {
  return ['metadata_templates', '/metadata_templates/schema#classifications', 'POST'] as const
}

export function usePostMetadataTemplatesSchemaClassifications<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.metadata_templates)['schema#classifications']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.metadata_templates)['schema#classifications']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.metadata_templates)['schema#classifications']['post']>[0]
      options?: Parameters<(typeof client.metadata_templates)['schema#classifications']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMetadataTemplatesSchemaClassificationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.metadata_templates)['schema#classifications']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.metadata_templates)['schema#classifications']['post']>[0]
        options?: Parameters<
          (typeof client.metadata_templates)['schema#classifications']['post']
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
              (typeof client.metadata_templates)['schema#classifications']['post']
            >[0]
            options?: Parameters<
              (typeof client.metadata_templates)['schema#classifications']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.metadata_templates['schema#classifications'].post(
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

export function getGetMetadataCascadePoliciesKey(
  options: Parameters<typeof client.metadata_cascade_policies.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metadata_cascade_policies', '/metadata_cascade_policies', keyArgs] as const
}

export function useGetMetadataCascadePolicies<
  TError = Exclude<Awaited<ReturnType<typeof client.metadata_cascade_policies.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.metadata_cascade_policies.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.metadata_cascade_policies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetadataCascadePoliciesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.metadata_cascade_policies.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metadata_cascade_policies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetadataCascadePolicies<
  TError = Exclude<Awaited<ReturnType<typeof client.metadata_cascade_policies.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.metadata_cascade_policies.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.metadata_cascade_policies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetadataCascadePoliciesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.metadata_cascade_policies.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metadata_cascade_policies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMetadataCascadePoliciesKey() {
  return ['metadata_cascade_policies', '/metadata_cascade_policies', 'POST'] as const
}

export function usePostMetadataCascadePolicies<
  TError = Exclude<
    Awaited<ReturnType<typeof client.metadata_cascade_policies.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.metadata_cascade_policies.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.metadata_cascade_policies.post>[0]
      options?: Parameters<typeof client.metadata_cascade_policies.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMetadataCascadePoliciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.metadata_cascade_policies.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.metadata_cascade_policies.post>[0]
        options?: Parameters<typeof client.metadata_cascade_policies.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.metadata_cascade_policies.post>[0]
            options?: Parameters<typeof client.metadata_cascade_policies.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.metadata_cascade_policies.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMetadataCascadePoliciesMetadataCascadePolicyIdKey(
  params: Parameters<typeof client.metadata_cascade_policies>[0],
) {
  return [
    'metadata_cascade_policies',
    '/metadata_cascade_policies/{metadata_cascade_policy_id}',
    params,
  ] as const
}

export function useGetMetadataCascadePoliciesMetadataCascadePolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata_cascade_policies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata_cascade_policies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata_cascade_policies>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.metadata_cascade_policies>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetadataCascadePoliciesMetadataCascadePolicyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata_cascade_policies>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metadata_cascade_policies(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetadataCascadePoliciesMetadataCascadePolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata_cascade_policies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata_cascade_policies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata_cascade_policies>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.metadata_cascade_policies>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetadataCascadePoliciesMetadataCascadePolicyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata_cascade_policies>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metadata_cascade_policies(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteMetadataCascadePoliciesMetadataCascadePolicyIdKey() {
  return [
    'metadata_cascade_policies',
    '/metadata_cascade_policies/{metadata_cascade_policy_id}',
    'DELETE',
  ] as const
}

export function useDeleteMetadataCascadePoliciesMetadataCascadePolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata_cascade_policies>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata_cascade_policies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata_cascade_policies>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.metadata_cascade_policies>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.metadata_cascade_policies>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMetadataCascadePoliciesMetadataCascadePolicyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata_cascade_policies>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.metadata_cascade_policies>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.metadata_cascade_policies>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.metadata_cascade_policies>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.metadata_cascade_policies>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .metadata_cascade_policies(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMetadataCascadePoliciesMetadataCascadePolicyIdApplyKey() {
  return [
    'metadata_cascade_policies',
    '/metadata_cascade_policies/{metadata_cascade_policy_id}/apply',
    'POST',
  ] as const
}

export function usePostMetadataCascadePoliciesMetadataCascadePolicyIdApply<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.metadata_cascade_policies>['apply']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata_cascade_policies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata_cascade_policies>['apply']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.metadata_cascade_policies>['apply']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.metadata_cascade_policies>['apply']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMetadataCascadePoliciesMetadataCascadePolicyIdApplyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata_cascade_policies>['apply']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.metadata_cascade_policies>['apply']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.metadata_cascade_policies>['apply']['post']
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
              ReturnType<typeof client.metadata_cascade_policies>['apply']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.metadata_cascade_policies>['apply']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .metadata_cascade_policies(params)
          .apply.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMetadataQueriesExecuteReadKey() {
  return ['metadata_queries', '/metadata_queries/execute_read', 'POST'] as const
}

export function usePostMetadataQueriesExecuteRead<
  TError = Exclude<
    Awaited<ReturnType<typeof client.metadata_queries.execute_read.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.metadata_queries.execute_read.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.metadata_queries.execute_read.post>[0]
      options?: Parameters<typeof client.metadata_queries.execute_read.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMetadataQueriesExecuteReadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.metadata_queries.execute_read.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.metadata_queries.execute_read.post>[0]
        options?: Parameters<typeof client.metadata_queries.execute_read.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.metadata_queries.execute_read.post>[0]
            options?: Parameters<typeof client.metadata_queries.execute_read.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.metadata_queries.execute_read.post(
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

export function getGetCommentsCommentIdKey(
  params: Parameters<typeof client.comments>[0],
  options?: Parameters<ReturnType<typeof client.comments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['comments', '/comments/{comment_id}', params, keyArgs] as const
}

export function useGetCommentsCommentId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.comments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommentsCommentIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.comments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCommentsCommentId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.comments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommentsCommentIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.comments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCommentsCommentIdKey() {
  return ['comments', '/comments/{comment_id}', 'PUT'] as const
}

export function usePutCommentsCommentId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.comments>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.comments>['put']>[0]
        options?: Parameters<ReturnType<typeof client.comments>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCommentsCommentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.comments>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.comments>['put']>[0]
        options?: Parameters<ReturnType<typeof client.comments>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.comments>['put']>[0]
            options?: Parameters<ReturnType<typeof client.comments>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.comments(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCommentsCommentIdKey() {
  return ['comments', '/comments/{comment_id}', 'DELETE'] as const
}

export function useDeleteCommentsCommentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.comments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.comments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.comments>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCommentsCommentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.comments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.comments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.comments>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.comments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.comments>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.comments(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCommentsKey() {
  return ['comments', '/comments', 'POST'] as const
}

export function usePostComments<
  TError = Exclude<Awaited<ReturnType<typeof client.comments.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.comments.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.comments.post>[0]
      options?: Parameters<typeof client.comments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCommentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.comments.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.comments.post>[0]
        options?: Parameters<typeof client.comments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.comments.post>[0]
            options?: Parameters<typeof client.comments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.comments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCollaborationsCollaborationIdKey(
  params: Parameters<typeof client.collaborations>[0],
  options?: Parameters<ReturnType<typeof client.collaborations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['collaborations', '/collaborations/{collaboration_id}', params, keyArgs] as const
}

export function useGetCollaborationsCollaborationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collaborations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collaborations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collaborations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.collaborations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCollaborationsCollaborationIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collaborations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.collaborations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCollaborationsCollaborationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collaborations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collaborations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collaborations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.collaborations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCollaborationsCollaborationIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collaborations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.collaborations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCollaborationsCollaborationIdKey() {
  return ['collaborations', '/collaborations/{collaboration_id}', 'PUT'] as const
}

export function usePutCollaborationsCollaborationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collaborations>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collaborations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collaborations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.collaborations>['put']>[0]
        options?: Parameters<ReturnType<typeof client.collaborations>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCollaborationsCollaborationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collaborations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.collaborations>['put']>[0]
        options?: Parameters<ReturnType<typeof client.collaborations>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.collaborations>['put']>[0]
            options?: Parameters<ReturnType<typeof client.collaborations>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.collaborations(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCollaborationsCollaborationIdKey() {
  return ['collaborations', '/collaborations/{collaboration_id}', 'DELETE'] as const
}

export function useDeleteCollaborationsCollaborationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collaborations>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collaborations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collaborations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.collaborations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.collaborations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCollaborationsCollaborationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collaborations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.collaborations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.collaborations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.collaborations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.collaborations>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.collaborations(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCollaborationsKey(options: Parameters<typeof client.collaborations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['collaborations', '/collaborations', keyArgs] as const
}

export function useGetCollaborations<
  TError = Exclude<Awaited<ReturnType<typeof client.collaborations.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.collaborations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.collaborations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCollaborationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.collaborations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.collaborations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCollaborations<
  TError = Exclude<Awaited<ReturnType<typeof client.collaborations.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.collaborations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.collaborations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCollaborationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.collaborations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.collaborations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCollaborationsKey() {
  return ['collaborations', '/collaborations', 'POST'] as const
}

export function usePostCollaborations<
  TError = Exclude<Awaited<ReturnType<typeof client.collaborations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.collaborations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.collaborations.post>[0]
      options?: Parameters<typeof client.collaborations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCollaborationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.collaborations.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.collaborations.post>[0]
        options?: Parameters<typeof client.collaborations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.collaborations.post>[0]
            options?: Parameters<typeof client.collaborations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.collaborations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSearchKey(options?: Parameters<typeof client.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search', keyArgs] as const
}

export function useGetSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTasksKey() {
  return ['tasks', '/tasks', 'POST'] as const
}

export function usePostTasks<
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.tasks.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.tasks.post>[0]
      options?: Parameters<typeof client.tasks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTasksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.tasks.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tasks.post>[0]
        options?: Parameters<typeof client.tasks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tasks.post>[0]
            options?: Parameters<typeof client.tasks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.tasks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTasksTaskIdKey(params: Parameters<typeof client.tasks>[0]) {
  return ['tasks', '/tasks/{task_id}', params] as const
}

export function useGetTasksTaskId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTasksTaskIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTasksTaskId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTasksTaskIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTasksTaskIdKey() {
  return ['tasks', '/tasks/{task_id}', 'PUT'] as const
}

export function usePutTasksTaskId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tasks>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTasksTaskIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tasks>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tasks>['put']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tasks(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTasksTaskIdKey() {
  return ['tasks', '/tasks/{task_id}', 'DELETE'] as const
}

export function useDeleteTasksTaskId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tasks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTasksTaskIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tasks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.tasks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tasks(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTasksTaskIdAssignmentsKey(params: Parameters<typeof client.tasks>[0]) {
  return ['tasks', '/tasks/{task_id}/assignments', params] as const
}

export function useGetTasksTaskIdAssignments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['assignments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['assignments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['assignments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksTaskIdAssignmentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['assignments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).assignments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTasksTaskIdAssignments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['assignments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['assignments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['assignments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksTaskIdAssignmentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['assignments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).assignments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTaskAssignmentsKey() {
  return ['task_assignments', '/task_assignments', 'POST'] as const
}

export function usePostTaskAssignments<
  TError = Exclude<Awaited<ReturnType<typeof client.task_assignments.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.task_assignments.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.task_assignments.post>[0]
      options?: Parameters<typeof client.task_assignments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTaskAssignmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.task_assignments.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.task_assignments.post>[0]
        options?: Parameters<typeof client.task_assignments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.task_assignments.post>[0]
            options?: Parameters<typeof client.task_assignments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.task_assignments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTaskAssignmentsTaskAssignmentIdKey(
  params: Parameters<typeof client.task_assignments>[0],
) {
  return ['task_assignments', '/task_assignments/{task_assignment_id}', params] as const
}

export function useGetTaskAssignmentsTaskAssignmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_assignments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.task_assignments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.task_assignments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.task_assignments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTaskAssignmentsTaskAssignmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.task_assignments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.task_assignments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTaskAssignmentsTaskAssignmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_assignments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.task_assignments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.task_assignments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.task_assignments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTaskAssignmentsTaskAssignmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.task_assignments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.task_assignments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTaskAssignmentsTaskAssignmentIdKey() {
  return ['task_assignments', '/task_assignments/{task_assignment_id}', 'PUT'] as const
}

export function usePutTaskAssignmentsTaskAssignmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_assignments>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.task_assignments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.task_assignments>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.task_assignments>['put']>[0]
        options?: Parameters<ReturnType<typeof client.task_assignments>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTaskAssignmentsTaskAssignmentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.task_assignments>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.task_assignments>['put']>[0]
        options?: Parameters<ReturnType<typeof client.task_assignments>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.task_assignments>['put']>[0]
            options?: Parameters<ReturnType<typeof client.task_assignments>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.task_assignments(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTaskAssignmentsTaskAssignmentIdKey() {
  return ['task_assignments', '/task_assignments/{task_assignment_id}', 'DELETE'] as const
}

export function useDeleteTaskAssignmentsTaskAssignmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_assignments>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.task_assignments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.task_assignments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.task_assignments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.task_assignments>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTaskAssignmentsTaskAssignmentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.task_assignments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.task_assignments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.task_assignments>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.task_assignments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.task_assignments>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.task_assignments(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSharedItemsKey(options: Parameters<typeof client.shared_items.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shared_items', '/shared_items', keyArgs] as const
}

export function useGetSharedItems<
  TError = Exclude<Awaited<ReturnType<typeof client.shared_items.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.shared_items.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.shared_items.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedItemsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.shared_items.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shared_items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSharedItems<
  TError = Exclude<Awaited<ReturnType<typeof client.shared_items.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.shared_items.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.shared_items.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedItemsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.shared_items.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shared_items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSharedItemsFoldersKey(
  options: Parameters<(typeof client)['shared_items#folders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shared_items#folders', '/shared_items#folders', keyArgs] as const
}

export function useGetSharedItemsFolders<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['shared_items#folders']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['shared_items#folders']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['shared_items#folders']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedItemsFoldersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['shared_items#folders']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['shared_items#folders'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSharedItemsFolders<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['shared_items#folders']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['shared_items#folders']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['shared_items#folders']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedItemsFoldersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['shared_items#folders']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['shared_items#folders'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWebLinksKey() {
  return ['web_links', '/web_links', 'POST'] as const
}

export function usePostWebLinks<
  TError = Exclude<Awaited<ReturnType<typeof client.web_links.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.web_links.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.web_links.post>[0]
      options?: Parameters<typeof client.web_links.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebLinksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.web_links.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.web_links.post>[0]
        options?: Parameters<typeof client.web_links.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.web_links.post>[0]
            options?: Parameters<typeof client.web_links.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.web_links.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWebLinksWebLinkIdKey(params: Parameters<typeof client.web_links>[0]) {
  return ['web_links', '/web_links/{web_link_id}', params] as const
}

export function useGetWebLinksWebLinkId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.web_links>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.web_links>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.web_links>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.web_links>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebLinksWebLinkIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.web_links>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.web_links(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebLinksWebLinkId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.web_links>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.web_links>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.web_links>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.web_links>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebLinksWebLinkIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.web_links>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.web_links(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWebLinksWebLinkIdKey() {
  return ['web_links', '/web_links/{web_link_id}', 'PUT'] as const
}

export function usePutWebLinksWebLinkId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.web_links>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.web_links>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.web_links>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.web_links>['put']>[0]
        options?: Parameters<ReturnType<typeof client.web_links>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWebLinksWebLinkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.web_links>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.web_links>['put']>[0]
        options?: Parameters<ReturnType<typeof client.web_links>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.web_links>['put']>[0]
            options?: Parameters<ReturnType<typeof client.web_links>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.web_links(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWebLinksWebLinkIdKey() {
  return ['web_links', '/web_links/{web_link_id}', 'POST'] as const
}

export function usePostWebLinksWebLinkId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.web_links>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.web_links>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.web_links>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.web_links>['post']>[0]
        options?: Parameters<ReturnType<typeof client.web_links>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebLinksWebLinkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.web_links>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.web_links>['post']>[0]
        options?: Parameters<ReturnType<typeof client.web_links>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.web_links>['post']>[0]
            options?: Parameters<ReturnType<typeof client.web_links>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.web_links(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWebLinksWebLinkIdKey() {
  return ['web_links', '/web_links/{web_link_id}', 'DELETE'] as const
}

export function useDeleteWebLinksWebLinkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.web_links>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.web_links>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.web_links>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.web_links>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.web_links>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWebLinksWebLinkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.web_links>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.web_links>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.web_links>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.web_links>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.web_links>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.web_links(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWebLinksWebLinkIdTrashKey(
  params: Parameters<typeof client.web_links>[0],
  options?: Parameters<ReturnType<typeof client.web_links>['trash']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['web_links', '/web_links/{web_link_id}/trash', params, keyArgs] as const
}

export function useGetWebLinksWebLinkIdTrash<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.web_links>['trash']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.web_links>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.web_links>['trash']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.web_links>['trash']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebLinksWebLinkIdTrashKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.web_links>['trash']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.web_links(params).trash.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebLinksWebLinkIdTrash<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.web_links>['trash']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.web_links>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.web_links>['trash']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.web_links>['trash']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebLinksWebLinkIdTrashKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.web_links>['trash']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.web_links(params).trash.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteWebLinksWebLinkIdTrashKey() {
  return ['web_links', '/web_links/{web_link_id}/trash', 'DELETE'] as const
}

export function useDeleteWebLinksWebLinkIdTrash<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.web_links>['trash']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.web_links>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.web_links>['trash']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.web_links>['trash']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.web_links>['trash']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWebLinksWebLinkIdTrashKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.web_links>['trash']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.web_links>['trash']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.web_links>['trash']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.web_links>['trash']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.web_links>['trash']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.web_links(params).trash.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSharedItemsWebLinksKey(
  options: Parameters<(typeof client)['shared_items#web_links']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shared_items#web_links', '/shared_items#web_links', keyArgs] as const
}

export function useGetSharedItemsWebLinks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['shared_items#web_links']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['shared_items#web_links']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['shared_items#web_links']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedItemsWebLinksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['shared_items#web_links']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['shared_items#web_links'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSharedItemsWebLinks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['shared_items#web_links']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['shared_items#web_links']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['shared_items#web_links']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedItemsWebLinksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['shared_items#web_links']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['shared_items#web_links'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSharedItemsAppItemsKey() {
  return ['shared_items#app_items', '/shared_items#app_items'] as const
}

export function useGetSharedItemsAppItems<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['shared_items#app_items']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['shared_items#app_items']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['shared_items#app_items']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedItemsAppItemsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['shared_items#app_items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['shared_items#app_items'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSharedItemsAppItems<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['shared_items#app_items']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['shared_items#app_items']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['shared_items#app_items']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedItemsAppItemsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['shared_items#app_items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['shared_items#app_items'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersKey(options?: Parameters<typeof client.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users', keyArgs] as const
}

export function useGetUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersKey() {
  return ['users', '/users', 'POST'] as const
}

export function usePostUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.post>[0]
      options?: Parameters<typeof client.users.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.post>[0]
        options?: Parameters<typeof client.users.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.post>[0]
            options?: Parameters<typeof client.users.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersMeKey(options?: Parameters<typeof client.users.me.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/me', keyArgs] as const
}

export function useGetUsersMe<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersMeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersMe<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersMeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersTerminateSessionsKey() {
  return ['users', '/users/terminate_sessions', 'POST'] as const
}

export function usePostUsersTerminateSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.terminate_sessions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.users.terminate_sessions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.terminate_sessions.post>[0]
      options?: Parameters<typeof client.users.terminate_sessions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersTerminateSessionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.users.terminate_sessions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.terminate_sessions.post>[0]
        options?: Parameters<typeof client.users.terminate_sessions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.terminate_sessions.post>[0]
            options?: Parameters<typeof client.users.terminate_sessions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.terminate_sessions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersUserIdKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_id}', params, keyArgs] as const
}

export function useGetUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUsersUserIdKey() {
  return ['users', '/users/{user_id}', 'PUT'] as const
}

export function usePutUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['put']>[0]
        options?: Parameters<ReturnType<typeof client.users>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUsersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['put']>[0]
        options?: Parameters<ReturnType<typeof client.users>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['put']>[0]
            options?: Parameters<ReturnType<typeof client.users>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUsersUserIdKey() {
  return ['users', '/users/{user_id}', 'DELETE'] as const
}

export function useDeleteUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersUserIdAvatarKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{user_id}/avatar', params] as const
}

export function useGetUsersUserIdAvatar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['avatar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['avatar']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['avatar']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdAvatarKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['avatar']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).avatar.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdAvatar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['avatar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['avatar']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['avatar']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdAvatarKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['avatar']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).avatar.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersUserIdAvatarKey() {
  return ['users', '/users/{user_id}/avatar', 'POST'] as const
}

export function usePostUsersUserIdAvatar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['avatar']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['avatar']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['avatar']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['avatar']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserIdAvatarKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['avatar']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['avatar']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['avatar']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['avatar']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['avatar']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).avatar.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUsersUserIdAvatarKey() {
  return ['users', '/users/{user_id}/avatar', 'DELETE'] as const
}

export function useDeleteUsersUserIdAvatar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['avatar']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['avatar']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['avatar']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users>['avatar']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersUserIdAvatarKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['avatar']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['avatar']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users>['avatar']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.users>['avatar']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.users>['avatar']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).avatar.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutUsersUserIdFolders0Key() {
  return ['users', '/users/{user_id}/folders/0', 'PUT'] as const
}

export function usePutUsersUserIdFolders0<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['folders']['0']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['folders']['0']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['folders']['0']['put']>[0]
        options?: Parameters<ReturnType<typeof client.users>['folders']['0']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUsersUserIdFolders0Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['folders']['0']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['folders']['0']['put']>[0]
        options?: Parameters<ReturnType<typeof client.users>['folders']['0']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['folders']['0']['put']>[0]
            options?: Parameters<ReturnType<typeof client.users>['folders']['0']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).folders['0'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersUserIdEmailAliasesKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{user_id}/email_aliases', params] as const
}

export function useGetUsersUserIdEmailAliases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['email_aliases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['email_aliases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['email_aliases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdEmailAliasesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['email_aliases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).email_aliases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdEmailAliases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['email_aliases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['email_aliases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['email_aliases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdEmailAliasesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['email_aliases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).email_aliases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersUserIdEmailAliasesKey() {
  return ['users', '/users/{user_id}/email_aliases', 'POST'] as const
}

export function usePostUsersUserIdEmailAliases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['email_aliases']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['email_aliases']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['email_aliases']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['email_aliases']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserIdEmailAliasesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['email_aliases']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['email_aliases']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['email_aliases']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['email_aliases']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['email_aliases']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).email_aliases.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUsersUserIdEmailAliasesEmailAliasIdKey() {
  return ['users', '/users/{user_id}/email_aliases/{email_alias_id}', 'DELETE'] as const
}

export function useDeleteUsersUserIdEmailAliasesEmailAliasId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['email_aliases']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['email_aliases']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['email_aliases']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.users>['email_aliases']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.users>['email_aliases']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersUserIdEmailAliasesEmailAliasIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['email_aliases']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.users>['email_aliases']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.users>['email_aliases']>['delete']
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
            body?: Parameters<
              ReturnType<ReturnType<typeof client.users>['email_aliases']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>['email_aliases']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .users(params)
          .email_aliases(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersUserIdMembershipsKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_id}/memberships', params, keyArgs] as const
}

export function useGetUsersUserIdMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdMembershipsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdMembershipsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostInvitesKey() {
  return ['invites', '/invites', 'POST'] as const
}

export function usePostInvites<
  TError = Exclude<Awaited<ReturnType<typeof client.invites.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.invites.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.invites.post>[0]
      options?: Parameters<typeof client.invites.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInvitesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.invites.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.invites.post>[0]
        options?: Parameters<typeof client.invites.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.invites.post>[0]
            options?: Parameters<typeof client.invites.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.invites.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInvitesInviteIdKey(
  params: Parameters<typeof client.invites>[0],
  options?: Parameters<ReturnType<typeof client.invites>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['invites', '/invites/{invite_id}', params, keyArgs] as const
}

export function useGetInvitesInviteId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.invites>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.invites>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invites>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.invites>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInvitesInviteIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invites>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.invites(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInvitesInviteId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.invites>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.invites>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invites>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.invites>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInvitesInviteIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invites>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.invites(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGroupsKey(options?: Parameters<typeof client.groups.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups', keyArgs] as const
}

export function useGetGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGroupsKey() {
  return ['groups', '/groups', 'POST'] as const
}

export function usePostGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.groups.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.groups.post>[0]
      options?: Parameters<typeof client.groups.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.groups.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.groups.post>[0]
        options?: Parameters<typeof client.groups.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.groups.post>[0]
            options?: Parameters<typeof client.groups.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.groups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGroupsTerminateSessionsKey() {
  return ['groups', '/groups/terminate_sessions', 'POST'] as const
}

export function usePostGroupsTerminateSessions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.groups.terminate_sessions.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.groups.terminate_sessions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.groups.terminate_sessions.post>[0]
      options?: Parameters<typeof client.groups.terminate_sessions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGroupsTerminateSessionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.groups.terminate_sessions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.groups.terminate_sessions.post>[0]
        options?: Parameters<typeof client.groups.terminate_sessions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.groups.terminate_sessions.post>[0]
            options?: Parameters<typeof client.groups.terminate_sessions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.groups.terminate_sessions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGroupsGroupIdKey(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{group_id}', params, keyArgs] as const
}

export function useGetGroupsGroupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupsGroupIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupsGroupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupsGroupIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutGroupsGroupIdKey() {
  return ['groups', '/groups/{group_id}', 'PUT'] as const
}

export function usePutGroupsGroupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.groups>['put']>[0]
        options?: Parameters<ReturnType<typeof client.groups>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutGroupsGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.groups>['put']>[0]
        options?: Parameters<ReturnType<typeof client.groups>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.groups>['put']>[0]
            options?: Parameters<ReturnType<typeof client.groups>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.groups(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteGroupsGroupIdKey() {
  return ['groups', '/groups/{group_id}', 'DELETE'] as const
}

export function useDeleteGroupsGroupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.groups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.groups>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGroupsGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.groups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.groups>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.groups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.groups>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.groups(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGroupsGroupIdMembershipsKey(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{group_id}/memberships', params, keyArgs] as const
}

export function useGetGroupsGroupIdMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.groups>['memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupsGroupIdMembershipsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.groups(params).memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupsGroupIdMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.groups>['memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupsGroupIdMembershipsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.groups(params).memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGroupsGroupIdCollaborationsKey(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['collaborations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{group_id}/collaborations', params, keyArgs] as const
}

export function useGetGroupsGroupIdCollaborations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['collaborations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['collaborations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.groups>['collaborations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupsGroupIdCollaborationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['collaborations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.groups(params).collaborations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupsGroupIdCollaborations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['collaborations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['collaborations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.groups>['collaborations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupsGroupIdCollaborationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['collaborations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.groups(params).collaborations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGroupMembershipsKey() {
  return ['group_memberships', '/group_memberships', 'POST'] as const
}

export function usePostGroupMemberships<
  TError = Exclude<Awaited<ReturnType<typeof client.group_memberships.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.group_memberships.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.group_memberships.post>[0]
      options?: Parameters<typeof client.group_memberships.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGroupMembershipsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.group_memberships.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.group_memberships.post>[0]
        options?: Parameters<typeof client.group_memberships.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.group_memberships.post>[0]
            options?: Parameters<typeof client.group_memberships.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.group_memberships.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGroupMembershipsGroupMembershipIdKey(
  params: Parameters<typeof client.group_memberships>[0],
  options?: Parameters<ReturnType<typeof client.group_memberships>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['group_memberships', '/group_memberships/{group_membership_id}', params, keyArgs] as const
}

export function useGetGroupMembershipsGroupMembershipId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group_memberships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.group_memberships>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.group_memberships>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.group_memberships>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupMembershipsGroupMembershipIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.group_memberships>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.group_memberships(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupMembershipsGroupMembershipId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group_memberships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.group_memberships>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.group_memberships>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.group_memberships>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupMembershipsGroupMembershipIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.group_memberships>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.group_memberships(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutGroupMembershipsGroupMembershipIdKey() {
  return ['group_memberships', '/group_memberships/{group_membership_id}', 'PUT'] as const
}

export function usePutGroupMembershipsGroupMembershipId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group_memberships>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.group_memberships>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.group_memberships>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.group_memberships>['put']>[0]
        options?: Parameters<ReturnType<typeof client.group_memberships>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutGroupMembershipsGroupMembershipIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.group_memberships>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.group_memberships>['put']>[0]
        options?: Parameters<ReturnType<typeof client.group_memberships>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.group_memberships>['put']>[0]
            options?: Parameters<ReturnType<typeof client.group_memberships>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.group_memberships(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteGroupMembershipsGroupMembershipIdKey() {
  return ['group_memberships', '/group_memberships/{group_membership_id}', 'DELETE'] as const
}

export function useDeleteGroupMembershipsGroupMembershipId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group_memberships>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.group_memberships>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.group_memberships>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.group_memberships>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.group_memberships>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGroupMembershipsGroupMembershipIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.group_memberships>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.group_memberships>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.group_memberships>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.group_memberships>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.group_memberships>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.group_memberships(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWebhooksKey(options?: Parameters<typeof client.webhooks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks', '/webhooks', keyArgs] as const
}

export function useGetWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.webhooks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.webhooks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWebhooksKey() {
  return ['webhooks', '/webhooks', 'POST'] as const
}

export function usePostWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.webhooks.post>[0]
      options?: Parameters<typeof client.webhooks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebhooksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.webhooks.post>[0]
        options?: Parameters<typeof client.webhooks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.webhooks.post>[0]
            options?: Parameters<typeof client.webhooks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWebhooksWebhookIdKey(params: Parameters<typeof client.webhooks>[0]) {
  return ['webhooks', '/webhooks/{webhook_id}', params] as const
}

export function useGetWebhooksWebhookId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksWebhookIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhooksWebhookId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksWebhookIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWebhooksWebhookIdKey() {
  return ['webhooks', '/webhooks/{webhook_id}', 'PUT'] as const
}

export function usePutWebhooksWebhookId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.webhooks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWebhooksWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.webhooks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.webhooks>['put']>[0]
            options?: Parameters<ReturnType<typeof client.webhooks>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWebhooksWebhookIdKey() {
  return ['webhooks', '/webhooks/{webhook_id}', 'DELETE'] as const
}

export function useDeleteWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWebhooksWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSkillInvocationsSkillIdKey() {
  return ['skill_invocations', '/skill_invocations/{skill_id}', 'PUT'] as const
}

export function usePutSkillInvocationsSkillId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.skill_invocations>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.skill_invocations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.skill_invocations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.skill_invocations>['put']>[0]
        options?: Parameters<ReturnType<typeof client.skill_invocations>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSkillInvocationsSkillIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.skill_invocations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.skill_invocations>['put']>[0]
        options?: Parameters<ReturnType<typeof client.skill_invocations>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.skill_invocations>['put']>[0]
            options?: Parameters<ReturnType<typeof client.skill_invocations>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.skill_invocations(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEventsKey(options?: Parameters<typeof client.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events', keyArgs] as const
}

export function useGetEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getOptionsEventsKey() {
  return ['events', '/events', 'OPTIONS'] as const
}

export function useOptionsEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.events.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.events.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.events.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.events.options>>, { error: null }>['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.events.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.events.options>[0] } },
      ) => {
        const { data, error } = await client.events.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCollectionsKey(options?: Parameters<typeof client.collections.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['collections', '/collections', keyArgs] as const
}

export function useGetCollections<
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.collections.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCollectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.collections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCollections<
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.collections.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCollectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.collections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCollectionsCollectionIdItemsKey(
  params: Parameters<typeof client.collections>[0],
  options?: Parameters<ReturnType<typeof client.collections>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['collections', '/collections/{collection_id}/items', params, keyArgs] as const
}

export function useGetCollectionsCollectionIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collections>['items']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.collections>['items']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCollectionsCollectionIdItemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collections>['items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.collections(params).items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCollectionsCollectionIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collections>['items']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.collections>['items']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCollectionsCollectionIdItemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collections>['items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.collections(params).items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCollectionsCollectionIdKey(params: Parameters<typeof client.collections>[0]) {
  return ['collections', '/collections/{collection_id}', params] as const
}

export function useGetCollectionsCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.collections>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCollectionsCollectionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.collections(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCollectionsCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.collections>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCollectionsCollectionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.collections(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRecentItemsKey(options?: Parameters<typeof client.recent_items.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recent_items', '/recent_items', keyArgs] as const
}

export function useGetRecentItems<
  TError = Exclude<Awaited<ReturnType<typeof client.recent_items.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.recent_items.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.recent_items.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecentItemsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.recent_items.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recent_items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRecentItems<
  TError = Exclude<Awaited<ReturnType<typeof client.recent_items.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.recent_items.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.recent_items.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecentItemsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.recent_items.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recent_items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRetentionPoliciesKey(
  options?: Parameters<typeof client.retention_policies.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['retention_policies', '/retention_policies', keyArgs] as const
}

export function useGetRetentionPolicies<
  TError = Exclude<Awaited<ReturnType<typeof client.retention_policies.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.retention_policies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.retention_policies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRetentionPoliciesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.retention_policies.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.retention_policies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRetentionPolicies<
  TError = Exclude<Awaited<ReturnType<typeof client.retention_policies.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.retention_policies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.retention_policies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRetentionPoliciesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.retention_policies.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.retention_policies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRetentionPoliciesKey() {
  return ['retention_policies', '/retention_policies', 'POST'] as const
}

export function usePostRetentionPolicies<
  TError = Exclude<Awaited<ReturnType<typeof client.retention_policies.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.retention_policies.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.retention_policies.post>[0]
      options?: Parameters<typeof client.retention_policies.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRetentionPoliciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.retention_policies.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.retention_policies.post>[0]
        options?: Parameters<typeof client.retention_policies.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.retention_policies.post>[0]
            options?: Parameters<typeof client.retention_policies.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.retention_policies.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRetentionPoliciesRetentionPolicyIdKey(
  params: Parameters<typeof client.retention_policies>[0],
  options?: Parameters<ReturnType<typeof client.retention_policies>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'retention_policies',
    '/retention_policies/{retention_policy_id}',
    params,
    keyArgs,
  ] as const
}

export function useGetRetentionPoliciesRetentionPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.retention_policies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.retention_policies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.retention_policies>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.retention_policies>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRetentionPoliciesRetentionPolicyIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.retention_policies>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.retention_policies(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRetentionPoliciesRetentionPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.retention_policies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.retention_policies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.retention_policies>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.retention_policies>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRetentionPoliciesRetentionPolicyIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.retention_policies>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.retention_policies(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutRetentionPoliciesRetentionPolicyIdKey() {
  return ['retention_policies', '/retention_policies/{retention_policy_id}', 'PUT'] as const
}

export function usePutRetentionPoliciesRetentionPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.retention_policies>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.retention_policies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.retention_policies>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.retention_policies>['put']>[0]
        options?: Parameters<ReturnType<typeof client.retention_policies>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRetentionPoliciesRetentionPolicyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.retention_policies>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.retention_policies>['put']>[0]
        options?: Parameters<ReturnType<typeof client.retention_policies>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.retention_policies>['put']>[0]
            options?: Parameters<ReturnType<typeof client.retention_policies>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.retention_policies(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRetentionPoliciesRetentionPolicyIdKey() {
  return ['retention_policies', '/retention_policies/{retention_policy_id}', 'DELETE'] as const
}

export function useDeleteRetentionPoliciesRetentionPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.retention_policies>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.retention_policies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.retention_policies>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.retention_policies>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.retention_policies>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRetentionPoliciesRetentionPolicyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.retention_policies>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.retention_policies>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.retention_policies>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.retention_policies>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.retention_policies>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .retention_policies(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRetentionPoliciesRetentionPolicyIdAssignmentsKey(
  params: Parameters<typeof client.retention_policies>[0],
  options?: Parameters<ReturnType<typeof client.retention_policies>['assignments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'retention_policies',
    '/retention_policies/{retention_policy_id}/assignments',
    params,
    keyArgs,
  ] as const
}

export function useGetRetentionPoliciesRetentionPolicyIdAssignments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.retention_policies>['assignments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.retention_policies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.retention_policies>['assignments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.retention_policies>['assignments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRetentionPoliciesRetentionPolicyIdAssignmentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.retention_policies>['assignments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .retention_policies(params)
          .assignments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRetentionPoliciesRetentionPolicyIdAssignments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.retention_policies>['assignments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.retention_policies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.retention_policies>['assignments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.retention_policies>['assignments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRetentionPoliciesRetentionPolicyIdAssignmentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.retention_policies>['assignments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .retention_policies(params)
          .assignments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRetentionPolicyAssignmentsKey() {
  return ['retention_policy_assignments', '/retention_policy_assignments', 'POST'] as const
}

export function usePostRetentionPolicyAssignments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.retention_policy_assignments.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.retention_policy_assignments.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.retention_policy_assignments.post>[0]
      options?: Parameters<typeof client.retention_policy_assignments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRetentionPolicyAssignmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.retention_policy_assignments.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.retention_policy_assignments.post>[0]
        options?: Parameters<typeof client.retention_policy_assignments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.retention_policy_assignments.post>[0]
            options?: Parameters<typeof client.retention_policy_assignments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.retention_policy_assignments.post(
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

export function getGetRetentionPolicyAssignmentsRetentionPolicyAssignmentIdKey(
  params: Parameters<typeof client.retention_policy_assignments>[0],
  options?: Parameters<ReturnType<typeof client.retention_policy_assignments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'retention_policy_assignments',
    '/retention_policy_assignments/{retention_policy_assignment_id}',
    params,
    keyArgs,
  ] as const
}

export function useGetRetentionPolicyAssignmentsRetentionPolicyAssignmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.retention_policy_assignments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.retention_policy_assignments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.retention_policy_assignments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.retention_policy_assignments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRetentionPolicyAssignmentsRetentionPolicyAssignmentIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.retention_policy_assignments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.retention_policy_assignments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRetentionPolicyAssignmentsRetentionPolicyAssignmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.retention_policy_assignments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.retention_policy_assignments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.retention_policy_assignments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.retention_policy_assignments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRetentionPolicyAssignmentsRetentionPolicyAssignmentIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.retention_policy_assignments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.retention_policy_assignments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteRetentionPolicyAssignmentsRetentionPolicyAssignmentIdKey() {
  return [
    'retention_policy_assignments',
    '/retention_policy_assignments/{retention_policy_assignment_id}',
    'DELETE',
  ] as const
}

export function useDeleteRetentionPolicyAssignmentsRetentionPolicyAssignmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.retention_policy_assignments>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.retention_policy_assignments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.retention_policy_assignments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.retention_policy_assignments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.retention_policy_assignments>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRetentionPolicyAssignmentsRetentionPolicyAssignmentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.retention_policy_assignments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.retention_policy_assignments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.retention_policy_assignments>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.retention_policy_assignments>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.retention_policy_assignments>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .retention_policy_assignments(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFilesUnderRetentionKey(
  params: Parameters<typeof client.retention_policy_assignments>[0],
  options?: Parameters<
    ReturnType<typeof client.retention_policy_assignments>['files_under_retention']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'retention_policy_assignments',
    '/retention_policy_assignments/{retention_policy_assignment_id}/files_under_retention',
    params,
    keyArgs,
  ] as const
}

export function useGetRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFilesUnderRetention<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.retention_policy_assignments>['files_under_retention']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.retention_policy_assignments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.retention_policy_assignments>['files_under_retention']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.retention_policy_assignments>['files_under_retention']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFilesUnderRetentionKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.retention_policy_assignments>['files_under_retention']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .retention_policy_assignments(params)
          .files_under_retention.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFilesUnderRetention<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.retention_policy_assignments>['files_under_retention']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.retention_policy_assignments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.retention_policy_assignments>['files_under_retention']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.retention_policy_assignments>['files_under_retention']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFilesUnderRetentionKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.retention_policy_assignments>['files_under_retention']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .retention_policy_assignments(params)
          .files_under_retention.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFileVersionsUnderRetentionKey(
  params: Parameters<typeof client.retention_policy_assignments>[0],
  options?: Parameters<
    ReturnType<typeof client.retention_policy_assignments>['file_versions_under_retention']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'retention_policy_assignments',
    '/retention_policy_assignments/{retention_policy_assignment_id}/file_versions_under_retention',
    params,
    keyArgs,
  ] as const
}

export function useGetRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFileVersionsUnderRetention<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.retention_policy_assignments
        >['file_versions_under_retention']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.retention_policy_assignments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.retention_policy_assignments
            >['file_versions_under_retention']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.retention_policy_assignments>['file_versions_under_retention']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFileVersionsUnderRetentionKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.retention_policy_assignments
            >['file_versions_under_retention']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .retention_policy_assignments(params)
          .file_versions_under_retention.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFileVersionsUnderRetention<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.retention_policy_assignments
        >['file_versions_under_retention']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.retention_policy_assignments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.retention_policy_assignments
            >['file_versions_under_retention']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.retention_policy_assignments>['file_versions_under_retention']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFileVersionsUnderRetentionKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.retention_policy_assignments
            >['file_versions_under_retention']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .retention_policy_assignments(params)
          .file_versions_under_retention.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLegalHoldPoliciesKey(
  options?: Parameters<typeof client.legal_hold_policies.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['legal_hold_policies', '/legal_hold_policies', keyArgs] as const
}

export function useGetLegalHoldPolicies<
  TError = Exclude<Awaited<ReturnType<typeof client.legal_hold_policies.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.legal_hold_policies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.legal_hold_policies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLegalHoldPoliciesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.legal_hold_policies.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.legal_hold_policies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLegalHoldPolicies<
  TError = Exclude<Awaited<ReturnType<typeof client.legal_hold_policies.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.legal_hold_policies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.legal_hold_policies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLegalHoldPoliciesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.legal_hold_policies.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.legal_hold_policies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLegalHoldPoliciesKey() {
  return ['legal_hold_policies', '/legal_hold_policies', 'POST'] as const
}

export function usePostLegalHoldPolicies<
  TError = Exclude<Awaited<ReturnType<typeof client.legal_hold_policies.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.legal_hold_policies.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.legal_hold_policies.post>[0]
      options?: Parameters<typeof client.legal_hold_policies.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLegalHoldPoliciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.legal_hold_policies.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.legal_hold_policies.post>[0]
        options?: Parameters<typeof client.legal_hold_policies.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.legal_hold_policies.post>[0]
            options?: Parameters<typeof client.legal_hold_policies.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.legal_hold_policies.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLegalHoldPoliciesLegalHoldPolicyIdKey(
  params: Parameters<typeof client.legal_hold_policies>[0],
) {
  return ['legal_hold_policies', '/legal_hold_policies/{legal_hold_policy_id}', params] as const
}

export function useGetLegalHoldPoliciesLegalHoldPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legal_hold_policies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.legal_hold_policies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legal_hold_policies>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.legal_hold_policies>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLegalHoldPoliciesLegalHoldPolicyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legal_hold_policies>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.legal_hold_policies(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLegalHoldPoliciesLegalHoldPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legal_hold_policies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.legal_hold_policies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legal_hold_policies>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.legal_hold_policies>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLegalHoldPoliciesLegalHoldPolicyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legal_hold_policies>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.legal_hold_policies(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutLegalHoldPoliciesLegalHoldPolicyIdKey() {
  return ['legal_hold_policies', '/legal_hold_policies/{legal_hold_policy_id}', 'PUT'] as const
}

export function usePutLegalHoldPoliciesLegalHoldPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legal_hold_policies>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.legal_hold_policies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legal_hold_policies>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.legal_hold_policies>['put']>[0]
        options?: Parameters<ReturnType<typeof client.legal_hold_policies>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutLegalHoldPoliciesLegalHoldPolicyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legal_hold_policies>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.legal_hold_policies>['put']>[0]
        options?: Parameters<ReturnType<typeof client.legal_hold_policies>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.legal_hold_policies>['put']>[0]
            options?: Parameters<ReturnType<typeof client.legal_hold_policies>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.legal_hold_policies(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteLegalHoldPoliciesLegalHoldPolicyIdKey() {
  return ['legal_hold_policies', '/legal_hold_policies/{legal_hold_policy_id}', 'DELETE'] as const
}

export function useDeleteLegalHoldPoliciesLegalHoldPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legal_hold_policies>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.legal_hold_policies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legal_hold_policies>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.legal_hold_policies>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.legal_hold_policies>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteLegalHoldPoliciesLegalHoldPolicyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legal_hold_policies>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.legal_hold_policies>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.legal_hold_policies>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.legal_hold_policies>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.legal_hold_policies>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .legal_hold_policies(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLegalHoldPolicyAssignmentsKey(
  options: Parameters<typeof client.legal_hold_policy_assignments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['legal_hold_policy_assignments', '/legal_hold_policy_assignments', keyArgs] as const
}

export function useGetLegalHoldPolicyAssignments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.legal_hold_policy_assignments.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.legal_hold_policy_assignments.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.legal_hold_policy_assignments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLegalHoldPolicyAssignmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.legal_hold_policy_assignments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.legal_hold_policy_assignments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLegalHoldPolicyAssignments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.legal_hold_policy_assignments.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.legal_hold_policy_assignments.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.legal_hold_policy_assignments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLegalHoldPolicyAssignmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.legal_hold_policy_assignments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.legal_hold_policy_assignments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLegalHoldPolicyAssignmentsKey() {
  return ['legal_hold_policy_assignments', '/legal_hold_policy_assignments', 'POST'] as const
}

export function usePostLegalHoldPolicyAssignments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.legal_hold_policy_assignments.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.legal_hold_policy_assignments.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.legal_hold_policy_assignments.post>[0]
      options?: Parameters<typeof client.legal_hold_policy_assignments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLegalHoldPolicyAssignmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.legal_hold_policy_assignments.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.legal_hold_policy_assignments.post>[0]
        options?: Parameters<typeof client.legal_hold_policy_assignments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.legal_hold_policy_assignments.post>[0]
            options?: Parameters<typeof client.legal_hold_policy_assignments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.legal_hold_policy_assignments.post(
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

export function getGetLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdKey(
  params: Parameters<typeof client.legal_hold_policy_assignments>[0],
) {
  return [
    'legal_hold_policy_assignments',
    '/legal_hold_policy_assignments/{legal_hold_policy_assignment_id}',
    params,
  ] as const
}

export function useGetLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legal_hold_policy_assignments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.legal_hold_policy_assignments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legal_hold_policy_assignments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.legal_hold_policy_assignments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legal_hold_policy_assignments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .legal_hold_policy_assignments(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legal_hold_policy_assignments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.legal_hold_policy_assignments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legal_hold_policy_assignments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.legal_hold_policy_assignments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legal_hold_policy_assignments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .legal_hold_policy_assignments(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdKey() {
  return [
    'legal_hold_policy_assignments',
    '/legal_hold_policy_assignments/{legal_hold_policy_assignment_id}',
    'DELETE',
  ] as const
}

export function useDeleteLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legal_hold_policy_assignments>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.legal_hold_policy_assignments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legal_hold_policy_assignments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.legal_hold_policy_assignments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.legal_hold_policy_assignments>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legal_hold_policy_assignments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.legal_hold_policy_assignments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.legal_hold_policy_assignments>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.legal_hold_policy_assignments>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.legal_hold_policy_assignments>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .legal_hold_policy_assignments(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFilesOnHoldKey(
  params: Parameters<typeof client.legal_hold_policy_assignments>[0],
  options?: Parameters<
    ReturnType<typeof client.legal_hold_policy_assignments>['files_on_hold']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'legal_hold_policy_assignments',
    '/legal_hold_policy_assignments/{legal_hold_policy_assignment_id}/files_on_hold',
    params,
    keyArgs,
  ] as const
}

export function useGetLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFilesOnHold<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legal_hold_policy_assignments>['files_on_hold']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.legal_hold_policy_assignments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.legal_hold_policy_assignments>['files_on_hold']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.legal_hold_policy_assignments>['files_on_hold']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFilesOnHoldKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.legal_hold_policy_assignments>['files_on_hold']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .legal_hold_policy_assignments(params)
          .files_on_hold.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFilesOnHold<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legal_hold_policy_assignments>['files_on_hold']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.legal_hold_policy_assignments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.legal_hold_policy_assignments>['files_on_hold']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.legal_hold_policy_assignments>['files_on_hold']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFilesOnHoldKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.legal_hold_policy_assignments>['files_on_hold']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .legal_hold_policy_assignments(params)
          .files_on_hold.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFileVersionRetentionsKey(
  options?: Parameters<typeof client.file_version_retentions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['file_version_retentions', '/file_version_retentions', keyArgs] as const
}

export function useGetFileVersionRetentions<
  TError = Exclude<Awaited<ReturnType<typeof client.file_version_retentions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.file_version_retentions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.file_version_retentions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFileVersionRetentionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.file_version_retentions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.file_version_retentions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFileVersionRetentions<
  TError = Exclude<Awaited<ReturnType<typeof client.file_version_retentions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.file_version_retentions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.file_version_retentions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFileVersionRetentionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.file_version_retentions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.file_version_retentions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFileVersionsOnHoldKey(
  params: Parameters<typeof client.legal_hold_policy_assignments>[0],
  options?: Parameters<
    ReturnType<typeof client.legal_hold_policy_assignments>['file_versions_on_hold']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'legal_hold_policy_assignments',
    '/legal_hold_policy_assignments/{legal_hold_policy_assignment_id}/file_versions_on_hold',
    params,
    keyArgs,
  ] as const
}

export function useGetLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFileVersionsOnHold<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.legal_hold_policy_assignments>['file_versions_on_hold']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.legal_hold_policy_assignments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.legal_hold_policy_assignments>['file_versions_on_hold']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.legal_hold_policy_assignments>['file_versions_on_hold']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFileVersionsOnHoldKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.legal_hold_policy_assignments>['file_versions_on_hold']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .legal_hold_policy_assignments(params)
          .file_versions_on_hold.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFileVersionsOnHold<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.legal_hold_policy_assignments>['file_versions_on_hold']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.legal_hold_policy_assignments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.legal_hold_policy_assignments>['file_versions_on_hold']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.legal_hold_policy_assignments>['file_versions_on_hold']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFileVersionsOnHoldKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.legal_hold_policy_assignments>['file_versions_on_hold']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .legal_hold_policy_assignments(params)
          .file_versions_on_hold.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFileVersionRetentionsFileVersionRetentionIdKey(
  params: Parameters<typeof client.file_version_retentions>[0],
) {
  return [
    'file_version_retentions',
    '/file_version_retentions/{file_version_retention_id}',
    params,
  ] as const
}

export function useGetFileVersionRetentionsFileVersionRetentionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file_version_retentions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.file_version_retentions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.file_version_retentions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.file_version_retentions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFileVersionRetentionsFileVersionRetentionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.file_version_retentions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.file_version_retentions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFileVersionRetentionsFileVersionRetentionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file_version_retentions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.file_version_retentions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.file_version_retentions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.file_version_retentions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFileVersionRetentionsFileVersionRetentionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.file_version_retentions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.file_version_retentions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFileVersionLegalHoldsFileVersionLegalHoldIdKey(
  params: Parameters<typeof client.file_version_legal_holds>[0],
) {
  return [
    'file_version_legal_holds',
    '/file_version_legal_holds/{file_version_legal_hold_id}',
    params,
  ] as const
}

export function useGetFileVersionLegalHoldsFileVersionLegalHoldId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file_version_legal_holds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.file_version_legal_holds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.file_version_legal_holds>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.file_version_legal_holds>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFileVersionLegalHoldsFileVersionLegalHoldIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.file_version_legal_holds>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.file_version_legal_holds(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFileVersionLegalHoldsFileVersionLegalHoldId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file_version_legal_holds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.file_version_legal_holds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.file_version_legal_holds>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.file_version_legal_holds>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFileVersionLegalHoldsFileVersionLegalHoldIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.file_version_legal_holds>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.file_version_legal_holds(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFileVersionLegalHoldsKey(
  options: Parameters<typeof client.file_version_legal_holds.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['file_version_legal_holds', '/file_version_legal_holds', keyArgs] as const
}

export function useGetFileVersionLegalHolds<
  TError = Exclude<Awaited<ReturnType<typeof client.file_version_legal_holds.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.file_version_legal_holds.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.file_version_legal_holds.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFileVersionLegalHoldsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.file_version_legal_holds.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.file_version_legal_holds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFileVersionLegalHolds<
  TError = Exclude<Awaited<ReturnType<typeof client.file_version_legal_holds.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.file_version_legal_holds.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.file_version_legal_holds.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFileVersionLegalHoldsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.file_version_legal_holds.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.file_version_legal_holds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShieldInformationBarriersShieldInformationBarrierIdKey(
  params: Parameters<typeof client.shield_information_barriers>[0],
) {
  return [
    'shield_information_barriers',
    '/shield_information_barriers/{shield_information_barrier_id}',
    params,
  ] as const
}

export function useGetShieldInformationBarriersShieldInformationBarrierId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shield_information_barriers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shield_information_barriers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shield_information_barriers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shield_information_barriers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShieldInformationBarriersShieldInformationBarrierIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shield_information_barriers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shield_information_barriers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShieldInformationBarriersShieldInformationBarrierId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shield_information_barriers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shield_information_barriers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shield_information_barriers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shield_information_barriers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShieldInformationBarriersShieldInformationBarrierIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shield_information_barriers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shield_information_barriers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostShieldInformationBarriersChangeStatusKey() {
  return [
    'shield_information_barriers',
    '/shield_information_barriers/change_status',
    'POST',
  ] as const
}

export function usePostShieldInformationBarriersChangeStatus<
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barriers.change_status.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.shield_information_barriers.change_status.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.shield_information_barriers.change_status.post>[0]
      options?: Parameters<typeof client.shield_information_barriers.change_status.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostShieldInformationBarriersChangeStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.shield_information_barriers.change_status.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.shield_information_barriers.change_status.post>[0]
        options?: Parameters<typeof client.shield_information_barriers.change_status.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.shield_information_barriers.change_status.post>[0]
            options?: Parameters<typeof client.shield_information_barriers.change_status.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.shield_information_barriers.change_status.post(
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

export function getGetShieldInformationBarriersKey(
  options?: Parameters<typeof client.shield_information_barriers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shield_information_barriers', '/shield_information_barriers', keyArgs] as const
}

export function useGetShieldInformationBarriers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barriers.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.shield_information_barriers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.shield_information_barriers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShieldInformationBarriersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.shield_information_barriers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shield_information_barriers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShieldInformationBarriers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barriers.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.shield_information_barriers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.shield_information_barriers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShieldInformationBarriersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.shield_information_barriers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shield_information_barriers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostShieldInformationBarriersKey() {
  return ['shield_information_barriers', '/shield_information_barriers', 'POST'] as const
}

export function usePostShieldInformationBarriers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barriers.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.shield_information_barriers.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.shield_information_barriers.post>[0]
      options?: Parameters<typeof client.shield_information_barriers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostShieldInformationBarriersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.shield_information_barriers.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.shield_information_barriers.post>[0]
        options?: Parameters<typeof client.shield_information_barriers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.shield_information_barriers.post>[0]
            options?: Parameters<typeof client.shield_information_barriers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.shield_information_barriers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetShieldInformationBarrierReportsKey(
  options: Parameters<typeof client.shield_information_barrier_reports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'shield_information_barrier_reports',
    '/shield_information_barrier_reports',
    keyArgs,
  ] as const
}

export function useGetShieldInformationBarrierReports<
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barrier_reports.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.shield_information_barrier_reports.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.shield_information_barrier_reports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShieldInformationBarrierReportsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.shield_information_barrier_reports.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shield_information_barrier_reports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShieldInformationBarrierReports<
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barrier_reports.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.shield_information_barrier_reports.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.shield_information_barrier_reports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShieldInformationBarrierReportsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.shield_information_barrier_reports.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shield_information_barrier_reports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostShieldInformationBarrierReportsKey() {
  return [
    'shield_information_barrier_reports',
    '/shield_information_barrier_reports',
    'POST',
  ] as const
}

export function usePostShieldInformationBarrierReports<
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barrier_reports.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.shield_information_barrier_reports.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.shield_information_barrier_reports.post>[0]
      options?: Parameters<typeof client.shield_information_barrier_reports.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostShieldInformationBarrierReportsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.shield_information_barrier_reports.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.shield_information_barrier_reports.post>[0]
        options?: Parameters<typeof client.shield_information_barrier_reports.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.shield_information_barrier_reports.post>[0]
            options?: Parameters<typeof client.shield_information_barrier_reports.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.shield_information_barrier_reports.post(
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

export function getGetShieldInformationBarrierReportsShieldInformationBarrierReportIdKey(
  params: Parameters<typeof client.shield_information_barrier_reports>[0],
) {
  return [
    'shield_information_barrier_reports',
    '/shield_information_barrier_reports/{shield_information_barrier_report_id}',
    params,
  ] as const
}

export function useGetShieldInformationBarrierReportsShieldInformationBarrierReportId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.shield_information_barrier_reports>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shield_information_barrier_reports>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shield_information_barrier_reports>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shield_information_barrier_reports>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShieldInformationBarrierReportsShieldInformationBarrierReportIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shield_information_barrier_reports>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .shield_information_barrier_reports(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShieldInformationBarrierReportsShieldInformationBarrierReportId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.shield_information_barrier_reports>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shield_information_barrier_reports>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shield_information_barrier_reports>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shield_information_barrier_reports>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShieldInformationBarrierReportsShieldInformationBarrierReportIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shield_information_barrier_reports>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .shield_information_barrier_reports(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdKey(
  params: Parameters<typeof client.shield_information_barrier_segments>[0],
) {
  return [
    'shield_information_barrier_segments',
    '/shield_information_barrier_segments/{shield_information_barrier_segment_id}',
    params,
  ] as const
}

export function useGetShieldInformationBarrierSegmentsShieldInformationBarrierSegmentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.shield_information_barrier_segments>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shield_information_barrier_segments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shield_information_barrier_segments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shield_information_barrier_segments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shield_information_barrier_segments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .shield_information_barrier_segments(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShieldInformationBarrierSegmentsShieldInformationBarrierSegmentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.shield_information_barrier_segments>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shield_information_barrier_segments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shield_information_barrier_segments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shield_information_barrier_segments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shield_information_barrier_segments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .shield_information_barrier_segments(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdKey() {
  return [
    'shield_information_barrier_segments',
    '/shield_information_barrier_segments/{shield_information_barrier_segment_id}',
    'PUT',
  ] as const
}

export function usePutShieldInformationBarrierSegmentsShieldInformationBarrierSegmentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.shield_information_barrier_segments>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shield_information_barrier_segments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shield_information_barrier_segments>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.shield_information_barrier_segments>['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.shield_information_barrier_segments>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shield_information_barrier_segments>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.shield_information_barrier_segments>['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.shield_information_barrier_segments>['put']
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
              ReturnType<typeof client.shield_information_barrier_segments>['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.shield_information_barrier_segments>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .shield_information_barrier_segments(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdKey() {
  return [
    'shield_information_barrier_segments',
    '/shield_information_barrier_segments/{shield_information_barrier_segment_id}',
    'DELETE',
  ] as const
}

export function useDeleteShieldInformationBarrierSegmentsShieldInformationBarrierSegmentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.shield_information_barrier_segments>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shield_information_barrier_segments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.shield_information_barrier_segments>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.shield_information_barrier_segments>['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.shield_information_barrier_segments>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.shield_information_barrier_segments>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.shield_information_barrier_segments>['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.shield_information_barrier_segments>['delete']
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
            body?: Parameters<
              ReturnType<typeof client.shield_information_barrier_segments>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.shield_information_barrier_segments>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .shield_information_barrier_segments(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetShieldInformationBarrierSegmentsKey(
  options: Parameters<typeof client.shield_information_barrier_segments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'shield_information_barrier_segments',
    '/shield_information_barrier_segments',
    keyArgs,
  ] as const
}

export function useGetShieldInformationBarrierSegments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barrier_segments.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.shield_information_barrier_segments.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.shield_information_barrier_segments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShieldInformationBarrierSegmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.shield_information_barrier_segments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shield_information_barrier_segments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShieldInformationBarrierSegments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barrier_segments.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.shield_information_barrier_segments.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.shield_information_barrier_segments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShieldInformationBarrierSegmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.shield_information_barrier_segments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shield_information_barrier_segments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostShieldInformationBarrierSegmentsKey() {
  return [
    'shield_information_barrier_segments',
    '/shield_information_barrier_segments',
    'POST',
  ] as const
}

export function usePostShieldInformationBarrierSegments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barrier_segments.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.shield_information_barrier_segments.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.shield_information_barrier_segments.post>[0]
      options?: Parameters<typeof client.shield_information_barrier_segments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostShieldInformationBarrierSegmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.shield_information_barrier_segments.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.shield_information_barrier_segments.post>[0]
        options?: Parameters<typeof client.shield_information_barrier_segments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.shield_information_barrier_segments.post>[0]
            options?: Parameters<typeof client.shield_information_barrier_segments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.shield_information_barrier_segments.post(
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

export function getGetShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberIdKey(
  params: Parameters<typeof client.shield_information_barrier_segment_members>[0],
) {
  return [
    'shield_information_barrier_segment_members',
    '/shield_information_barrier_segment_members/{shield_information_barrier_segment_member_id}',
    params,
  ] as const
}

export function useGetShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.shield_information_barrier_segment_members>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shield_information_barrier_segment_members>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.shield_information_barrier_segment_members>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.shield_information_barrier_segment_members>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberIdKey(
            params,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.shield_information_barrier_segment_members>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .shield_information_barrier_segment_members(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.shield_information_barrier_segment_members>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shield_information_barrier_segment_members>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.shield_information_barrier_segment_members>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.shield_information_barrier_segment_members>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberIdKey(
            params,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.shield_information_barrier_segment_members>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .shield_information_barrier_segment_members(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberIdKey() {
  return [
    'shield_information_barrier_segment_members',
    '/shield_information_barrier_segment_members/{shield_information_barrier_segment_member_id}',
    'DELETE',
  ] as const
}

export function useDeleteShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.shield_information_barrier_segment_members>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shield_information_barrier_segment_members>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.shield_information_barrier_segment_members>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.shield_information_barrier_segment_members>['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.shield_information_barrier_segment_members>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.shield_information_barrier_segment_members>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.shield_information_barrier_segment_members>['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.shield_information_barrier_segment_members>['delete']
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
            body?: Parameters<
              ReturnType<typeof client.shield_information_barrier_segment_members>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.shield_information_barrier_segment_members>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .shield_information_barrier_segment_members(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetShieldInformationBarrierSegmentMembersKey(
  options: Parameters<typeof client.shield_information_barrier_segment_members.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'shield_information_barrier_segment_members',
    '/shield_information_barrier_segment_members',
    keyArgs,
  ] as const
}

export function useGetShieldInformationBarrierSegmentMembers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barrier_segment_members.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.shield_information_barrier_segment_members.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.shield_information_barrier_segment_members.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShieldInformationBarrierSegmentMembersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.shield_information_barrier_segment_members.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.shield_information_barrier_segment_members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShieldInformationBarrierSegmentMembers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barrier_segment_members.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.shield_information_barrier_segment_members.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.shield_information_barrier_segment_members.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShieldInformationBarrierSegmentMembersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.shield_information_barrier_segment_members.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.shield_information_barrier_segment_members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostShieldInformationBarrierSegmentMembersKey() {
  return [
    'shield_information_barrier_segment_members',
    '/shield_information_barrier_segment_members',
    'POST',
  ] as const
}

export function usePostShieldInformationBarrierSegmentMembers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barrier_segment_members.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.shield_information_barrier_segment_members.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.shield_information_barrier_segment_members.post>[0]
      options?: Parameters<typeof client.shield_information_barrier_segment_members.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostShieldInformationBarrierSegmentMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.shield_information_barrier_segment_members.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.shield_information_barrier_segment_members.post>[0]
        options?: Parameters<typeof client.shield_information_barrier_segment_members.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.shield_information_barrier_segment_members.post>[0]
            options?: Parameters<typeof client.shield_information_barrier_segment_members.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.shield_information_barrier_segment_members.post(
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

export function getGetShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionIdKey(
  params: Parameters<typeof client.shield_information_barrier_segment_restrictions>[0],
) {
  return [
    'shield_information_barrier_segment_restrictions',
    '/shield_information_barrier_segment_restrictions/{shield_information_barrier_segment_restriction_id}',
    params,
  ] as const
}

export function useGetShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.shield_information_barrier_segment_restrictions>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shield_information_barrier_segment_restrictions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.shield_information_barrier_segment_restrictions>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.shield_information_barrier_segment_restrictions>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionIdKey(
            params,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.shield_information_barrier_segment_restrictions>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .shield_information_barrier_segment_restrictions(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.shield_information_barrier_segment_restrictions>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shield_information_barrier_segment_restrictions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.shield_information_barrier_segment_restrictions>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.shield_information_barrier_segment_restrictions>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionIdKey(
            params,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.shield_information_barrier_segment_restrictions>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .shield_information_barrier_segment_restrictions(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionIdKey() {
  return [
    'shield_information_barrier_segment_restrictions',
    '/shield_information_barrier_segment_restrictions/{shield_information_barrier_segment_restriction_id}',
    'DELETE',
  ] as const
}

export function useDeleteShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.shield_information_barrier_segment_restrictions>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shield_information_barrier_segment_restrictions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.shield_information_barrier_segment_restrictions>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.shield_information_barrier_segment_restrictions>['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.shield_information_barrier_segment_restrictions>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.shield_information_barrier_segment_restrictions>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.shield_information_barrier_segment_restrictions>['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.shield_information_barrier_segment_restrictions>['delete']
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
            body?: Parameters<
              ReturnType<typeof client.shield_information_barrier_segment_restrictions>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.shield_information_barrier_segment_restrictions>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .shield_information_barrier_segment_restrictions(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetShieldInformationBarrierSegmentRestrictionsKey(
  options: Parameters<typeof client.shield_information_barrier_segment_restrictions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'shield_information_barrier_segment_restrictions',
    '/shield_information_barrier_segment_restrictions',
    keyArgs,
  ] as const
}

export function useGetShieldInformationBarrierSegmentRestrictions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barrier_segment_restrictions.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.shield_information_barrier_segment_restrictions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.shield_information_barrier_segment_restrictions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShieldInformationBarrierSegmentRestrictionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.shield_information_barrier_segment_restrictions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.shield_information_barrier_segment_restrictions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShieldInformationBarrierSegmentRestrictions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barrier_segment_restrictions.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.shield_information_barrier_segment_restrictions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.shield_information_barrier_segment_restrictions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShieldInformationBarrierSegmentRestrictionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.shield_information_barrier_segment_restrictions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.shield_information_barrier_segment_restrictions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostShieldInformationBarrierSegmentRestrictionsKey() {
  return [
    'shield_information_barrier_segment_restrictions',
    '/shield_information_barrier_segment_restrictions',
    'POST',
  ] as const
}

export function usePostShieldInformationBarrierSegmentRestrictions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.shield_information_barrier_segment_restrictions.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.shield_information_barrier_segment_restrictions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.shield_information_barrier_segment_restrictions.post>[0]
      options?: Parameters<typeof client.shield_information_barrier_segment_restrictions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostShieldInformationBarrierSegmentRestrictionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.shield_information_barrier_segment_restrictions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.shield_information_barrier_segment_restrictions.post>[0]
        options?: Parameters<typeof client.shield_information_barrier_segment_restrictions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.shield_information_barrier_segment_restrictions.post>[0]
            options?: Parameters<
              typeof client.shield_information_barrier_segment_restrictions.post
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.shield_information_barrier_segment_restrictions.post(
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

export function getGetDevicePinnersDevicePinnerIdKey(
  params: Parameters<typeof client.device_pinners>[0],
) {
  return ['device_pinners', '/device_pinners/{device_pinner_id}', params] as const
}

export function useGetDevicePinnersDevicePinnerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device_pinners>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.device_pinners>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.device_pinners>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.device_pinners>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDevicePinnersDevicePinnerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.device_pinners>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.device_pinners(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDevicePinnersDevicePinnerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device_pinners>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.device_pinners>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.device_pinners>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.device_pinners>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDevicePinnersDevicePinnerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.device_pinners>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.device_pinners(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteDevicePinnersDevicePinnerIdKey() {
  return ['device_pinners', '/device_pinners/{device_pinner_id}', 'DELETE'] as const
}

export function useDeleteDevicePinnersDevicePinnerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device_pinners>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.device_pinners>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.device_pinners>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.device_pinners>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.device_pinners>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDevicePinnersDevicePinnerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.device_pinners>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.device_pinners>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.device_pinners>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.device_pinners>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.device_pinners>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.device_pinners(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEnterprisesEnterpriseIdDevicePinnersKey(
  params: Parameters<typeof client.enterprises>[0],
  options?: Parameters<ReturnType<typeof client.enterprises>['device_pinners']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enterprises', '/enterprises/{enterprise_id}/device_pinners', params, keyArgs] as const
}

export function useGetEnterprisesEnterpriseIdDevicePinners<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['device_pinners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprises>['device_pinners']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.enterprises>['device_pinners']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnterprisesEnterpriseIdDevicePinnersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprises>['device_pinners']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.enterprises(params).device_pinners.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEnterprisesEnterpriseIdDevicePinners<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['device_pinners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprises>['device_pinners']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.enterprises>['device_pinners']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnterprisesEnterpriseIdDevicePinnersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprises>['device_pinners']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.enterprises(params).device_pinners.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTermsOfServicesKey(
  options?: Parameters<typeof client.terms_of_services.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['terms_of_services', '/terms_of_services', keyArgs] as const
}

export function useGetTermsOfServices<
  TError = Exclude<Awaited<ReturnType<typeof client.terms_of_services.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.terms_of_services.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.terms_of_services.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTermsOfServicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.terms_of_services.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.terms_of_services.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTermsOfServices<
  TError = Exclude<Awaited<ReturnType<typeof client.terms_of_services.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.terms_of_services.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.terms_of_services.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTermsOfServicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.terms_of_services.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.terms_of_services.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTermsOfServicesKey() {
  return ['terms_of_services', '/terms_of_services', 'POST'] as const
}

export function usePostTermsOfServices<
  TError = Exclude<Awaited<ReturnType<typeof client.terms_of_services.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.terms_of_services.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.terms_of_services.post>[0]
      options?: Parameters<typeof client.terms_of_services.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTermsOfServicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.terms_of_services.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.terms_of_services.post>[0]
        options?: Parameters<typeof client.terms_of_services.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.terms_of_services.post>[0]
            options?: Parameters<typeof client.terms_of_services.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.terms_of_services.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTermsOfServicesTermsOfServiceIdKey(
  params: Parameters<typeof client.terms_of_services>[0],
) {
  return ['terms_of_services', '/terms_of_services/{terms_of_service_id}', params] as const
}

export function useGetTermsOfServicesTermsOfServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.terms_of_services>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.terms_of_services>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.terms_of_services>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.terms_of_services>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTermsOfServicesTermsOfServiceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.terms_of_services>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.terms_of_services(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTermsOfServicesTermsOfServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.terms_of_services>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.terms_of_services>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.terms_of_services>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.terms_of_services>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTermsOfServicesTermsOfServiceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.terms_of_services>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.terms_of_services(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTermsOfServicesTermsOfServiceIdKey() {
  return ['terms_of_services', '/terms_of_services/{terms_of_service_id}', 'PUT'] as const
}

export function usePutTermsOfServicesTermsOfServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.terms_of_services>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.terms_of_services>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.terms_of_services>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.terms_of_services>['put']>[0]
        options?: Parameters<ReturnType<typeof client.terms_of_services>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTermsOfServicesTermsOfServiceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.terms_of_services>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.terms_of_services>['put']>[0]
        options?: Parameters<ReturnType<typeof client.terms_of_services>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.terms_of_services>['put']>[0]
            options?: Parameters<ReturnType<typeof client.terms_of_services>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.terms_of_services(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTermsOfServiceUserStatusesKey(
  options: Parameters<typeof client.terms_of_service_user_statuses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['terms_of_service_user_statuses', '/terms_of_service_user_statuses', keyArgs] as const
}

export function useGetTermsOfServiceUserStatuses<
  TError = Exclude<
    Awaited<ReturnType<typeof client.terms_of_service_user_statuses.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.terms_of_service_user_statuses.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.terms_of_service_user_statuses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTermsOfServiceUserStatusesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.terms_of_service_user_statuses.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.terms_of_service_user_statuses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTermsOfServiceUserStatuses<
  TError = Exclude<
    Awaited<ReturnType<typeof client.terms_of_service_user_statuses.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.terms_of_service_user_statuses.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.terms_of_service_user_statuses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTermsOfServiceUserStatusesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.terms_of_service_user_statuses.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.terms_of_service_user_statuses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTermsOfServiceUserStatusesKey() {
  return ['terms_of_service_user_statuses', '/terms_of_service_user_statuses', 'POST'] as const
}

export function usePostTermsOfServiceUserStatuses<
  TError = Exclude<
    Awaited<ReturnType<typeof client.terms_of_service_user_statuses.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.terms_of_service_user_statuses.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.terms_of_service_user_statuses.post>[0]
      options?: Parameters<typeof client.terms_of_service_user_statuses.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTermsOfServiceUserStatusesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.terms_of_service_user_statuses.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.terms_of_service_user_statuses.post>[0]
        options?: Parameters<typeof client.terms_of_service_user_statuses.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.terms_of_service_user_statuses.post>[0]
            options?: Parameters<typeof client.terms_of_service_user_statuses.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.terms_of_service_user_statuses.post(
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

export function getPutTermsOfServiceUserStatusesTermsOfServiceUserStatusIdKey() {
  return [
    'terms_of_service_user_statuses',
    '/terms_of_service_user_statuses/{terms_of_service_user_status_id}',
    'PUT',
  ] as const
}

export function usePutTermsOfServiceUserStatusesTermsOfServiceUserStatusId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.terms_of_service_user_statuses>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.terms_of_service_user_statuses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.terms_of_service_user_statuses>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.terms_of_service_user_statuses>['put']>[0]
        options?: Parameters<ReturnType<typeof client.terms_of_service_user_statuses>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTermsOfServiceUserStatusesTermsOfServiceUserStatusIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.terms_of_service_user_statuses>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.terms_of_service_user_statuses>['put']>[0]
        options?: Parameters<ReturnType<typeof client.terms_of_service_user_statuses>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.terms_of_service_user_statuses>['put']>[0]
            options?: Parameters<ReturnType<typeof client.terms_of_service_user_statuses>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .terms_of_service_user_statuses(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCollaborationWhitelistEntriesKey(
  options?: Parameters<typeof client.collaboration_whitelist_entries.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['collaboration_whitelist_entries', '/collaboration_whitelist_entries', keyArgs] as const
}

export function useGetCollaborationWhitelistEntries<
  TError = Exclude<
    Awaited<ReturnType<typeof client.collaboration_whitelist_entries.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.collaboration_whitelist_entries.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.collaboration_whitelist_entries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCollaborationWhitelistEntriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.collaboration_whitelist_entries.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.collaboration_whitelist_entries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCollaborationWhitelistEntries<
  TError = Exclude<
    Awaited<ReturnType<typeof client.collaboration_whitelist_entries.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.collaboration_whitelist_entries.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.collaboration_whitelist_entries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCollaborationWhitelistEntriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.collaboration_whitelist_entries.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.collaboration_whitelist_entries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCollaborationWhitelistEntriesKey() {
  return ['collaboration_whitelist_entries', '/collaboration_whitelist_entries', 'POST'] as const
}

export function usePostCollaborationWhitelistEntries<
  TError = Exclude<
    Awaited<ReturnType<typeof client.collaboration_whitelist_entries.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.collaboration_whitelist_entries.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.collaboration_whitelist_entries.post>[0]
      options?: Parameters<typeof client.collaboration_whitelist_entries.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCollaborationWhitelistEntriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.collaboration_whitelist_entries.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.collaboration_whitelist_entries.post>[0]
        options?: Parameters<typeof client.collaboration_whitelist_entries.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.collaboration_whitelist_entries.post>[0]
            options?: Parameters<typeof client.collaboration_whitelist_entries.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.collaboration_whitelist_entries.post(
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

export function getGetCollaborationWhitelistEntriesCollaborationWhitelistEntryIdKey(
  params: Parameters<typeof client.collaboration_whitelist_entries>[0],
) {
  return [
    'collaboration_whitelist_entries',
    '/collaboration_whitelist_entries/{collaboration_whitelist_entry_id}',
    params,
  ] as const
}

export function useGetCollaborationWhitelistEntriesCollaborationWhitelistEntryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collaboration_whitelist_entries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collaboration_whitelist_entries>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collaboration_whitelist_entries>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.collaboration_whitelist_entries>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCollaborationWhitelistEntriesCollaborationWhitelistEntryIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collaboration_whitelist_entries>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .collaboration_whitelist_entries(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCollaborationWhitelistEntriesCollaborationWhitelistEntryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collaboration_whitelist_entries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collaboration_whitelist_entries>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collaboration_whitelist_entries>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.collaboration_whitelist_entries>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCollaborationWhitelistEntriesCollaborationWhitelistEntryIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collaboration_whitelist_entries>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .collaboration_whitelist_entries(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCollaborationWhitelistEntriesCollaborationWhitelistEntryIdKey() {
  return [
    'collaboration_whitelist_entries',
    '/collaboration_whitelist_entries/{collaboration_whitelist_entry_id}',
    'DELETE',
  ] as const
}

export function useDeleteCollaborationWhitelistEntriesCollaborationWhitelistEntryId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.collaboration_whitelist_entries>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.collaboration_whitelist_entries>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collaboration_whitelist_entries>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.collaboration_whitelist_entries>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.collaboration_whitelist_entries>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteCollaborationWhitelistEntriesCollaborationWhitelistEntryIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collaboration_whitelist_entries>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.collaboration_whitelist_entries>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.collaboration_whitelist_entries>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.collaboration_whitelist_entries>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.collaboration_whitelist_entries>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .collaboration_whitelist_entries(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCollaborationWhitelistExemptTargetsKey(
  options?: Parameters<typeof client.collaboration_whitelist_exempt_targets.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'collaboration_whitelist_exempt_targets',
    '/collaboration_whitelist_exempt_targets',
    keyArgs,
  ] as const
}

export function useGetCollaborationWhitelistExemptTargets<
  TError = Exclude<
    Awaited<ReturnType<typeof client.collaboration_whitelist_exempt_targets.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.collaboration_whitelist_exempt_targets.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.collaboration_whitelist_exempt_targets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCollaborationWhitelistExemptTargetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.collaboration_whitelist_exempt_targets.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.collaboration_whitelist_exempt_targets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCollaborationWhitelistExemptTargets<
  TError = Exclude<
    Awaited<ReturnType<typeof client.collaboration_whitelist_exempt_targets.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.collaboration_whitelist_exempt_targets.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.collaboration_whitelist_exempt_targets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCollaborationWhitelistExemptTargetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.collaboration_whitelist_exempt_targets.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.collaboration_whitelist_exempt_targets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCollaborationWhitelistExemptTargetsKey() {
  return [
    'collaboration_whitelist_exempt_targets',
    '/collaboration_whitelist_exempt_targets',
    'POST',
  ] as const
}

export function usePostCollaborationWhitelistExemptTargets<
  TError = Exclude<
    Awaited<ReturnType<typeof client.collaboration_whitelist_exempt_targets.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.collaboration_whitelist_exempt_targets.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.collaboration_whitelist_exempt_targets.post>[0]
      options?: Parameters<typeof client.collaboration_whitelist_exempt_targets.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCollaborationWhitelistExemptTargetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.collaboration_whitelist_exempt_targets.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.collaboration_whitelist_exempt_targets.post>[0]
        options?: Parameters<typeof client.collaboration_whitelist_exempt_targets.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.collaboration_whitelist_exempt_targets.post>[0]
            options?: Parameters<typeof client.collaboration_whitelist_exempt_targets.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.collaboration_whitelist_exempt_targets.post(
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

export function getGetCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetIdKey(
  params: Parameters<typeof client.collaboration_whitelist_exempt_targets>[0],
) {
  return [
    'collaboration_whitelist_exempt_targets',
    '/collaboration_whitelist_exempt_targets/{collaboration_whitelist_exempt_target_id}',
    params,
  ] as const
}

export function useGetCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.collaboration_whitelist_exempt_targets>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.collaboration_whitelist_exempt_targets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.collaboration_whitelist_exempt_targets>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.collaboration_whitelist_exempt_targets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.collaboration_whitelist_exempt_targets>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .collaboration_whitelist_exempt_targets(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.collaboration_whitelist_exempt_targets>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.collaboration_whitelist_exempt_targets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.collaboration_whitelist_exempt_targets>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.collaboration_whitelist_exempt_targets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.collaboration_whitelist_exempt_targets>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .collaboration_whitelist_exempt_targets(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetIdKey() {
  return [
    'collaboration_whitelist_exempt_targets',
    '/collaboration_whitelist_exempt_targets/{collaboration_whitelist_exempt_target_id}',
    'DELETE',
  ] as const
}

export function useDeleteCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.collaboration_whitelist_exempt_targets>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.collaboration_whitelist_exempt_targets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.collaboration_whitelist_exempt_targets>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.collaboration_whitelist_exempt_targets>['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.collaboration_whitelist_exempt_targets>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.collaboration_whitelist_exempt_targets>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.collaboration_whitelist_exempt_targets>['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.collaboration_whitelist_exempt_targets>['delete']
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
            body?: Parameters<
              ReturnType<typeof client.collaboration_whitelist_exempt_targets>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.collaboration_whitelist_exempt_targets>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .collaboration_whitelist_exempt_targets(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetStoragePoliciesKey(
  options?: Parameters<typeof client.storage_policies.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['storage_policies', '/storage_policies', keyArgs] as const
}

export function useGetStoragePolicies<
  TError = Exclude<Awaited<ReturnType<typeof client.storage_policies.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.storage_policies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.storage_policies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoragePoliciesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.storage_policies.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.storage_policies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStoragePolicies<
  TError = Exclude<Awaited<ReturnType<typeof client.storage_policies.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.storage_policies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.storage_policies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoragePoliciesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.storage_policies.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.storage_policies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStoragePoliciesStoragePolicyIdKey(
  params: Parameters<typeof client.storage_policies>[0],
) {
  return ['storage_policies', '/storage_policies/{storage_policy_id}', params] as const
}

export function useGetStoragePoliciesStoragePolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.storage_policies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.storage_policies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.storage_policies>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.storage_policies>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoragePoliciesStoragePolicyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.storage_policies>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.storage_policies(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStoragePoliciesStoragePolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.storage_policies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.storage_policies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.storage_policies>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.storage_policies>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoragePoliciesStoragePolicyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.storage_policies>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.storage_policies(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStoragePolicyAssignmentsKey(
  options: Parameters<typeof client.storage_policy_assignments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['storage_policy_assignments', '/storage_policy_assignments', keyArgs] as const
}

export function useGetStoragePolicyAssignments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.storage_policy_assignments.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.storage_policy_assignments.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.storage_policy_assignments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoragePolicyAssignmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.storage_policy_assignments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.storage_policy_assignments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStoragePolicyAssignments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.storage_policy_assignments.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.storage_policy_assignments.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.storage_policy_assignments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoragePolicyAssignmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.storage_policy_assignments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.storage_policy_assignments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostStoragePolicyAssignmentsKey() {
  return ['storage_policy_assignments', '/storage_policy_assignments', 'POST'] as const
}

export function usePostStoragePolicyAssignments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.storage_policy_assignments.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.storage_policy_assignments.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.storage_policy_assignments.post>[0]
      options?: Parameters<typeof client.storage_policy_assignments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStoragePolicyAssignmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.storage_policy_assignments.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.storage_policy_assignments.post>[0]
        options?: Parameters<typeof client.storage_policy_assignments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.storage_policy_assignments.post>[0]
            options?: Parameters<typeof client.storage_policy_assignments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.storage_policy_assignments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetStoragePolicyAssignmentsStoragePolicyAssignmentIdKey(
  params: Parameters<typeof client.storage_policy_assignments>[0],
) {
  return [
    'storage_policy_assignments',
    '/storage_policy_assignments/{storage_policy_assignment_id}',
    params,
  ] as const
}

export function useGetStoragePolicyAssignmentsStoragePolicyAssignmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.storage_policy_assignments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.storage_policy_assignments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.storage_policy_assignments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.storage_policy_assignments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoragePolicyAssignmentsStoragePolicyAssignmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.storage_policy_assignments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.storage_policy_assignments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStoragePolicyAssignmentsStoragePolicyAssignmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.storage_policy_assignments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.storage_policy_assignments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.storage_policy_assignments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.storage_policy_assignments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoragePolicyAssignmentsStoragePolicyAssignmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.storage_policy_assignments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.storage_policy_assignments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutStoragePolicyAssignmentsStoragePolicyAssignmentIdKey() {
  return [
    'storage_policy_assignments',
    '/storage_policy_assignments/{storage_policy_assignment_id}',
    'PUT',
  ] as const
}

export function usePutStoragePolicyAssignmentsStoragePolicyAssignmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.storage_policy_assignments>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.storage_policy_assignments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.storage_policy_assignments>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.storage_policy_assignments>['put']>[0]
        options?: Parameters<ReturnType<typeof client.storage_policy_assignments>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutStoragePolicyAssignmentsStoragePolicyAssignmentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.storage_policy_assignments>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.storage_policy_assignments>['put']>[0]
        options?: Parameters<ReturnType<typeof client.storage_policy_assignments>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.storage_policy_assignments>['put']>[0]
            options?: Parameters<ReturnType<typeof client.storage_policy_assignments>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .storage_policy_assignments(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteStoragePolicyAssignmentsStoragePolicyAssignmentIdKey() {
  return [
    'storage_policy_assignments',
    '/storage_policy_assignments/{storage_policy_assignment_id}',
    'DELETE',
  ] as const
}

export function useDeleteStoragePolicyAssignmentsStoragePolicyAssignmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.storage_policy_assignments>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.storage_policy_assignments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.storage_policy_assignments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.storage_policy_assignments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.storage_policy_assignments>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteStoragePolicyAssignmentsStoragePolicyAssignmentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.storage_policy_assignments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.storage_policy_assignments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.storage_policy_assignments>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.storage_policy_assignments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.storage_policy_assignments>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .storage_policy_assignments(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostZipDownloadsKey() {
  return ['zip_downloads', '/zip_downloads', 'POST'] as const
}

export function usePostZipDownloads<
  TError = Exclude<Awaited<ReturnType<typeof client.zip_downloads.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.zip_downloads.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.zip_downloads.post>[0]
      options?: Parameters<typeof client.zip_downloads.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostZipDownloadsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.zip_downloads.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.zip_downloads.post>[0]
        options?: Parameters<typeof client.zip_downloads.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.zip_downloads.post>[0]
            options?: Parameters<typeof client.zip_downloads.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.zip_downloads.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetZipDownloadsZipDownloadIdContentKey(
  params: Parameters<typeof client.zip_downloads>[0],
) {
  return ['zip_downloads', '/zip_downloads/{zip_download_id}/content', params] as const
}

export function useGetZipDownloadsZipDownloadIdContent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.zip_downloads>['content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.zip_downloads>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.zip_downloads>['content']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.zip_downloads>['content']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetZipDownloadsZipDownloadIdContentKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.zip_downloads>['content']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.zip_downloads(params).content.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetZipDownloadsZipDownloadIdContent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.zip_downloads>['content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.zip_downloads>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.zip_downloads>['content']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.zip_downloads>['content']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetZipDownloadsZipDownloadIdContentKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.zip_downloads>['content']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.zip_downloads(params).content.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetZipDownloadsZipDownloadIdStatusKey(
  params: Parameters<typeof client.zip_downloads>[0],
) {
  return ['zip_downloads', '/zip_downloads/{zip_download_id}/status', params] as const
}

export function useGetZipDownloadsZipDownloadIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.zip_downloads>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.zip_downloads>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.zip_downloads>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.zip_downloads>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetZipDownloadsZipDownloadIdStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.zip_downloads>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.zip_downloads(params).status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetZipDownloadsZipDownloadIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.zip_downloads>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.zip_downloads>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.zip_downloads>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.zip_downloads>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetZipDownloadsZipDownloadIdStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.zip_downloads>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.zip_downloads(params).status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSignRequestsSignRequestIdCancelKey() {
  return ['sign_requests', '/sign_requests/{sign_request_id}/cancel', 'POST'] as const
}

export function usePostSignRequestsSignRequestIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sign_requests>['cancel']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sign_requests>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sign_requests>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sign_requests>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sign_requests>['cancel']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSignRequestsSignRequestIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sign_requests>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sign_requests>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sign_requests>['cancel']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sign_requests>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sign_requests>['cancel']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sign_requests(params)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSignRequestsSignRequestIdResendKey() {
  return ['sign_requests', '/sign_requests/{sign_request_id}/resend', 'POST'] as const
}

export function usePostSignRequestsSignRequestIdResend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sign_requests>['resend']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sign_requests>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sign_requests>['resend']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sign_requests>['resend']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sign_requests>['resend']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSignRequestsSignRequestIdResendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sign_requests>['resend']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sign_requests>['resend']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sign_requests>['resend']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.sign_requests>['resend']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sign_requests>['resend']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sign_requests(params)
          .resend.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSignRequestsSignRequestIdKey(
  params: Parameters<typeof client.sign_requests>[0],
) {
  return ['sign_requests', '/sign_requests/{sign_request_id}', params] as const
}

export function useGetSignRequestsSignRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sign_requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sign_requests>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sign_requests>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sign_requests>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSignRequestsSignRequestIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sign_requests>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sign_requests(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSignRequestsSignRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sign_requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sign_requests>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sign_requests>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sign_requests>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSignRequestsSignRequestIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sign_requests>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sign_requests(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSignRequestsKey(options?: Parameters<typeof client.sign_requests.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sign_requests', '/sign_requests', keyArgs] as const
}

export function useGetSignRequests<
  TError = Exclude<Awaited<ReturnType<typeof client.sign_requests.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sign_requests.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sign_requests.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSignRequestsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.sign_requests.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sign_requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSignRequests<
  TError = Exclude<Awaited<ReturnType<typeof client.sign_requests.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sign_requests.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sign_requests.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSignRequestsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.sign_requests.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sign_requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSignRequestsKey() {
  return ['sign_requests', '/sign_requests', 'POST'] as const
}

export function usePostSignRequests<
  TError = Exclude<Awaited<ReturnType<typeof client.sign_requests.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sign_requests.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sign_requests.post>[0]
      options?: Parameters<typeof client.sign_requests.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSignRequestsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sign_requests.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sign_requests.post>[0]
        options?: Parameters<typeof client.sign_requests.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sign_requests.post>[0]
            options?: Parameters<typeof client.sign_requests.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sign_requests.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWorkflowsKey(options: Parameters<typeof client.workflows.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workflows', '/workflows', keyArgs] as const
}

export function useGetWorkflows<
  TError = Exclude<Awaited<ReturnType<typeof client.workflows.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.workflows.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.workflows.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkflowsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.workflows.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workflows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkflows<
  TError = Exclude<Awaited<ReturnType<typeof client.workflows.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.workflows.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.workflows.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkflowsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.workflows.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workflows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWorkflowsWorkflowIdStartKey() {
  return ['workflows', '/workflows/{workflow_id}/start', 'POST'] as const
}

export function usePostWorkflowsWorkflowIdStart<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['start']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workflows>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workflows>['start']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.workflows>['start']['post']>[0]
        options?: Parameters<ReturnType<typeof client.workflows>['start']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWorkflowsWorkflowIdStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workflows>['start']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.workflows>['start']['post']>[0]
        options?: Parameters<ReturnType<typeof client.workflows>['start']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.workflows>['start']['post']>[0]
            options?: Parameters<ReturnType<typeof client.workflows>['start']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.workflows(params).start.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSignTemplatesKey(options?: Parameters<typeof client.sign_templates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sign_templates', '/sign_templates', keyArgs] as const
}

export function useGetSignTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.sign_templates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sign_templates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sign_templates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSignTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.sign_templates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sign_templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSignTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.sign_templates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sign_templates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sign_templates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSignTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.sign_templates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sign_templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSignTemplatesTemplateIdKey(
  params: Parameters<typeof client.sign_templates>[0],
) {
  return ['sign_templates', '/sign_templates/{template_id}', params] as const
}

export function useGetSignTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sign_templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sign_templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sign_templates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sign_templates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSignTemplatesTemplateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sign_templates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sign_templates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSignTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sign_templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sign_templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sign_templates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sign_templates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSignTemplatesTemplateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sign_templates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sign_templates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIntegrationMappingsSlackKey(
  options?: Parameters<typeof client.integration_mappings.slack.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['integration_mappings', '/integration_mappings/slack', keyArgs] as const
}

export function useGetIntegrationMappingsSlack<
  TError = Exclude<
    Awaited<ReturnType<typeof client.integration_mappings.slack.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.integration_mappings.slack.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.integration_mappings.slack.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntegrationMappingsSlackKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.integration_mappings.slack.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.integration_mappings.slack.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIntegrationMappingsSlack<
  TError = Exclude<
    Awaited<ReturnType<typeof client.integration_mappings.slack.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.integration_mappings.slack.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.integration_mappings.slack.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntegrationMappingsSlackKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.integration_mappings.slack.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.integration_mappings.slack.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIntegrationMappingsSlackKey() {
  return ['integration_mappings', '/integration_mappings/slack', 'POST'] as const
}

export function usePostIntegrationMappingsSlack<
  TError = Exclude<
    Awaited<ReturnType<typeof client.integration_mappings.slack.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.integration_mappings.slack.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.integration_mappings.slack.post>[0]
      options?: Parameters<typeof client.integration_mappings.slack.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIntegrationMappingsSlackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.integration_mappings.slack.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.integration_mappings.slack.post>[0]
        options?: Parameters<typeof client.integration_mappings.slack.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.integration_mappings.slack.post>[0]
            options?: Parameters<typeof client.integration_mappings.slack.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.integration_mappings.slack.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutIntegrationMappingsSlackIntegrationMappingIdKey() {
  return [
    'integration_mappings',
    '/integration_mappings/slack/{integration_mapping_id}',
    'PUT',
  ] as const
}

export function usePutIntegrationMappingsSlackIntegrationMappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integration_mappings.slack>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.integration_mappings.slack>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.integration_mappings.slack>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.integration_mappings.slack>['put']>[0]
        options?: Parameters<ReturnType<typeof client.integration_mappings.slack>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutIntegrationMappingsSlackIntegrationMappingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.integration_mappings.slack>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.integration_mappings.slack>['put']>[0]
        options?: Parameters<ReturnType<typeof client.integration_mappings.slack>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.integration_mappings.slack>['put']>[0]
            options?: Parameters<ReturnType<typeof client.integration_mappings.slack>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.integration_mappings
          .slack(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteIntegrationMappingsSlackIntegrationMappingIdKey() {
  return [
    'integration_mappings',
    '/integration_mappings/slack/{integration_mapping_id}',
    'DELETE',
  ] as const
}

export function useDeleteIntegrationMappingsSlackIntegrationMappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integration_mappings.slack>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.integration_mappings.slack>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.integration_mappings.slack>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.integration_mappings.slack>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.integration_mappings.slack>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIntegrationMappingsSlackIntegrationMappingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.integration_mappings.slack>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.integration_mappings.slack>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.integration_mappings.slack>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.integration_mappings.slack>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.integration_mappings.slack>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.integration_mappings
          .slack(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIntegrationMappingsTeamsKey(
  options?: Parameters<typeof client.integration_mappings.teams.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['integration_mappings', '/integration_mappings/teams', keyArgs] as const
}

export function useGetIntegrationMappingsTeams<
  TError = Exclude<
    Awaited<ReturnType<typeof client.integration_mappings.teams.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.integration_mappings.teams.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.integration_mappings.teams.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntegrationMappingsTeamsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.integration_mappings.teams.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.integration_mappings.teams.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIntegrationMappingsTeams<
  TError = Exclude<
    Awaited<ReturnType<typeof client.integration_mappings.teams.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.integration_mappings.teams.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.integration_mappings.teams.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntegrationMappingsTeamsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.integration_mappings.teams.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.integration_mappings.teams.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIntegrationMappingsTeamsKey() {
  return ['integration_mappings', '/integration_mappings/teams', 'POST'] as const
}

export function usePostIntegrationMappingsTeams<
  TError = Exclude<
    Awaited<ReturnType<typeof client.integration_mappings.teams.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.integration_mappings.teams.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.integration_mappings.teams.post>[0]
      options?: Parameters<typeof client.integration_mappings.teams.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIntegrationMappingsTeamsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.integration_mappings.teams.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.integration_mappings.teams.post>[0]
        options?: Parameters<typeof client.integration_mappings.teams.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.integration_mappings.teams.post>[0]
            options?: Parameters<typeof client.integration_mappings.teams.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.integration_mappings.teams.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutIntegrationMappingsTeamsIntegrationMappingIdKey() {
  return [
    'integration_mappings',
    '/integration_mappings/teams/{integration_mapping_id}',
    'PUT',
  ] as const
}

export function usePutIntegrationMappingsTeamsIntegrationMappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integration_mappings.teams>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.integration_mappings.teams>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.integration_mappings.teams>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.integration_mappings.teams>['put']>[0]
        options?: Parameters<ReturnType<typeof client.integration_mappings.teams>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutIntegrationMappingsTeamsIntegrationMappingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.integration_mappings.teams>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.integration_mappings.teams>['put']>[0]
        options?: Parameters<ReturnType<typeof client.integration_mappings.teams>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.integration_mappings.teams>['put']>[0]
            options?: Parameters<ReturnType<typeof client.integration_mappings.teams>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.integration_mappings
          .teams(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteIntegrationMappingsTeamsIntegrationMappingIdKey() {
  return [
    'integration_mappings',
    '/integration_mappings/teams/{integration_mapping_id}',
    'DELETE',
  ] as const
}

export function useDeleteIntegrationMappingsTeamsIntegrationMappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integration_mappings.teams>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.integration_mappings.teams>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.integration_mappings.teams>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.integration_mappings.teams>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.integration_mappings.teams>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIntegrationMappingsTeamsIntegrationMappingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.integration_mappings.teams>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.integration_mappings.teams>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.integration_mappings.teams>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.integration_mappings.teams>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.integration_mappings.teams>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.integration_mappings
          .teams(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAiAskKey() {
  return ['ai', '/ai/ask', 'POST'] as const
}

export function usePostAiAsk<
  TError = Exclude<Awaited<ReturnType<typeof client.ai.ask.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ai.ask.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ai.ask.post>[0]
      options?: Parameters<typeof client.ai.ask.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAiAskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ai.ask.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ai.ask.post>[0]
        options?: Parameters<typeof client.ai.ask.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ai.ask.post>[0]
            options?: Parameters<typeof client.ai.ask.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ai.ask.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAiTextGenKey() {
  return ['ai', '/ai/text_gen', 'POST'] as const
}

export function usePostAiTextGen<
  TError = Exclude<Awaited<ReturnType<typeof client.ai.text_gen.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ai.text_gen.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ai.text_gen.post>[0]
      options?: Parameters<typeof client.ai.text_gen.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAiTextGenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ai.text_gen.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ai.text_gen.post>[0]
        options?: Parameters<typeof client.ai.text_gen.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ai.text_gen.post>[0]
            options?: Parameters<typeof client.ai.text_gen.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ai.text_gen.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAiAgentDefaultKey(
  options: Parameters<typeof client.ai_agent_default.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ai_agent_default', '/ai_agent_default', keyArgs] as const
}

export function useGetAiAgentDefault<
  TError = Exclude<Awaited<ReturnType<typeof client.ai_agent_default.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ai_agent_default.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.ai_agent_default.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAiAgentDefaultKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ai_agent_default.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ai_agent_default.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAiAgentDefault<
  TError = Exclude<Awaited<ReturnType<typeof client.ai_agent_default.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ai_agent_default.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.ai_agent_default.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAiAgentDefaultKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ai_agent_default.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ai_agent_default.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAiExtractKey() {
  return ['ai', '/ai/extract', 'POST'] as const
}

export function usePostAiExtract<
  TError = Exclude<Awaited<ReturnType<typeof client.ai.extract.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ai.extract.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ai.extract.post>[0]
      options?: Parameters<typeof client.ai.extract.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAiExtractKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ai.extract.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ai.extract.post>[0]
        options?: Parameters<typeof client.ai.extract.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ai.extract.post>[0]
            options?: Parameters<typeof client.ai.extract.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ai.extract.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAiExtractStructuredKey() {
  return ['ai', '/ai/extract_structured', 'POST'] as const
}

export function usePostAiExtractStructured<
  TError = Exclude<Awaited<ReturnType<typeof client.ai.extract_structured.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ai.extract_structured.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ai.extract_structured.post>[0]
      options?: Parameters<typeof client.ai.extract_structured.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAiExtractStructuredKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.ai.extract_structured.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ai.extract_structured.post>[0]
        options?: Parameters<typeof client.ai.extract_structured.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ai.extract_structured.post>[0]
            options?: Parameters<typeof client.ai.extract_structured.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ai.extract_structured.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAiAgentsKey(options?: Parameters<typeof client.ai_agents.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ai_agents', '/ai_agents', keyArgs] as const
}

export function useGetAiAgents<
  TError = Exclude<Awaited<ReturnType<typeof client.ai_agents.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ai_agents.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ai_agents.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAiAgentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ai_agents.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ai_agents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAiAgents<
  TError = Exclude<Awaited<ReturnType<typeof client.ai_agents.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ai_agents.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ai_agents.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAiAgentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ai_agents.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ai_agents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAiAgentsKey() {
  return ['ai_agents', '/ai_agents', 'POST'] as const
}

export function usePostAiAgents<
  TError = Exclude<Awaited<ReturnType<typeof client.ai_agents.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ai_agents.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ai_agents.post>[0]
      options?: Parameters<typeof client.ai_agents.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAiAgentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ai_agents.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ai_agents.post>[0]
        options?: Parameters<typeof client.ai_agents.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ai_agents.post>[0]
            options?: Parameters<typeof client.ai_agents.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ai_agents.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAiAgentsAgentIdKey(
  params: Parameters<typeof client.ai_agents>[0],
  options?: Parameters<ReturnType<typeof client.ai_agents>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ai_agents', '/ai_agents/{agent_id}', params, keyArgs] as const
}

export function useGetAiAgentsAgentId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ai_agents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ai_agents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ai_agents>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ai_agents>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAiAgentsAgentIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ai_agents>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ai_agents(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAiAgentsAgentId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ai_agents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ai_agents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ai_agents>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ai_agents>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAiAgentsAgentIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ai_agents>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ai_agents(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAiAgentsAgentIdKey() {
  return ['ai_agents', '/ai_agents/{agent_id}', 'PUT'] as const
}

export function usePutAiAgentsAgentId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ai_agents>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.ai_agents>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ai_agents>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ai_agents>['put']>[0]
        options?: Parameters<ReturnType<typeof client.ai_agents>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAiAgentsAgentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ai_agents>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ai_agents>['put']>[0]
        options?: Parameters<ReturnType<typeof client.ai_agents>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ai_agents>['put']>[0]
            options?: Parameters<ReturnType<typeof client.ai_agents>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ai_agents(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAiAgentsAgentIdKey() {
  return ['ai_agents', '/ai_agents/{agent_id}', 'DELETE'] as const
}

export function useDeleteAiAgentsAgentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai_agents>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ai_agents>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ai_agents>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ai_agents>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.ai_agents>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAiAgentsAgentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ai_agents>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ai_agents>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.ai_agents>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.ai_agents>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.ai_agents>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ai_agents(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMetadataTaxonomiesKey() {
  return ['metadata_taxonomies', '/metadata_taxonomies', 'POST'] as const
}

export function usePostMetadataTaxonomies<
  TError = Exclude<Awaited<ReturnType<typeof client.metadata_taxonomies.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.metadata_taxonomies.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.metadata_taxonomies.post>[0]
      options?: Parameters<typeof client.metadata_taxonomies.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMetadataTaxonomiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.metadata_taxonomies.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.metadata_taxonomies.post>[0]
        options?: Parameters<typeof client.metadata_taxonomies.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.metadata_taxonomies.post>[0]
            options?: Parameters<typeof client.metadata_taxonomies.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.metadata_taxonomies.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMetadataTaxonomiesNamespaceKey(
  params: Parameters<typeof client.metadata_taxonomies>[0],
  options?: Parameters<ReturnType<typeof client.metadata_taxonomies>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metadata_taxonomies', '/metadata_taxonomies/{namespace}', params, keyArgs] as const
}

export function useGetMetadataTaxonomiesNamespace<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata_taxonomies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata_taxonomies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata_taxonomies>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.metadata_taxonomies>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetadataTaxonomiesNamespaceKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata_taxonomies>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metadata_taxonomies(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetadataTaxonomiesNamespace<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata_taxonomies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata_taxonomies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata_taxonomies>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.metadata_taxonomies>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetadataTaxonomiesNamespaceKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata_taxonomies>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metadata_taxonomies(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMetadataTaxonomiesNamespaceTaxonomyKeyKey(
  params: Parameters<typeof client.metadata_taxonomies>[0],
  params2: Parameters<ReturnType<typeof client.metadata_taxonomies>>[0],
) {
  return [
    'metadata_taxonomies',
    '/metadata_taxonomies/{namespace}/{taxonomy_key}',
    params,
    params2,
  ] as const
}

export function useGetMetadataTaxonomiesNamespaceTaxonomyKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata_taxonomies>[0],
  params2: Parameters<ReturnType<typeof client.metadata_taxonomies>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetadataTaxonomiesNamespaceTaxonomyKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metadata_taxonomies(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetadataTaxonomiesNamespaceTaxonomyKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata_taxonomies>[0],
  params2: Parameters<ReturnType<typeof client.metadata_taxonomies>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetadataTaxonomiesNamespaceTaxonomyKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metadata_taxonomies(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteMetadataTaxonomiesNamespaceTaxonomyKeyKey() {
  return [
    'metadata_taxonomies',
    '/metadata_taxonomies/{namespace}/{taxonomy_key}',
    'DELETE',
  ] as const
}

export function useDeleteMetadataTaxonomiesNamespaceTaxonomyKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata_taxonomies>[0],
  params2: Parameters<ReturnType<typeof client.metadata_taxonomies>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMetadataTaxonomiesNamespaceTaxonomyKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.metadata_taxonomies>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.metadata_taxonomies>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .metadata_taxonomies(params)(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchMetadataTaxonomiesNamespaceTaxonomyKeyKey() {
  return [
    'metadata_taxonomies',
    '/metadata_taxonomies/{namespace}/{taxonomy_key}',
    'PATCH',
  ] as const
}

export function usePatchMetadataTaxonomiesNamespaceTaxonomyKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata_taxonomies>[0],
  params2: Parameters<ReturnType<typeof client.metadata_taxonomies>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMetadataTaxonomiesNamespaceTaxonomyKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.metadata_taxonomies>>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .metadata_taxonomies(params)(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMetadataTaxonomiesNamespaceTaxonomyKeyLevelsKey() {
  return [
    'metadata_taxonomies',
    '/metadata_taxonomies/{namespace}/{taxonomy_key}/levels',
    'POST',
  ] as const
}

export function usePostMetadataTaxonomiesNamespaceTaxonomyKeyLevels<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata_taxonomies>[0],
  params2: Parameters<ReturnType<typeof client.metadata_taxonomies>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMetadataTaxonomiesNamespaceTaxonomyKeyLevelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels']['post']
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
              ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .metadata_taxonomies(params)(params2)
          .levels.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchMetadataTaxonomiesNamespaceTaxonomyKeyLevelsLevelIndexKey() {
  return [
    'metadata_taxonomies',
    '/metadata_taxonomies/{namespace}/{taxonomy_key}/levels/{level_index}',
    'PATCH',
  ] as const
}

export function usePatchMetadataTaxonomiesNamespaceTaxonomyKeyLevelsLevelIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata_taxonomies>[0],
  params2: Parameters<ReturnType<typeof client.metadata_taxonomies>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMetadataTaxonomiesNamespaceTaxonomyKeyLevelsLevelIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels']>['patch']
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
              ReturnType<
                ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .metadata_taxonomies(params)(params2)
          .levels(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMetadataTaxonomiesNamespaceTaxonomyKeyLevelsAppendKey() {
  return [
    'metadata_taxonomies',
    '/metadata_taxonomies/{namespace}/{taxonomy_key}/levels:append',
    'POST',
  ] as const
}

export function usePostMetadataTaxonomiesNamespaceTaxonomyKeyLevelsAppend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels:append']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata_taxonomies>[0],
  params2: Parameters<ReturnType<typeof client.metadata_taxonomies>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels:append']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels:append']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels:append']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMetadataTaxonomiesNamespaceTaxonomyKeyLevelsAppendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels:append']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels:append']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels:append']['post']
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
              ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels:append']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels:append']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .metadata_taxonomies(params)(params2)
          ['levels:append'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMetadataTaxonomiesNamespaceTaxonomyKeyLevelsTrimKey() {
  return [
    'metadata_taxonomies',
    '/metadata_taxonomies/{namespace}/{taxonomy_key}/levels:trim',
    'POST',
  ] as const
}

export function usePostMetadataTaxonomiesNamespaceTaxonomyKeyLevelsTrim<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels:trim']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata_taxonomies>[0],
  params2: Parameters<ReturnType<typeof client.metadata_taxonomies>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels:trim']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels:trim']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels:trim']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMetadataTaxonomiesNamespaceTaxonomyKeyLevelsTrimKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels:trim']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels:trim']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels:trim']['post']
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
            body?: Parameters<
              ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels:trim']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels:trim']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .metadata_taxonomies(params)(params2)
          ['levels:trim'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMetadataTaxonomiesNamespaceTaxonomyKeyNodesKey(
  params: Parameters<typeof client.metadata_taxonomies>[0],
  params2: Parameters<ReturnType<typeof client.metadata_taxonomies>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'metadata_taxonomies',
    '/metadata_taxonomies/{namespace}/{taxonomy_key}/nodes',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetMetadataTaxonomiesNamespaceTaxonomyKeyNodes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata_taxonomies>[0],
  params2: Parameters<ReturnType<typeof client.metadata_taxonomies>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetadataTaxonomiesNamespaceTaxonomyKeyNodesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .metadata_taxonomies(params)(params2)
          .nodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetadataTaxonomiesNamespaceTaxonomyKeyNodes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata_taxonomies>[0],
  params2: Parameters<ReturnType<typeof client.metadata_taxonomies>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetadataTaxonomiesNamespaceTaxonomyKeyNodesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .metadata_taxonomies(params)(params2)
          .nodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMetadataTaxonomiesNamespaceTaxonomyKeyNodesKey() {
  return [
    'metadata_taxonomies',
    '/metadata_taxonomies/{namespace}/{taxonomy_key}/nodes',
    'POST',
  ] as const
}

export function usePostMetadataTaxonomiesNamespaceTaxonomyKeyNodes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata_taxonomies>[0],
  params2: Parameters<ReturnType<typeof client.metadata_taxonomies>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMetadataTaxonomiesNamespaceTaxonomyKeyNodesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']['post']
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
              ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .metadata_taxonomies(params)(params2)
          .nodes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdKey(
  params: Parameters<typeof client.metadata_taxonomies>[0],
  params2: Parameters<ReturnType<typeof client.metadata_taxonomies>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>[0],
) {
  return [
    'metadata_taxonomies',
    '/metadata_taxonomies/{namespace}/{taxonomy_key}/nodes/{node_id}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata_taxonomies>[0],
  params2: Parameters<ReturnType<typeof client.metadata_taxonomies>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .metadata_taxonomies(params)(params2)
          .nodes(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata_taxonomies>[0],
  params2: Parameters<ReturnType<typeof client.metadata_taxonomies>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .metadata_taxonomies(params)(params2)
          .nodes(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdKey() {
  return [
    'metadata_taxonomies',
    '/metadata_taxonomies/{namespace}/{taxonomy_key}/nodes/{node_id}',
    'DELETE',
  ] as const
}

export function useDeleteMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata_taxonomies>[0],
  params2: Parameters<ReturnType<typeof client.metadata_taxonomies>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>['delete']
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
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .metadata_taxonomies(params)(params2)
          .nodes(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdKey() {
  return [
    'metadata_taxonomies',
    '/metadata_taxonomies/{namespace}/{taxonomy_key}/nodes/{node_id}',
    'PATCH',
  ] as const
}

export function usePatchMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata_taxonomies>[0],
  params2: Parameters<ReturnType<typeof client.metadata_taxonomies>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>['patch']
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
              ReturnType<
                ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .metadata_taxonomies(params)(params2)
          .nodes(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMetadataTemplatesNamespaceTemplateKeyFieldsFieldKeyOptionsKey(
  params: Parameters<typeof client.metadata_templates>[0],
  params2: Parameters<ReturnType<typeof client.metadata_templates>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.metadata_templates>>['fields']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.metadata_templates>>['fields']>['options']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'metadata_templates',
    '/metadata_templates/{namespace}/{template_key}/fields/{field_key}/options',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetMetadataTemplatesNamespaceTemplateKeyFieldsFieldKeyOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.metadata_templates>>['fields']
        >['options']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata_templates>[0],
  params2: Parameters<ReturnType<typeof client.metadata_templates>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.metadata_templates>>['fields']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.metadata_templates>>['fields']
            >['options']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.metadata_templates>>['fields']
      >['options']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetadataTemplatesNamespaceTemplateKeyFieldsFieldKeyOptionsKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.metadata_templates>>['fields']
            >['options']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .metadata_templates(params)(params2)
          .fields(params3)
          .options.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetadataTemplatesNamespaceTemplateKeyFieldsFieldKeyOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.metadata_templates>>['fields']
        >['options']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata_templates>[0],
  params2: Parameters<ReturnType<typeof client.metadata_templates>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.metadata_templates>>['fields']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.metadata_templates>>['fields']
            >['options']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.metadata_templates>>['fields']
      >['options']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetadataTemplatesNamespaceTemplateKeyFieldsFieldKeyOptionsKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.metadata_templates>>['fields']
            >['options']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .metadata_templates(params)(params2)
          .fields(params3)
          .options.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
