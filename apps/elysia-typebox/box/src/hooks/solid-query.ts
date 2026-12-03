import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function getAuthorizeQueryKey(options: Parameters<typeof client.authorize.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['authorize', '/authorize', keyArgs] as const
}

export function getAuthorizeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.authorize.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.authorize.get>>['error'], null>,
>(options: Parameters<typeof client.authorize.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.authorize.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuthorizeQueryKey>
  >({
    queryKey: getAuthorizeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.authorize.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAuthorize<
  TData = Extract<Awaited<ReturnType<typeof client.authorize.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.authorize.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.authorize.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAuthorizeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.authorize.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAuthorizeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostOauth2TokenMutationKey() {
  return ['oauth2', '/oauth2/token', 'POST'] as const
}

export function getPostOauth2TokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth2.token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.oauth2.token.post>[0]
      options?: Parameters<typeof client.oauth2.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauth2TokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth2.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOauth2Token<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.oauth2.token.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.oauth2.token.post>[0]
            options?: Parameters<typeof client.oauth2.token.post>[1]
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
    const mutationDefaults = getPostOauth2TokenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOauth2TokenRefreshMutationKey() {
  return ['oauth2', '/oauth2/token#refresh', 'POST'] as const
}

export function getPostOauth2TokenRefreshMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2)['token#refresh']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.oauth2)['token#refresh']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.oauth2)['token#refresh']['post']>[0]
      options?: Parameters<(typeof client.oauth2)['token#refresh']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauth2TokenRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth2['token#refresh'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOauth2TokenRefresh<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2)['token#refresh']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.oauth2)['token#refresh']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.oauth2)['token#refresh']['post']>[0]
            options?: Parameters<(typeof client.oauth2)['token#refresh']['post']>[1]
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
    const mutationDefaults = getPostOauth2TokenRefreshMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOauth2RevokeMutationKey() {
  return ['oauth2', '/oauth2/revoke', 'POST'] as const
}

export function getPostOauth2RevokeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.revoke.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth2.revoke.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.oauth2.revoke.post>[0]
      options?: Parameters<typeof client.oauth2.revoke.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauth2RevokeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth2.revoke.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOauth2Revoke<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.revoke.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.oauth2.revoke.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.oauth2.revoke.post>[0]
            options?: Parameters<typeof client.oauth2.revoke.post>[1]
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
    const mutationDefaults = getPostOauth2RevokeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFilesFileIdQueryKey(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/{file_id}', params, keyArgs] as const
}

export function getFilesFileIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFilesFileIdQueryKey>
  >({
    queryKey: getFilesFileIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .files(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFilesFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.files>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFilesFileIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFilesFileIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutFilesFileIdMutationKey() {
  return ['files', '/files/{file_id}', 'PUT'] as const
}

export function getPutFilesFileIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.files>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.files>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.files>['put']>[0]
      options?: Parameters<ReturnType<typeof client.files>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFilesFileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutFilesFileId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.files>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.files>['put']>[0]
            options?: Parameters<ReturnType<typeof client.files>['put']>[1]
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
    const mutationDefaults = getPutFilesFileIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostFilesFileIdMutationKey() {
  return ['files', '/files/{file_id}', 'POST'] as const
}

export function getPostFilesFileIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.files>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.files>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.files>['post']>[0]
      options?: Parameters<ReturnType<typeof client.files>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesFileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFilesFileId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.files>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.files>['post']>[0]
            options?: Parameters<ReturnType<typeof client.files>['post']>[1]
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
    const mutationDefaults = getPostFilesFileIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteFilesFileIdMutationKey() {
  return ['files', '/files/{file_id}', 'DELETE'] as const
}

export function getDeleteFilesFileIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.files>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.files>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.files>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFilesFileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteFilesFileId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.files>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.files>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.files>['delete']>[1]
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
    const mutationDefaults = getDeleteFilesFileIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFilesFileIdAppItemAssociationsQueryKey(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['app_item_associations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/{file_id}/app_item_associations', params, keyArgs] as const
}

export function getFilesFileIdAppItemAssociationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['app_item_associations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['app_item_associations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['app_item_associations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files>['app_item_associations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFilesFileIdAppItemAssociationsQueryKey>
  >({
    queryKey: getFilesFileIdAppItemAssociationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .files(params)
        .app_item_associations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFilesFileIdAppItemAssociations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['app_item_associations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['app_item_associations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.files>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['app_item_associations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFilesFileIdAppItemAssociationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['app_item_associations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFilesFileIdAppItemAssociationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFilesFileIdContentQueryKey(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['content']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/{file_id}/content', params, keyArgs] as const
}

export function getFilesFileIdContentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['content']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files>['content']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFilesFileIdContentQueryKey>
  >({
    queryKey: getFilesFileIdContentQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .files(params)
        .content.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFilesFileIdContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['content']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.files>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['content']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFilesFileIdContentQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['content']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFilesFileIdContentQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostFilesFileIdContentMutationKey() {
  return ['files', '/files/{file_id}/content', 'POST'] as const
}

export function getPostFilesFileIdContentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['content']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.files>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files>['content']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.files>['content']['post']>[0]
      options?: Parameters<ReturnType<typeof client.files>['content']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesFileIdContentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files(params).content.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFilesFileIdContent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['content']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.files>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['content']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.files>['content']['post']>[0]
            options?: Parameters<ReturnType<typeof client.files>['content']['post']>[1]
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
    const mutationDefaults = getPostFilesFileIdContentMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostFilesContentMutationKey() {
  return ['files', '/files/content', 'POST'] as const
}

export function getPostFilesContentMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.files.content.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.files.content.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.files.content.post>[0]
      options?: Parameters<typeof client.files.content.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesContentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files.content.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFilesContent<
  TError = Exclude<Awaited<ReturnType<typeof client.files.content.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.files.content.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.files.content.post>[0]
            options?: Parameters<typeof client.files.content.post>[1]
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
    const mutationDefaults = getPostFilesContentMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsFilesContentMutationKey() {
  return ['files', '/files/content', 'OPTIONS'] as const
}

export function getOptionsFilesContentMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.files.content.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.files.content.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.files.content.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsFilesContentMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.files.content.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsFilesContent<
  TError = Exclude<Awaited<ReturnType<typeof client.files.content.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.files.content.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.files.content.options>[0] },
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
    const mutationDefaults = getOptionsFilesContentMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostFilesUploadSessionsMutationKey() {
  return ['files', '/files/upload_sessions', 'POST'] as const
}

export function getPostFilesUploadSessionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.files.upload_sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.files.upload_sessions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.files.upload_sessions.post>[0]
      options?: Parameters<typeof client.files.upload_sessions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesUploadSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files.upload_sessions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFilesUploadSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.files.upload_sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.files.upload_sessions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.files.upload_sessions.post>[0]
            options?: Parameters<typeof client.files.upload_sessions.post>[1]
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
    const mutationDefaults = getPostFilesUploadSessionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostFilesFileIdUploadSessionsMutationKey() {
  return ['files', '/files/{file_id}/upload_sessions', 'POST'] as const
}

export function getPostFilesFileIdUploadSessionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['upload_sessions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.files>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files>['upload_sessions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.files>['upload_sessions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.files>['upload_sessions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesFileIdUploadSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files(params).upload_sessions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFilesFileIdUploadSessions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['upload_sessions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.files>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['upload_sessions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.files>['upload_sessions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.files>['upload_sessions']['post']>[1]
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
    const mutationDefaults = getPostFilesFileIdUploadSessionsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFilesUploadSessionsUploadSessionIdQueryKey(
  params: Parameters<typeof client.files.upload_sessions>[0],
) {
  return ['files', '/files/upload_sessions/{upload_session_id}', params] as const
}

export function getFilesUploadSessionsUploadSessionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files.upload_sessions>[0],
  options?: Parameters<ReturnType<typeof client.files.upload_sessions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFilesUploadSessionsUploadSessionIdQueryKey>
  >({
    queryKey: getFilesUploadSessionsUploadSessionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.files
        .upload_sessions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFilesUploadSessionsUploadSessionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.files.upload_sessions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFilesUploadSessionsUploadSessionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files.upload_sessions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFilesUploadSessionsUploadSessionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutFilesUploadSessionsUploadSessionIdMutationKey() {
  return ['files', '/files/upload_sessions/{upload_session_id}', 'PUT'] as const
}

export function getPutFilesUploadSessionsUploadSessionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.files.upload_sessions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.files.upload_sessions>['put']>[0]
      options: Parameters<ReturnType<typeof client.files.upload_sessions>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFilesUploadSessionsUploadSessionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files.upload_sessions(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutFilesUploadSessionsUploadSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.files.upload_sessions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.files.upload_sessions>['put']>[0]
            options: Parameters<ReturnType<typeof client.files.upload_sessions>['put']>[1]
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
    const mutationDefaults = getPutFilesUploadSessionsUploadSessionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteFilesUploadSessionsUploadSessionIdMutationKey() {
  return ['files', '/files/upload_sessions/{upload_session_id}', 'DELETE'] as const
}

export function getDeleteFilesUploadSessionsUploadSessionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.files.upload_sessions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.files.upload_sessions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.files.upload_sessions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFilesUploadSessionsUploadSessionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files.upload_sessions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteFilesUploadSessionsUploadSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.files.upload_sessions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.files.upload_sessions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.files.upload_sessions>['delete']>[1]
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
    const mutationDefaults = getDeleteFilesUploadSessionsUploadSessionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFilesUploadSessionsUploadSessionIdPartsQueryKey(
  params: Parameters<typeof client.files.upload_sessions>[0],
  options?: Parameters<ReturnType<typeof client.files.upload_sessions>['parts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/upload_sessions/{upload_session_id}/parts', params, keyArgs] as const
}

export function getFilesUploadSessionsUploadSessionIdPartsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['parts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['parts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files.upload_sessions>[0],
  options?: Parameters<ReturnType<typeof client.files.upload_sessions>['parts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['parts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFilesUploadSessionsUploadSessionIdPartsQueryKey>
  >({
    queryKey: getFilesUploadSessionsUploadSessionIdPartsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.files
        .upload_sessions(params)
        .parts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFilesUploadSessionsUploadSessionIdParts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['parts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['parts']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.files.upload_sessions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['parts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFilesUploadSessionsUploadSessionIdPartsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files.upload_sessions>['parts']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFilesUploadSessionsUploadSessionIdPartsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostFilesUploadSessionsUploadSessionIdPlanMutationKey() {
  return ['files', '/files/upload_sessions/{upload_session_id}/plan', 'POST'] as const
}

export function getPostFilesUploadSessionsUploadSessionIdPlanMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['plan']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.files.upload_sessions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['plan']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.files.upload_sessions>['plan']['post']>[0]
      options?: Parameters<ReturnType<typeof client.files.upload_sessions>['plan']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesUploadSessionsUploadSessionIdPlanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files.upload_sessions(params).plan.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFilesUploadSessionsUploadSessionIdPlan<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['plan']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.files.upload_sessions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['plan']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.files.upload_sessions>['plan']['post']>[0]
            options?: Parameters<ReturnType<typeof client.files.upload_sessions>['plan']['post']>[1]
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
    const mutationDefaults = getPostFilesUploadSessionsUploadSessionIdPlanMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostFilesUploadSessionsUploadSessionIdCommitMutationKey() {
  return ['files', '/files/upload_sessions/{upload_session_id}/commit', 'POST'] as const
}

export function getPostFilesUploadSessionsUploadSessionIdCommitMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['commit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.files.upload_sessions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['commit']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.files.upload_sessions>['commit']['post']>[0]
      options: Parameters<ReturnType<typeof client.files.upload_sessions>['commit']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesUploadSessionsUploadSessionIdCommitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files.upload_sessions(params).commit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFilesUploadSessionsUploadSessionIdCommit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['commit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.files.upload_sessions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['commit']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.files.upload_sessions>['commit']['post']>[0]
            options: Parameters<
              ReturnType<typeof client.files.upload_sessions>['commit']['post']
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
    const mutationDefaults = getPostFilesUploadSessionsUploadSessionIdCommitMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostFilesFileIdCopyMutationKey() {
  return ['files', '/files/{file_id}/copy', 'POST'] as const
}

export function getPostFilesFileIdCopyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['copy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.files>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files>['copy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.files>['copy']['post']>[0]
      options?: Parameters<ReturnType<typeof client.files>['copy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesFileIdCopyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files(params).copy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFilesFileIdCopy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['copy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.files>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['copy']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.files>['copy']['post']>[0]
            options?: Parameters<ReturnType<typeof client.files>['copy']['post']>[1]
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
    const mutationDefaults = getPostFilesFileIdCopyMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFilesFileIdCollaborationsQueryKey(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['collaborations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/{file_id}/collaborations', params, keyArgs] as const
}

export function getFilesFileIdCollaborationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['collaborations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['collaborations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['collaborations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files>['collaborations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFilesFileIdCollaborationsQueryKey>
  >({
    queryKey: getFilesFileIdCollaborationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .files(params)
        .collaborations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFilesFileIdCollaborations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['collaborations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['collaborations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.files>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['collaborations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFilesFileIdCollaborationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['collaborations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFilesFileIdCollaborationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFilesFileIdCommentsQueryKey(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['comments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/{file_id}/comments', params, keyArgs] as const
}

export function getFilesFileIdCommentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['comments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files>['comments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFilesFileIdCommentsQueryKey>
  >({
    queryKey: getFilesFileIdCommentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .files(params)
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFilesFileIdComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['comments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.files>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['comments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFilesFileIdCommentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['comments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFilesFileIdCommentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFilesFileIdTasksQueryKey(params: Parameters<typeof client.files>[0]) {
  return ['files', '/files/{file_id}/tasks', params] as const
}

export function getFilesFileIdTasksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['tasks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files>['tasks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFilesFileIdTasksQueryKey>
  >({
    queryKey: getFilesFileIdTasksQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .files(params)
        .tasks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFilesFileIdTasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['tasks']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.files>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['tasks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFilesFileIdTasksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['tasks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFilesFileIdTasksQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getFilesFileIdTrashQueryKey(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['trash']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/{file_id}/trash', params, keyArgs] as const
}

export function getFilesFileIdTrashQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['trash']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['trash']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['trash']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files>['trash']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFilesFileIdTrashQueryKey>
  >({
    queryKey: getFilesFileIdTrashQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .files(params)
        .trash.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFilesFileIdTrash<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['trash']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['trash']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.files>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['trash']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFilesFileIdTrashQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['trash']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFilesFileIdTrashQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteFilesFileIdTrashMutationKey() {
  return ['files', '/files/{file_id}/trash', 'DELETE'] as const
}

export function getDeleteFilesFileIdTrashMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['trash']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.files>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files>['trash']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.files>['trash']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.files>['trash']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFilesFileIdTrashMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files(params).trash.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteFilesFileIdTrash<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['trash']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.files>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['trash']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.files>['trash']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.files>['trash']['delete']>[1]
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
    const mutationDefaults = getDeleteFilesFileIdTrashMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFilesFileIdVersionsQueryKey(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/{file_id}/versions', params, keyArgs] as const
}

export function getFilesFileIdVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFilesFileIdVersionsQueryKey>
  >({
    queryKey: getFilesFileIdVersionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .files(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFilesFileIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['versions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.files>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFilesFileIdVersionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['versions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFilesFileIdVersionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFilesFileIdVersionsFileVersionIdQueryKey(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['versions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.files>['versions']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/{file_id}/versions/{file_version_id}', params, params2, keyArgs] as const
}

export function getFilesFileIdVersionsFileVersionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['versions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['versions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.files>['versions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['versions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFilesFileIdVersionsFileVersionIdQueryKey>
  >({
    queryKey: getFilesFileIdVersionsFileVersionIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .files(params)
        .versions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFilesFileIdVersionsFileVersionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['versions']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.files>[0],
  params2: () => Parameters<ReturnType<typeof client.files>['versions']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['versions']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFilesFileIdVersionsFileVersionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.files>['versions']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFilesFileIdVersionsFileVersionIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutFilesFileIdVersionsFileVersionIdMutationKey() {
  return ['files', '/files/{file_id}/versions/{file_version_id}', 'PUT'] as const
}

export function getPutFilesFileIdVersionsFileVersionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['versions']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['versions']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.files>['versions']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.files>['versions']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFilesFileIdVersionsFileVersionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files(params).versions(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutFilesFileIdVersionsFileVersionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['versions']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.files>[0],
  params2: () => Parameters<ReturnType<typeof client.files>['versions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['versions']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.files>['versions']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.files>['versions']>['put']>[1]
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
    const mutationDefaults = getPutFilesFileIdVersionsFileVersionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteFilesFileIdVersionsFileVersionIdMutationKey() {
  return ['files', '/files/{file_id}/versions/{file_version_id}', 'DELETE'] as const
}

export function getDeleteFilesFileIdVersionsFileVersionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['versions']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['versions']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.files>['versions']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.files>['versions']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFilesFileIdVersionsFileVersionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files(params).versions(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteFilesFileIdVersionsFileVersionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['versions']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.files>[0],
  params2: () => Parameters<ReturnType<typeof client.files>['versions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['versions']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.files>['versions']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.files>['versions']>['delete']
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
    const mutationDefaults = getDeleteFilesFileIdVersionsFileVersionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostFilesFileIdVersionsCurrentMutationKey() {
  return ['files', '/files/{file_id}/versions/current', 'POST'] as const
}

export function getPostFilesFileIdVersionsCurrentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['versions']['current']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.files>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files>['versions']['current']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.files>['versions']['current']['post']>[0]
      options?: Parameters<ReturnType<typeof client.files>['versions']['current']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesFileIdVersionsCurrentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files(params).versions.current.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFilesFileIdVersionsCurrent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['versions']['current']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.files>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['versions']['current']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.files>['versions']['current']['post']>[0]
            options?: Parameters<ReturnType<typeof client.files>['versions']['current']['post']>[1]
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
    const mutationDefaults = getPostFilesFileIdVersionsCurrentMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFilesFileIdMetadataQueryKey(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['metadata']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/{file_id}/metadata', params, keyArgs] as const
}

export function getFilesFileIdMetadataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['metadata']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files>['metadata']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFilesFileIdMetadataQueryKey>
  >({
    queryKey: getFilesFileIdMetadataQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .files(params)
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFilesFileIdMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['metadata']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.files>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['metadata']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFilesFileIdMetadataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['metadata']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFilesFileIdMetadataQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoQueryKey(
  params: Parameters<typeof client.files>[0],
) {
  return [
    'files',
    '/files/{file_id}/metadata/enterprise/securityClassification-6VMVochwUWo',
    params,
  ] as const
}

export function getFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.files
        >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      typeof client.files
    >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoQueryKey>
  >({
    queryKey: getFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .files(params)
        .metadata.enterprise['securityClassification-6VMVochwUWo'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function createFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWo<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.files
        >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: () => Parameters<typeof client.files>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          TError,
          TData,
          ReturnType<
            typeof getFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        typeof client.files
      >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoQueryOptions<
        TData,
        TError
      >(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoMutationKey() {
  return [
    'files',
    '/files/{file_id}/metadata/enterprise/securityClassification-6VMVochwUWo',
    'PUT',
  ] as const
}

export function getPutFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.files>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .files(params)
        .metadata.enterprise['securityClassification-6VMVochwUWo'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWo<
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
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.files>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getPutFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoMutationKey() {
  return [
    'files',
    '/files/{file_id}/metadata/enterprise/securityClassification-6VMVochwUWo',
    'POST',
  ] as const
}

export function getPostFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.files>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .files(params)
        .metadata.enterprise['securityClassification-6VMVochwUWo'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWo<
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
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.files>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getPostFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoMutationKey() {
  return [
    'files',
    '/files/{file_id}/metadata/enterprise/securityClassification-6VMVochwUWo',
    'DELETE',
  ] as const
}

export function getDeleteFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.files>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .files(params)
        .metadata.enterprise['securityClassification-6VMVochwUWo'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWo<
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
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.files>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getDeleteFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFilesFileIdMetadataScopeTemplateKeyQueryKey(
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

export function getFilesFileIdMetadataScopeTemplateKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['get']>>,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFilesFileIdMetadataScopeTemplateKeyQueryKey>
  >({
    queryKey: getFilesFileIdMetadataScopeTemplateKeyQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .files(params)
        .metadata(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFilesFileIdMetadataScopeTemplateKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.files>[0],
  params2: () => Parameters<ReturnType<typeof client.files>['metadata']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.files>['metadata']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFilesFileIdMetadataScopeTemplateKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFilesFileIdMetadataScopeTemplateKeyQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutFilesFileIdMetadataScopeTemplateKeyMutationKey() {
  return ['files', '/files/{file_id}/metadata/{scope}/{template_key}', 'PUT'] as const
}

export function getPutFilesFileIdMetadataScopeTemplateKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['metadata']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.files>['metadata']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFilesFileIdMetadataScopeTemplateKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .files(params)
        .metadata(params2)(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutFilesFileIdMetadataScopeTemplateKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.files>[0],
  params2: () => Parameters<ReturnType<typeof client.files>['metadata']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.files>['metadata']>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['put']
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
    const mutationDefaults = getPutFilesFileIdMetadataScopeTemplateKeyMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostFilesFileIdMetadataScopeTemplateKeyMutationKey() {
  return ['files', '/files/{file_id}/metadata/{scope}/{template_key}', 'POST'] as const
}

export function getPostFilesFileIdMetadataScopeTemplateKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['metadata']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.files>['metadata']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesFileIdMetadataScopeTemplateKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .files(params)
        .metadata(params2)(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFilesFileIdMetadataScopeTemplateKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.files>[0],
  params2: () => Parameters<ReturnType<typeof client.files>['metadata']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.files>['metadata']>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['post']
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
    const mutationDefaults = getPostFilesFileIdMetadataScopeTemplateKeyMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteFilesFileIdMetadataScopeTemplateKeyMutationKey() {
  return ['files', '/files/{file_id}/metadata/{scope}/{template_key}', 'DELETE'] as const
}

export function getDeleteFilesFileIdMetadataScopeTemplateKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['metadata']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.files>['metadata']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFilesFileIdMetadataScopeTemplateKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .files(params)
        .metadata(params2)(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteFilesFileIdMetadataScopeTemplateKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.files>[0],
  params2: () => Parameters<ReturnType<typeof client.files>['metadata']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.files>['metadata']>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['delete']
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
    const mutationDefaults = getDeleteFilesFileIdMetadataScopeTemplateKeyMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFilesFileIdMetadataGlobalBoxSkillsCardsQueryKey(
  params: Parameters<typeof client.files>[0],
) {
  return ['files', '/files/{file_id}/metadata/global/boxSkillsCards', params] as const
}

export function getFilesFileIdMetadataGlobalBoxSkillsCardsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<
    ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFilesFileIdMetadataGlobalBoxSkillsCardsQueryKey>
  >({
    queryKey: getFilesFileIdMetadataGlobalBoxSkillsCardsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .files(params)
        .metadata.global.boxSkillsCards.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFilesFileIdMetadataGlobalBoxSkillsCards<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.files>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFilesFileIdMetadataGlobalBoxSkillsCardsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFilesFileIdMetadataGlobalBoxSkillsCardsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutFilesFileIdMetadataGlobalBoxSkillsCardsMutationKey() {
  return ['files', '/files/{file_id}/metadata/global/boxSkillsCards', 'PUT'] as const
}

export function getPutFilesFileIdMetadataGlobalBoxSkillsCardsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.files>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFilesFileIdMetadataGlobalBoxSkillsCardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .files(params)
        .metadata.global.boxSkillsCards.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutFilesFileIdMetadataGlobalBoxSkillsCards<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.files>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['put']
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
    const mutationDefaults = getPutFilesFileIdMetadataGlobalBoxSkillsCardsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostFilesFileIdMetadataGlobalBoxSkillsCardsMutationKey() {
  return ['files', '/files/{file_id}/metadata/global/boxSkillsCards', 'POST'] as const
}

export function getPostFilesFileIdMetadataGlobalBoxSkillsCardsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.files>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesFileIdMetadataGlobalBoxSkillsCardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .files(params)
        .metadata.global.boxSkillsCards.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFilesFileIdMetadataGlobalBoxSkillsCards<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.files>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['post']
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
    const mutationDefaults = getPostFilesFileIdMetadataGlobalBoxSkillsCardsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteFilesFileIdMetadataGlobalBoxSkillsCardsMutationKey() {
  return ['files', '/files/{file_id}/metadata/global/boxSkillsCards', 'DELETE'] as const
}

export function getDeleteFilesFileIdMetadataGlobalBoxSkillsCardsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.files>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFilesFileIdMetadataGlobalBoxSkillsCardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .files(params)
        .metadata.global.boxSkillsCards.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteFilesFileIdMetadataGlobalBoxSkillsCards<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.files>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['delete']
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
    const mutationDefaults = getDeleteFilesFileIdMetadataGlobalBoxSkillsCardsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFilesFileIdWatermarkQueryKey(params: Parameters<typeof client.files>[0]) {
  return ['files', '/files/{file_id}/watermark', params] as const
}

export function getFilesFileIdWatermarkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['watermark']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['watermark']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['watermark']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files>['watermark']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFilesFileIdWatermarkQueryKey>
  >({
    queryKey: getFilesFileIdWatermarkQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .files(params)
        .watermark.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFilesFileIdWatermark<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['watermark']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['watermark']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.files>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['watermark']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFilesFileIdWatermarkQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['watermark']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFilesFileIdWatermarkQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutFilesFileIdWatermarkMutationKey() {
  return ['files', '/files/{file_id}/watermark', 'PUT'] as const
}

export function getPutFilesFileIdWatermarkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['watermark']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.files>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files>['watermark']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.files>['watermark']['put']>[0]
      options?: Parameters<ReturnType<typeof client.files>['watermark']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFilesFileIdWatermarkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files(params).watermark.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutFilesFileIdWatermark<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['watermark']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.files>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['watermark']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.files>['watermark']['put']>[0]
            options?: Parameters<ReturnType<typeof client.files>['watermark']['put']>[1]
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
    const mutationDefaults = getPutFilesFileIdWatermarkMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteFilesFileIdWatermarkMutationKey() {
  return ['files', '/files/{file_id}/watermark', 'DELETE'] as const
}

export function getDeleteFilesFileIdWatermarkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['watermark']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.files>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files>['watermark']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.files>['watermark']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.files>['watermark']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFilesFileIdWatermarkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files(params).watermark.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteFilesFileIdWatermark<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['watermark']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.files>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['watermark']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.files>['watermark']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.files>['watermark']['delete']>[1]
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
    const mutationDefaults = getDeleteFilesFileIdWatermarkMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFileRequestsFileRequestIdQueryKey(
  params: Parameters<typeof client.file_requests>[0],
) {
  return ['file_requests', '/file_requests/{file_request_id}', params] as const
}

export function getFileRequestsFileRequestIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.file_requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file_requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.file_requests>[0],
  options?: Parameters<ReturnType<typeof client.file_requests>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.file_requests>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFileRequestsFileRequestIdQueryKey>
  >({
    queryKey: getFileRequestsFileRequestIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .file_requests(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFileRequestsFileRequestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.file_requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file_requests>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.file_requests>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.file_requests>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFileRequestsFileRequestIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.file_requests>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFileRequestsFileRequestIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutFileRequestsFileRequestIdMutationKey() {
  return ['file_requests', '/file_requests/{file_request_id}', 'PUT'] as const
}

export function getPutFileRequestsFileRequestIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file_requests>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.file_requests>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.file_requests>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.file_requests>['put']>[0]
      options?: Parameters<ReturnType<typeof client.file_requests>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFileRequestsFileRequestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.file_requests(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutFileRequestsFileRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file_requests>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.file_requests>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.file_requests>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.file_requests>['put']>[0]
            options?: Parameters<ReturnType<typeof client.file_requests>['put']>[1]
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
    const mutationDefaults = getPutFileRequestsFileRequestIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteFileRequestsFileRequestIdMutationKey() {
  return ['file_requests', '/file_requests/{file_request_id}', 'DELETE'] as const
}

export function getDeleteFileRequestsFileRequestIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file_requests>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.file_requests>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.file_requests>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.file_requests>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.file_requests>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFileRequestsFileRequestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.file_requests(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteFileRequestsFileRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file_requests>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.file_requests>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.file_requests>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.file_requests>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.file_requests>['delete']>[1]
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
    const mutationDefaults = getDeleteFileRequestsFileRequestIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostFileRequestsFileRequestIdCopyMutationKey() {
  return ['file_requests', '/file_requests/{file_request_id}/copy', 'POST'] as const
}

export function getPostFileRequestsFileRequestIdCopyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file_requests>['copy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.file_requests>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.file_requests>['copy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.file_requests>['copy']['post']>[0]
      options?: Parameters<ReturnType<typeof client.file_requests>['copy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFileRequestsFileRequestIdCopyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.file_requests(params).copy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFileRequestsFileRequestIdCopy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file_requests>['copy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.file_requests>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.file_requests>['copy']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.file_requests>['copy']['post']>[0]
            options?: Parameters<ReturnType<typeof client.file_requests>['copy']['post']>[1]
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
    const mutationDefaults = getPostFileRequestsFileRequestIdCopyMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFoldersFolderIdQueryKey(
  params: Parameters<typeof client.folders>[0],
  options?: Parameters<ReturnType<typeof client.folders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['folders', '/folders/{folder_id}', params, keyArgs] as const
}

export function getFoldersFolderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.folders>[0],
  options?: Parameters<ReturnType<typeof client.folders>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFoldersFolderIdQueryKey>
  >({
    queryKey: getFoldersFolderIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .folders(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFoldersFolderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.folders>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFoldersFolderIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.folders>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFoldersFolderIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutFoldersFolderIdMutationKey() {
  return ['folders', '/folders/{folder_id}', 'PUT'] as const
}

export function getPutFoldersFolderIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.folders>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.folders>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.folders>['put']>[0]
      options?: Parameters<ReturnType<typeof client.folders>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFoldersFolderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.folders(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutFoldersFolderId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.folders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.folders>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.folders>['put']>[0]
            options?: Parameters<ReturnType<typeof client.folders>['put']>[1]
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
    const mutationDefaults = getPutFoldersFolderIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostFoldersFolderIdMutationKey() {
  return ['folders', '/folders/{folder_id}', 'POST'] as const
}

export function getPostFoldersFolderIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.folders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.folders>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.folders>['post']>[0]
      options?: Parameters<ReturnType<typeof client.folders>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFoldersFolderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.folders(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFoldersFolderId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.folders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.folders>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.folders>['post']>[0]
            options?: Parameters<ReturnType<typeof client.folders>['post']>[1]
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
    const mutationDefaults = getPostFoldersFolderIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteFoldersFolderIdMutationKey() {
  return ['folders', '/folders/{folder_id}', 'DELETE'] as const
}

export function getDeleteFoldersFolderIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.folders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.folders>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.folders>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.folders>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFoldersFolderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.folders(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteFoldersFolderId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.folders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.folders>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.folders>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.folders>['delete']>[1]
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
    const mutationDefaults = getDeleteFoldersFolderIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFoldersFolderIdAppItemAssociationsQueryKey(
  params: Parameters<typeof client.folders>[0],
  options?: Parameters<ReturnType<typeof client.folders>['app_item_associations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['folders', '/folders/{folder_id}/app_item_associations', params, keyArgs] as const
}

export function getFoldersFolderIdAppItemAssociationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.folders>['app_item_associations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['app_item_associations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.folders>[0],
  options?: Parameters<ReturnType<typeof client.folders>['app_item_associations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.folders>['app_item_associations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFoldersFolderIdAppItemAssociationsQueryKey>
  >({
    queryKey: getFoldersFolderIdAppItemAssociationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .folders(params)
        .app_item_associations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFoldersFolderIdAppItemAssociations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.folders>['app_item_associations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['app_item_associations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.folders>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.folders>['app_item_associations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFoldersFolderIdAppItemAssociationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.folders>['app_item_associations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFoldersFolderIdAppItemAssociationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFoldersFolderIdItemsQueryKey(
  params: Parameters<typeof client.folders>[0],
  options?: Parameters<ReturnType<typeof client.folders>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['folders', '/folders/{folder_id}/items', params, keyArgs] as const
}

export function getFoldersFolderIdItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.folders>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.folders>[0],
  options?: Parameters<ReturnType<typeof client.folders>['items']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.folders>['items']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFoldersFolderIdItemsQueryKey>
  >({
    queryKey: getFoldersFolderIdItemsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .folders(params)
        .items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFoldersFolderIdItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.folders>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['items']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.folders>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.folders>['items']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFoldersFolderIdItemsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.folders>['items']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFoldersFolderIdItemsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostFoldersMutationKey() {
  return ['folders', '/folders', 'POST'] as const
}

export function getPostFoldersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.folders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.folders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.folders.post>[0]
      options?: Parameters<typeof client.folders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFoldersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.folders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFolders<
  TError = Exclude<Awaited<ReturnType<typeof client.folders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.folders.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.folders.post>[0]
            options?: Parameters<typeof client.folders.post>[1]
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
    const mutationDefaults = getPostFoldersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostFoldersFolderIdCopyMutationKey() {
  return ['folders', '/folders/{folder_id}/copy', 'POST'] as const
}

export function getPostFoldersFolderIdCopyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['copy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.folders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.folders>['copy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.folders>['copy']['post']>[0]
      options?: Parameters<ReturnType<typeof client.folders>['copy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFoldersFolderIdCopyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.folders(params).copy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFoldersFolderIdCopy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['copy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.folders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.folders>['copy']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.folders>['copy']['post']>[0]
            options?: Parameters<ReturnType<typeof client.folders>['copy']['post']>[1]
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
    const mutationDefaults = getPostFoldersFolderIdCopyMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFoldersFolderIdCollaborationsQueryKey(
  params: Parameters<typeof client.folders>[0],
  options?: Parameters<ReturnType<typeof client.folders>['collaborations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['folders', '/folders/{folder_id}/collaborations', params, keyArgs] as const
}

export function getFoldersFolderIdCollaborationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.folders>['collaborations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['collaborations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.folders>[0],
  options?: Parameters<ReturnType<typeof client.folders>['collaborations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.folders>['collaborations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFoldersFolderIdCollaborationsQueryKey>
  >({
    queryKey: getFoldersFolderIdCollaborationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .folders(params)
        .collaborations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFoldersFolderIdCollaborations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.folders>['collaborations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['collaborations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.folders>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.folders>['collaborations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFoldersFolderIdCollaborationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.folders>['collaborations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFoldersFolderIdCollaborationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFoldersFolderIdTrashQueryKey(
  params: Parameters<typeof client.folders>[0],
  options?: Parameters<ReturnType<typeof client.folders>['trash']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['folders', '/folders/{folder_id}/trash', params, keyArgs] as const
}

export function getFoldersFolderIdTrashQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.folders>['trash']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['trash']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.folders>[0],
  options?: Parameters<ReturnType<typeof client.folders>['trash']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.folders>['trash']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFoldersFolderIdTrashQueryKey>
  >({
    queryKey: getFoldersFolderIdTrashQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .folders(params)
        .trash.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFoldersFolderIdTrash<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.folders>['trash']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['trash']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.folders>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.folders>['trash']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFoldersFolderIdTrashQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.folders>['trash']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFoldersFolderIdTrashQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteFoldersFolderIdTrashMutationKey() {
  return ['folders', '/folders/{folder_id}/trash', 'DELETE'] as const
}

export function getDeleteFoldersFolderIdTrashMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['trash']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.folders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.folders>['trash']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.folders>['trash']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.folders>['trash']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFoldersFolderIdTrashMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.folders(params).trash.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteFoldersFolderIdTrash<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['trash']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.folders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.folders>['trash']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.folders>['trash']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.folders>['trash']['delete']>[1]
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
    const mutationDefaults = getDeleteFoldersFolderIdTrashMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFoldersFolderIdMetadataQueryKey(
  params: Parameters<typeof client.folders>[0],
  options?: Parameters<ReturnType<typeof client.folders>['metadata']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['folders', '/folders/{folder_id}/metadata', params, keyArgs] as const
}

export function getFoldersFolderIdMetadataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.folders>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.folders>[0],
  options?: Parameters<ReturnType<typeof client.folders>['metadata']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.folders>['metadata']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFoldersFolderIdMetadataQueryKey>
  >({
    queryKey: getFoldersFolderIdMetadataQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .folders(params)
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFoldersFolderIdMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.folders>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['metadata']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.folders>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.folders>['metadata']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFoldersFolderIdMetadataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.folders>['metadata']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFoldersFolderIdMetadataQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoQueryKey(
  params: Parameters<typeof client.folders>[0],
) {
  return [
    'folders',
    '/folders/{folder_id}/metadata/enterprise/securityClassification-6VMVochwUWo',
    params,
  ] as const
}

export function getFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.folders
        >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      typeof client.folders
    >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoQueryKey>
  >({
    queryKey: getFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .folders(params)
        .metadata.enterprise['securityClassification-6VMVochwUWo'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function createFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWo<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.folders
        >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: () => Parameters<typeof client.folders>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          TError,
          TData,
          ReturnType<
            typeof getFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        typeof client.folders
      >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoQueryOptions<
        TData,
        TError
      >(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoMutationKey() {
  return [
    'folders',
    '/folders/{folder_id}/metadata/enterprise/securityClassification-6VMVochwUWo',
    'PUT',
  ] as const
}

export function getPutFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.folders>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .folders(params)
        .metadata.enterprise['securityClassification-6VMVochwUWo'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWo<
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
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.folders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getPutFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoMutationKey() {
  return [
    'folders',
    '/folders/{folder_id}/metadata/enterprise/securityClassification-6VMVochwUWo',
    'POST',
  ] as const
}

export function getPostFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.folders>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .folders(params)
        .metadata.enterprise['securityClassification-6VMVochwUWo'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWo<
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
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.folders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getPostFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoMutationKey() {
  return [
    'folders',
    '/folders/{folder_id}/metadata/enterprise/securityClassification-6VMVochwUWo',
    'DELETE',
  ] as const
}

export function getDeleteFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.folders>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .folders(params)
        .metadata.enterprise['securityClassification-6VMVochwUWo'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWo<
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
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.folders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getDeleteFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFoldersFolderIdMetadataScopeTemplateKeyQueryKey(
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

export function getFoldersFolderIdMetadataScopeTemplateKeyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['get']>
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFoldersFolderIdMetadataScopeTemplateKeyQueryKey>
  >({
    queryKey: getFoldersFolderIdMetadataScopeTemplateKeyQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .folders(params)
        .metadata(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFoldersFolderIdMetadataScopeTemplateKey<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.folders>[0],
  params2: () => Parameters<ReturnType<typeof client.folders>['metadata']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.folders>['metadata']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFoldersFolderIdMetadataScopeTemplateKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFoldersFolderIdMetadataScopeTemplateKeyQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutFoldersFolderIdMetadataScopeTemplateKeyMutationKey() {
  return ['folders', '/folders/{folder_id}/metadata/{scope}/{template_key}', 'PUT'] as const
}

export function getPutFoldersFolderIdMetadataScopeTemplateKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.folders>[0],
  params2: Parameters<ReturnType<typeof client.folders>['metadata']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.folders>['metadata']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFoldersFolderIdMetadataScopeTemplateKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .folders(params)
        .metadata(params2)(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutFoldersFolderIdMetadataScopeTemplateKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.folders>[0],
  params2: () => Parameters<ReturnType<typeof client.folders>['metadata']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.folders>['metadata']>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['put']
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
    const mutationDefaults = getPutFoldersFolderIdMetadataScopeTemplateKeyMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostFoldersFolderIdMetadataScopeTemplateKeyMutationKey() {
  return ['folders', '/folders/{folder_id}/metadata/{scope}/{template_key}', 'POST'] as const
}

export function getPostFoldersFolderIdMetadataScopeTemplateKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.folders>[0],
  params2: Parameters<ReturnType<typeof client.folders>['metadata']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.folders>['metadata']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFoldersFolderIdMetadataScopeTemplateKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .folders(params)
        .metadata(params2)(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFoldersFolderIdMetadataScopeTemplateKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.folders>[0],
  params2: () => Parameters<ReturnType<typeof client.folders>['metadata']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.folders>['metadata']>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['post']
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
    const mutationDefaults = getPostFoldersFolderIdMetadataScopeTemplateKeyMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteFoldersFolderIdMetadataScopeTemplateKeyMutationKey() {
  return ['folders', '/folders/{folder_id}/metadata/{scope}/{template_key}', 'DELETE'] as const
}

export function getDeleteFoldersFolderIdMetadataScopeTemplateKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.folders>[0],
  params2: Parameters<ReturnType<typeof client.folders>['metadata']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.folders>['metadata']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFoldersFolderIdMetadataScopeTemplateKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .folders(params)
        .metadata(params2)(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteFoldersFolderIdMetadataScopeTemplateKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.folders>[0],
  params2: () => Parameters<ReturnType<typeof client.folders>['metadata']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.folders>['metadata']>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['delete']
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
    const mutationDefaults = getDeleteFoldersFolderIdMetadataScopeTemplateKeyMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFoldersTrashItemsQueryKey(
  options?: Parameters<typeof client.folders.trash.items.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['folders', '/folders/trash/items', keyArgs] as const
}

export function getFoldersTrashItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.folders.trash.items.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.folders.trash.items.get>>['error'], null>,
>(options?: Parameters<typeof client.folders.trash.items.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.folders.trash.items.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFoldersTrashItemsQueryKey>
  >({
    queryKey: getFoldersTrashItemsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.folders.trash.items.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFoldersTrashItems<
  TData = Extract<
    Awaited<ReturnType<typeof client.folders.trash.items.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.folders.trash.items.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.folders.trash.items.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFoldersTrashItemsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.folders.trash.items.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFoldersTrashItemsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getFoldersFolderIdWatermarkQueryKey(params: Parameters<typeof client.folders>[0]) {
  return ['folders', '/folders/{folder_id}/watermark', params] as const
}

export function getFoldersFolderIdWatermarkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.folders>['watermark']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['watermark']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.folders>[0],
  options?: Parameters<ReturnType<typeof client.folders>['watermark']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.folders>['watermark']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFoldersFolderIdWatermarkQueryKey>
  >({
    queryKey: getFoldersFolderIdWatermarkQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .folders(params)
        .watermark.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFoldersFolderIdWatermark<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.folders>['watermark']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['watermark']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.folders>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.folders>['watermark']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFoldersFolderIdWatermarkQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.folders>['watermark']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFoldersFolderIdWatermarkQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutFoldersFolderIdWatermarkMutationKey() {
  return ['folders', '/folders/{folder_id}/watermark', 'PUT'] as const
}

export function getPutFoldersFolderIdWatermarkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['watermark']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.folders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.folders>['watermark']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.folders>['watermark']['put']>[0]
      options?: Parameters<ReturnType<typeof client.folders>['watermark']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFoldersFolderIdWatermarkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.folders(params).watermark.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutFoldersFolderIdWatermark<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['watermark']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.folders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.folders>['watermark']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.folders>['watermark']['put']>[0]
            options?: Parameters<ReturnType<typeof client.folders>['watermark']['put']>[1]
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
    const mutationDefaults = getPutFoldersFolderIdWatermarkMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteFoldersFolderIdWatermarkMutationKey() {
  return ['folders', '/folders/{folder_id}/watermark', 'DELETE'] as const
}

export function getDeleteFoldersFolderIdWatermarkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['watermark']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.folders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.folders>['watermark']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.folders>['watermark']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.folders>['watermark']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFoldersFolderIdWatermarkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.folders(params).watermark.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteFoldersFolderIdWatermark<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['watermark']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.folders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.folders>['watermark']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.folders>['watermark']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.folders>['watermark']['delete']>[1]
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
    const mutationDefaults = getDeleteFoldersFolderIdWatermarkMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFolderLocksQueryKey(options: Parameters<typeof client.folder_locks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['folder_locks', '/folder_locks', keyArgs] as const
}

export function getFolderLocksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.folder_locks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.folder_locks.get>>['error'], null>,
>(options: Parameters<typeof client.folder_locks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.folder_locks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFolderLocksQueryKey>
  >({
    queryKey: getFolderLocksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.folder_locks.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFolderLocks<
  TData = Extract<Awaited<ReturnType<typeof client.folder_locks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.folder_locks.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.folder_locks.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getFolderLocksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.folder_locks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getFolderLocksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostFolderLocksMutationKey() {
  return ['folder_locks', '/folder_locks', 'POST'] as const
}

export function getPostFolderLocksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.folder_locks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.folder_locks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.folder_locks.post>[0]
      options?: Parameters<typeof client.folder_locks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFolderLocksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.folder_locks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFolderLocks<
  TError = Exclude<Awaited<ReturnType<typeof client.folder_locks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.folder_locks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.folder_locks.post>[0]
            options?: Parameters<typeof client.folder_locks.post>[1]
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
    const mutationDefaults = getPostFolderLocksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteFolderLocksFolderLockIdMutationKey() {
  return ['folder_locks', '/folder_locks/{folder_lock_id}', 'DELETE'] as const
}

export function getDeleteFolderLocksFolderLockIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folder_locks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.folder_locks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.folder_locks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.folder_locks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.folder_locks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFolderLocksFolderLockIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.folder_locks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteFolderLocksFolderLockId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folder_locks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.folder_locks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.folder_locks>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.folder_locks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.folder_locks>['delete']>[1]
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
    const mutationDefaults = getDeleteFolderLocksFolderLockIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMetadataTemplatesQueryKey(
  options: Parameters<typeof client.metadata_templates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metadata_templates', '/metadata_templates', keyArgs] as const
}

export function getMetadataTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.metadata_templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metadata_templates.get>>['error'], null>,
>(options: Parameters<typeof client.metadata_templates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.metadata_templates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMetadataTemplatesQueryKey>
  >({
    queryKey: getMetadataTemplatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metadata_templates.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMetadataTemplates<
  TData = Extract<
    Awaited<ReturnType<typeof client.metadata_templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metadata_templates.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.metadata_templates.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetadataTemplatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.metadata_templates.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMetadataTemplatesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaQueryKey() {
  return [
    'metadata_templates',
    '/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema',
  ] as const
}

export function getMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema']['get']
      >
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaQueryKey>
  >({
    queryKey: getMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metadata_templates.enterprise[
        'securityClassification-6VMVochwUWo'
      ].schema.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchema<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema']['get']
      >
    >['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaQueryOptions<
        TData,
        TError
      >(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaAddMutationKey() {
  return [
    'metadata_templates',
    '/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema#add',
    'PUT',
  ] as const
}

export function getPutMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaAddMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema#add']['put']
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
          (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema#add']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema#add']['put']
      >[0]
      options?: Parameters<
        (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema#add']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.metadata_templates.enterprise[
        'securityClassification-6VMVochwUWo'
      ]['schema#add'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaAdd<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema#add']['put']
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
                (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema#add']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema#add']['put']
            >[0]
            options?: Parameters<
              (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema#add']['put']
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
      getPutMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaAddMutationOptions<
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

export function getPutMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaUpdateMutationKey() {
  return [
    'metadata_templates',
    '/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema#update',
    'PUT',
  ] as const
}

export function getPutMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaUpdateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema#update']['put']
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
          (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema#update']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema#update']['put']
      >[0]
      options?: Parameters<
        (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema#update']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.metadata_templates.enterprise[
        'securityClassification-6VMVochwUWo'
      ]['schema#update'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema#update']['put']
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
                (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema#update']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema#update']['put']
            >[0]
            options?: Parameters<
              (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema#update']['put']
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
      getPutMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaUpdateMutationOptions<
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

export function getMetadataTemplatesScopeTemplateKeySchemaQueryKey(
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

export function getMetadataTemplatesScopeTemplateKeySchemaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata_templates>[0],
  params2: Parameters<ReturnType<typeof client.metadata_templates>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetadataTemplatesScopeTemplateKeySchemaQueryKey>
  >({
    queryKey: getMetadataTemplatesScopeTemplateKeySchemaQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .metadata_templates(params)(params2)
        .schema.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMetadataTemplatesScopeTemplateKeySchema<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.metadata_templates>[0],
  params2: () => Parameters<ReturnType<typeof client.metadata_templates>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetadataTemplatesScopeTemplateKeySchemaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMetadataTemplatesScopeTemplateKeySchemaQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutMetadataTemplatesScopeTemplateKeySchemaMutationKey() {
  return ['metadata_templates', '/metadata_templates/{scope}/{template_key}/schema', 'PUT'] as const
}

export function getPutMetadataTemplatesScopeTemplateKeySchemaMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.metadata_templates>[0],
  params2: Parameters<ReturnType<typeof client.metadata_templates>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMetadataTemplatesScopeTemplateKeySchemaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .metadata_templates(params)(params2)
        .schema.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutMetadataTemplatesScopeTemplateKeySchema<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.metadata_templates>[0],
  params2: () => Parameters<ReturnType<typeof client.metadata_templates>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['put']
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
    const mutationDefaults = getPutMetadataTemplatesScopeTemplateKeySchemaMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteMetadataTemplatesScopeTemplateKeySchemaMutationKey() {
  return [
    'metadata_templates',
    '/metadata_templates/{scope}/{template_key}/schema',
    'DELETE',
  ] as const
}

export function getDeleteMetadataTemplatesScopeTemplateKeySchemaMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.metadata_templates>[0],
  params2: Parameters<ReturnType<typeof client.metadata_templates>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMetadataTemplatesScopeTemplateKeySchemaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .metadata_templates(params)(params2)
        .schema.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteMetadataTemplatesScopeTemplateKeySchema<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.metadata_templates>[0],
  params2: () => Parameters<ReturnType<typeof client.metadata_templates>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['delete']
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
    const mutationDefaults = getDeleteMetadataTemplatesScopeTemplateKeySchemaMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMetadataTemplatesTemplateIdQueryKey(
  params: Parameters<typeof client.metadata_templates>[0],
) {
  return ['metadata_templates', '/metadata_templates/{template_id}', params] as const
}

export function getMetadataTemplatesTemplateIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metadata_templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata_templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata_templates>[0],
  options?: Parameters<ReturnType<typeof client.metadata_templates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.metadata_templates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetadataTemplatesTemplateIdQueryKey>
  >({
    queryKey: getMetadataTemplatesTemplateIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .metadata_templates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMetadataTemplatesTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metadata_templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata_templates>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.metadata_templates>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.metadata_templates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetadataTemplatesTemplateIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.metadata_templates>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMetadataTemplatesTemplateIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getMetadataTemplatesGlobalQueryKey(
  options?: Parameters<typeof client.metadata_templates.global.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metadata_templates', '/metadata_templates/global', keyArgs] as const
}

export function getMetadataTemplatesGlobalQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.metadata_templates.global.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metadata_templates.global.get>>['error'], null>,
>(options?: Parameters<typeof client.metadata_templates.global.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.metadata_templates.global.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetadataTemplatesGlobalQueryKey>
  >({
    queryKey: getMetadataTemplatesGlobalQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metadata_templates.global.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMetadataTemplatesGlobal<
  TData = Extract<
    Awaited<ReturnType<typeof client.metadata_templates.global.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metadata_templates.global.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.metadata_templates.global.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetadataTemplatesGlobalQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metadata_templates.global.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMetadataTemplatesGlobalQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMetadataTemplatesEnterpriseQueryKey(
  options?: Parameters<typeof client.metadata_templates.enterprise.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metadata_templates', '/metadata_templates/enterprise', keyArgs] as const
}

export function getMetadataTemplatesEnterpriseQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.metadata_templates.enterprise.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.metadata_templates.enterprise.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.metadata_templates.enterprise.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.metadata_templates.enterprise.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetadataTemplatesEnterpriseQueryKey>
  >({
    queryKey: getMetadataTemplatesEnterpriseQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metadata_templates.enterprise.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMetadataTemplatesEnterprise<
  TData = Extract<
    Awaited<ReturnType<typeof client.metadata_templates.enterprise.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.metadata_templates.enterprise.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.metadata_templates.enterprise.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetadataTemplatesEnterpriseQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metadata_templates.enterprise.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMetadataTemplatesEnterpriseQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostMetadataTemplatesSchemaMutationKey() {
  return ['metadata_templates', '/metadata_templates/schema', 'POST'] as const
}

export function getPostMetadataTemplatesSchemaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.metadata_templates.schema.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.metadata_templates.schema.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.metadata_templates.schema.post>[0]
      options?: Parameters<typeof client.metadata_templates.schema.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMetadataTemplatesSchemaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.metadata_templates.schema.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMetadataTemplatesSchema<
  TError = Exclude<
    Awaited<ReturnType<typeof client.metadata_templates.schema.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.metadata_templates.schema.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.metadata_templates.schema.post>[0]
            options?: Parameters<typeof client.metadata_templates.schema.post>[1]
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
    const mutationDefaults = getPostMetadataTemplatesSchemaMutationOptions<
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

export function getPostMetadataTemplatesSchemaClassificationsMutationKey() {
  return ['metadata_templates', '/metadata_templates/schema#classifications', 'POST'] as const
}

export function getPostMetadataTemplatesSchemaClassificationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.metadata_templates)['schema#classifications']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.metadata_templates)['schema#classifications']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.metadata_templates)['schema#classifications']['post']>[0]
      options?: Parameters<(typeof client.metadata_templates)['schema#classifications']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMetadataTemplatesSchemaClassificationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.metadata_templates['schema#classifications'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostMetadataTemplatesSchemaClassifications<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.metadata_templates)['schema#classifications']['post']>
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
              ReturnType<(typeof client.metadata_templates)['schema#classifications']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.metadata_templates)['schema#classifications']['post']
            >[0]
            options?: Parameters<
              (typeof client.metadata_templates)['schema#classifications']['post']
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
    const mutationDefaults = getPostMetadataTemplatesSchemaClassificationsMutationOptions<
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

export function getMetadataCascadePoliciesQueryKey(
  options: Parameters<typeof client.metadata_cascade_policies.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metadata_cascade_policies', '/metadata_cascade_policies', keyArgs] as const
}

export function getMetadataCascadePoliciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.metadata_cascade_policies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metadata_cascade_policies.get>>['error'], null>,
>(options: Parameters<typeof client.metadata_cascade_policies.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.metadata_cascade_policies.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetadataCascadePoliciesQueryKey>
  >({
    queryKey: getMetadataCascadePoliciesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metadata_cascade_policies.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMetadataCascadePolicies<
  TData = Extract<
    Awaited<ReturnType<typeof client.metadata_cascade_policies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metadata_cascade_policies.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.metadata_cascade_policies.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetadataCascadePoliciesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.metadata_cascade_policies.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMetadataCascadePoliciesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostMetadataCascadePoliciesMutationKey() {
  return ['metadata_cascade_policies', '/metadata_cascade_policies', 'POST'] as const
}

export function getPostMetadataCascadePoliciesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.metadata_cascade_policies.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.metadata_cascade_policies.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.metadata_cascade_policies.post>[0]
      options?: Parameters<typeof client.metadata_cascade_policies.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMetadataCascadePoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.metadata_cascade_policies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMetadataCascadePolicies<
  TError = Exclude<
    Awaited<ReturnType<typeof client.metadata_cascade_policies.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.metadata_cascade_policies.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.metadata_cascade_policies.post>[0]
            options?: Parameters<typeof client.metadata_cascade_policies.post>[1]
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
    const mutationDefaults = getPostMetadataCascadePoliciesMutationOptions<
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

export function getMetadataCascadePoliciesMetadataCascadePolicyIdQueryKey(
  params: Parameters<typeof client.metadata_cascade_policies>[0],
) {
  return [
    'metadata_cascade_policies',
    '/metadata_cascade_policies/{metadata_cascade_policy_id}',
    params,
  ] as const
}

export function getMetadataCascadePoliciesMetadataCascadePolicyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metadata_cascade_policies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata_cascade_policies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata_cascade_policies>[0],
  options?: Parameters<ReturnType<typeof client.metadata_cascade_policies>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.metadata_cascade_policies>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetadataCascadePoliciesMetadataCascadePolicyIdQueryKey>
  >({
    queryKey: getMetadataCascadePoliciesMetadataCascadePolicyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .metadata_cascade_policies(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMetadataCascadePoliciesMetadataCascadePolicyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metadata_cascade_policies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata_cascade_policies>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.metadata_cascade_policies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.metadata_cascade_policies>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetadataCascadePoliciesMetadataCascadePolicyIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.metadata_cascade_policies>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMetadataCascadePoliciesMetadataCascadePolicyIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteMetadataCascadePoliciesMetadataCascadePolicyIdMutationKey() {
  return [
    'metadata_cascade_policies',
    '/metadata_cascade_policies/{metadata_cascade_policy_id}',
    'DELETE',
  ] as const
}

export function getDeleteMetadataCascadePoliciesMetadataCascadePolicyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata_cascade_policies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.metadata_cascade_policies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.metadata_cascade_policies>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.metadata_cascade_policies>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.metadata_cascade_policies>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMetadataCascadePoliciesMetadataCascadePolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.metadata_cascade_policies(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteMetadataCascadePoliciesMetadataCascadePolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata_cascade_policies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.metadata_cascade_policies>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.metadata_cascade_policies>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.metadata_cascade_policies>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.metadata_cascade_policies>['delete']>[1]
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
    const mutationDefaults = getDeleteMetadataCascadePoliciesMetadataCascadePolicyIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostMetadataCascadePoliciesMetadataCascadePolicyIdApplyMutationKey() {
  return [
    'metadata_cascade_policies',
    '/metadata_cascade_policies/{metadata_cascade_policy_id}/apply',
    'POST',
  ] as const
}

export function getPostMetadataCascadePoliciesMetadataCascadePolicyIdApplyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.metadata_cascade_policies>['apply']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.metadata_cascade_policies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.metadata_cascade_policies>['apply']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.metadata_cascade_policies>['apply']['post']>[0]
      options?: Parameters<ReturnType<typeof client.metadata_cascade_policies>['apply']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMetadataCascadePoliciesMetadataCascadePolicyIdApplyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .metadata_cascade_policies(params)
        .apply.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMetadataCascadePoliciesMetadataCascadePolicyIdApply<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.metadata_cascade_policies>['apply']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.metadata_cascade_policies>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.metadata_cascade_policies>['apply']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.metadata_cascade_policies>['apply']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.metadata_cascade_policies>['apply']['post']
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
      getPostMetadataCascadePoliciesMetadataCascadePolicyIdApplyMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostMetadataQueriesExecuteReadMutationKey() {
  return ['metadata_queries', '/metadata_queries/execute_read', 'POST'] as const
}

export function getPostMetadataQueriesExecuteReadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.metadata_queries.execute_read.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.metadata_queries.execute_read.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.metadata_queries.execute_read.post>[0]
      options?: Parameters<typeof client.metadata_queries.execute_read.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMetadataQueriesExecuteReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.metadata_queries.execute_read.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMetadataQueriesExecuteRead<
  TError = Exclude<
    Awaited<ReturnType<typeof client.metadata_queries.execute_read.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.metadata_queries.execute_read.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.metadata_queries.execute_read.post>[0]
            options?: Parameters<typeof client.metadata_queries.execute_read.post>[1]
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
    const mutationDefaults = getPostMetadataQueriesExecuteReadMutationOptions<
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

export function getCommentsCommentIdQueryKey(
  params: Parameters<typeof client.comments>[0],
  options?: Parameters<ReturnType<typeof client.comments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['comments', '/comments/{comment_id}', params, keyArgs] as const
}

export function getCommentsCommentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.comments>[0],
  options?: Parameters<ReturnType<typeof client.comments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommentsCommentIdQueryKey>
  >({
    queryKey: getCommentsCommentIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .comments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCommentsCommentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.comments>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCommentsCommentIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.comments>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCommentsCommentIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutCommentsCommentIdMutationKey() {
  return ['comments', '/comments/{comment_id}', 'PUT'] as const
}

export function getPutCommentsCommentIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.comments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.comments>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.comments>['put']>[0]
      options?: Parameters<ReturnType<typeof client.comments>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCommentsCommentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.comments(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutCommentsCommentId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.comments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.comments>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.comments>['put']>[0]
            options?: Parameters<ReturnType<typeof client.comments>['put']>[1]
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
    const mutationDefaults = getPutCommentsCommentIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteCommentsCommentIdMutationKey() {
  return ['comments', '/comments/{comment_id}', 'DELETE'] as const
}

export function getDeleteCommentsCommentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.comments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.comments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.comments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.comments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCommentsCommentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.comments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteCommentsCommentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.comments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.comments>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.comments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.comments>['delete']>[1]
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
    const mutationDefaults = getDeleteCommentsCommentIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCommentsMutationKey() {
  return ['comments', '/comments', 'POST'] as const
}

export function getPostCommentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.comments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.comments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.comments.post>[0]
      options?: Parameters<typeof client.comments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostComments<
  TError = Exclude<Awaited<ReturnType<typeof client.comments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.comments.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.comments.post>[0]
            options?: Parameters<typeof client.comments.post>[1]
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
    const mutationDefaults = getPostCommentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCollaborationsCollaborationIdQueryKey(
  params: Parameters<typeof client.collaborations>[0],
  options?: Parameters<ReturnType<typeof client.collaborations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['collaborations', '/collaborations/{collaboration_id}', params, keyArgs] as const
}

export function getCollaborationsCollaborationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collaborations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collaborations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collaborations>[0],
  options?: Parameters<ReturnType<typeof client.collaborations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collaborations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollaborationsCollaborationIdQueryKey>
  >({
    queryKey: getCollaborationsCollaborationIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collaborations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCollaborationsCollaborationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collaborations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collaborations>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.collaborations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collaborations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCollaborationsCollaborationIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collaborations>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollaborationsCollaborationIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutCollaborationsCollaborationIdMutationKey() {
  return ['collaborations', '/collaborations/{collaboration_id}', 'PUT'] as const
}

export function getPutCollaborationsCollaborationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collaborations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.collaborations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collaborations>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.collaborations>['put']>[0]
      options?: Parameters<ReturnType<typeof client.collaborations>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCollaborationsCollaborationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collaborations(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutCollaborationsCollaborationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collaborations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.collaborations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collaborations>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.collaborations>['put']>[0]
            options?: Parameters<ReturnType<typeof client.collaborations>['put']>[1]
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
    const mutationDefaults = getPutCollaborationsCollaborationIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteCollaborationsCollaborationIdMutationKey() {
  return ['collaborations', '/collaborations/{collaboration_id}', 'DELETE'] as const
}

export function getDeleteCollaborationsCollaborationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collaborations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.collaborations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collaborations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.collaborations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.collaborations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCollaborationsCollaborationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collaborations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteCollaborationsCollaborationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collaborations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.collaborations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collaborations>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.collaborations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.collaborations>['delete']>[1]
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
    const mutationDefaults = getDeleteCollaborationsCollaborationIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCollaborationsQueryKey(
  options: Parameters<typeof client.collaborations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['collaborations', '/collaborations', keyArgs] as const
}

export function getCollaborationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.collaborations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.collaborations.get>>['error'], null>,
>(options: Parameters<typeof client.collaborations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.collaborations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCollaborationsQueryKey>
  >({
    queryKey: getCollaborationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.collaborations.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCollaborations<
  TData = Extract<Awaited<ReturnType<typeof client.collaborations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.collaborations.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.collaborations.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCollaborationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.collaborations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCollaborationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostCollaborationsMutationKey() {
  return ['collaborations', '/collaborations', 'POST'] as const
}

export function getPostCollaborationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.collaborations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.collaborations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.collaborations.post>[0]
      options?: Parameters<typeof client.collaborations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollaborationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collaborations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCollaborations<
  TError = Exclude<Awaited<ReturnType<typeof client.collaborations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.collaborations.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.collaborations.post>[0]
            options?: Parameters<typeof client.collaborations.post>[1]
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
    const mutationDefaults = getPostCollaborationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSearchQueryKey(options?: Parameters<typeof client.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search', keyArgs] as const
}

export function getSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(options?: Parameters<typeof client.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchQueryKey>
  >({
    queryKey: getSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSearch<
  TData = Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostTasksMutationKey() {
  return ['tasks', '/tasks', 'POST'] as const
}

export function getPostTasksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tasks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tasks.post>[0]
      options?: Parameters<typeof client.tasks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTasks<
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tasks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tasks.post>[0]
            options?: Parameters<typeof client.tasks.post>[1]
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
    const mutationDefaults = getPostTasksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTasksTaskIdQueryKey(params: Parameters<typeof client.tasks>[0]) {
  return ['tasks', '/tasks/{task_id}', params] as const
}

export function getTasksTaskIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTasksTaskIdQueryKey>
  >({
    queryKey: getTasksTaskIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tasks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTasksTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.tasks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTasksTaskIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTasksTaskIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutTasksTaskIdMutationKey() {
  return ['tasks', '/tasks/{task_id}', 'PUT'] as const
}

export function getPutTasksTaskIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tasks>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['put']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTasksTaskIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutTasksTaskId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tasks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tasks>['put']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['put']>[1]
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
    const mutationDefaults = getPutTasksTaskIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteTasksTaskIdMutationKey() {
  return ['tasks', '/tasks/{task_id}', 'DELETE'] as const
}

export function getDeleteTasksTaskIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tasks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTasksTaskIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTasksTaskId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tasks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.tasks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['delete']>[1]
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
    const mutationDefaults = getDeleteTasksTaskIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTasksTaskIdAssignmentsQueryKey(params: Parameters<typeof client.tasks>[0]) {
  return ['tasks', '/tasks/{task_id}/assignments', params] as const
}

export function getTasksTaskIdAssignmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['assignments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['assignments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['assignments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['assignments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTasksTaskIdAssignmentsQueryKey>
  >({
    queryKey: getTasksTaskIdAssignmentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tasks(params)
        .assignments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTasksTaskIdAssignments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['assignments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['assignments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tasks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['assignments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTasksTaskIdAssignmentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['assignments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTasksTaskIdAssignmentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostTaskAssignmentsMutationKey() {
  return ['task_assignments', '/task_assignments', 'POST'] as const
}

export function getPostTaskAssignmentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.task_assignments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.task_assignments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.task_assignments.post>[0]
      options?: Parameters<typeof client.task_assignments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTaskAssignmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.task_assignments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTaskAssignments<
  TError = Exclude<Awaited<ReturnType<typeof client.task_assignments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.task_assignments.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.task_assignments.post>[0]
            options?: Parameters<typeof client.task_assignments.post>[1]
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
    const mutationDefaults = getPostTaskAssignmentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTaskAssignmentsTaskAssignmentIdQueryKey(
  params: Parameters<typeof client.task_assignments>[0],
) {
  return ['task_assignments', '/task_assignments/{task_assignment_id}', params] as const
}

export function getTaskAssignmentsTaskAssignmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.task_assignments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_assignments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.task_assignments>[0],
  options?: Parameters<ReturnType<typeof client.task_assignments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.task_assignments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTaskAssignmentsTaskAssignmentIdQueryKey>
  >({
    queryKey: getTaskAssignmentsTaskAssignmentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .task_assignments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTaskAssignmentsTaskAssignmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.task_assignments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_assignments>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.task_assignments>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.task_assignments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTaskAssignmentsTaskAssignmentIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.task_assignments>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTaskAssignmentsTaskAssignmentIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutTaskAssignmentsTaskAssignmentIdMutationKey() {
  return ['task_assignments', '/task_assignments/{task_assignment_id}', 'PUT'] as const
}

export function getPutTaskAssignmentsTaskAssignmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_assignments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.task_assignments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.task_assignments>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.task_assignments>['put']>[0]
      options?: Parameters<ReturnType<typeof client.task_assignments>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTaskAssignmentsTaskAssignmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.task_assignments(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutTaskAssignmentsTaskAssignmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_assignments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.task_assignments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.task_assignments>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.task_assignments>['put']>[0]
            options?: Parameters<ReturnType<typeof client.task_assignments>['put']>[1]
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
    const mutationDefaults = getPutTaskAssignmentsTaskAssignmentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteTaskAssignmentsTaskAssignmentIdMutationKey() {
  return ['task_assignments', '/task_assignments/{task_assignment_id}', 'DELETE'] as const
}

export function getDeleteTaskAssignmentsTaskAssignmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_assignments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.task_assignments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.task_assignments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.task_assignments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.task_assignments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTaskAssignmentsTaskAssignmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.task_assignments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTaskAssignmentsTaskAssignmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_assignments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.task_assignments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.task_assignments>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.task_assignments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.task_assignments>['delete']>[1]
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
    const mutationDefaults = getDeleteTaskAssignmentsTaskAssignmentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSharedItemsQueryKey(options: Parameters<typeof client.shared_items.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shared_items', '/shared_items', keyArgs] as const
}

export function getSharedItemsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.shared_items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shared_items.get>>['error'], null>,
>(options: Parameters<typeof client.shared_items.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.shared_items.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSharedItemsQueryKey>
  >({
    queryKey: getSharedItemsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.shared_items.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSharedItems<
  TData = Extract<Awaited<ReturnType<typeof client.shared_items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shared_items.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.shared_items.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSharedItemsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shared_items.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSharedItemsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSharedItemsFoldersQueryKey(
  options: Parameters<(typeof client)['shared_items#folders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shared_items#folders', '/shared_items#folders', keyArgs] as const
}

export function getSharedItemsFoldersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['shared_items#folders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['shared_items#folders']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['shared_items#folders']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['shared_items#folders']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSharedItemsFoldersQueryKey>
  >({
    queryKey: getSharedItemsFoldersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['shared_items#folders'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSharedItemsFolders<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['shared_items#folders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['shared_items#folders']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['shared_items#folders']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSharedItemsFoldersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['shared_items#folders']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSharedItemsFoldersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostWebLinksMutationKey() {
  return ['web_links', '/web_links', 'POST'] as const
}

export function getPostWebLinksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.web_links.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.web_links.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.web_links.post>[0]
      options?: Parameters<typeof client.web_links.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebLinksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.web_links.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWebLinks<
  TError = Exclude<Awaited<ReturnType<typeof client.web_links.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.web_links.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.web_links.post>[0]
            options?: Parameters<typeof client.web_links.post>[1]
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
    const mutationDefaults = getPostWebLinksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getWebLinksWebLinkIdQueryKey(params: Parameters<typeof client.web_links>[0]) {
  return ['web_links', '/web_links/{web_link_id}', params] as const
}

export function getWebLinksWebLinkIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.web_links>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.web_links>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.web_links>[0],
  options?: Parameters<ReturnType<typeof client.web_links>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.web_links>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebLinksWebLinkIdQueryKey>
  >({
    queryKey: getWebLinksWebLinkIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .web_links(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createWebLinksWebLinkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.web_links>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.web_links>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.web_links>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.web_links>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWebLinksWebLinkIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.web_links>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWebLinksWebLinkIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutWebLinksWebLinkIdMutationKey() {
  return ['web_links', '/web_links/{web_link_id}', 'PUT'] as const
}

export function getPutWebLinksWebLinkIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.web_links>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.web_links>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.web_links>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.web_links>['put']>[0]
      options?: Parameters<ReturnType<typeof client.web_links>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWebLinksWebLinkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.web_links(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutWebLinksWebLinkId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.web_links>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.web_links>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.web_links>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.web_links>['put']>[0]
            options?: Parameters<ReturnType<typeof client.web_links>['put']>[1]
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
    const mutationDefaults = getPutWebLinksWebLinkIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostWebLinksWebLinkIdMutationKey() {
  return ['web_links', '/web_links/{web_link_id}', 'POST'] as const
}

export function getPostWebLinksWebLinkIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.web_links>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.web_links>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.web_links>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.web_links>['post']>[0]
      options?: Parameters<ReturnType<typeof client.web_links>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebLinksWebLinkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.web_links(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWebLinksWebLinkId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.web_links>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.web_links>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.web_links>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.web_links>['post']>[0]
            options?: Parameters<ReturnType<typeof client.web_links>['post']>[1]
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
    const mutationDefaults = getPostWebLinksWebLinkIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteWebLinksWebLinkIdMutationKey() {
  return ['web_links', '/web_links/{web_link_id}', 'DELETE'] as const
}

export function getDeleteWebLinksWebLinkIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.web_links>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.web_links>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.web_links>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.web_links>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.web_links>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebLinksWebLinkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.web_links(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteWebLinksWebLinkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.web_links>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.web_links>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.web_links>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.web_links>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.web_links>['delete']>[1]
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
    const mutationDefaults = getDeleteWebLinksWebLinkIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getWebLinksWebLinkIdTrashQueryKey(
  params: Parameters<typeof client.web_links>[0],
  options?: Parameters<ReturnType<typeof client.web_links>['trash']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['web_links', '/web_links/{web_link_id}/trash', params, keyArgs] as const
}

export function getWebLinksWebLinkIdTrashQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.web_links>['trash']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.web_links>['trash']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.web_links>[0],
  options?: Parameters<ReturnType<typeof client.web_links>['trash']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.web_links>['trash']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebLinksWebLinkIdTrashQueryKey>
  >({
    queryKey: getWebLinksWebLinkIdTrashQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .web_links(params)
        .trash.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createWebLinksWebLinkIdTrash<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.web_links>['trash']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.web_links>['trash']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.web_links>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.web_links>['trash']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWebLinksWebLinkIdTrashQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.web_links>['trash']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWebLinksWebLinkIdTrashQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteWebLinksWebLinkIdTrashMutationKey() {
  return ['web_links', '/web_links/{web_link_id}/trash', 'DELETE'] as const
}

export function getDeleteWebLinksWebLinkIdTrashMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.web_links>['trash']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.web_links>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.web_links>['trash']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.web_links>['trash']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.web_links>['trash']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebLinksWebLinkIdTrashMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.web_links(params).trash.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteWebLinksWebLinkIdTrash<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.web_links>['trash']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.web_links>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.web_links>['trash']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.web_links>['trash']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.web_links>['trash']['delete']>[1]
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
    const mutationDefaults = getDeleteWebLinksWebLinkIdTrashMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSharedItemsWebLinksQueryKey(
  options: Parameters<(typeof client)['shared_items#web_links']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shared_items#web_links', '/shared_items#web_links', keyArgs] as const
}

export function getSharedItemsWebLinksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['shared_items#web_links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['shared_items#web_links']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['shared_items#web_links']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['shared_items#web_links']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSharedItemsWebLinksQueryKey>
  >({
    queryKey: getSharedItemsWebLinksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['shared_items#web_links'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSharedItemsWebLinks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['shared_items#web_links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['shared_items#web_links']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['shared_items#web_links']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSharedItemsWebLinksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['shared_items#web_links']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSharedItemsWebLinksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSharedItemsAppItemsQueryKey() {
  return ['shared_items#app_items', '/shared_items#app_items'] as const
}

export function getSharedItemsAppItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['shared_items#app_items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['shared_items#app_items']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['shared_items#app_items']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['shared_items#app_items']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSharedItemsAppItemsQueryKey>
  >({
    queryKey: getSharedItemsAppItemsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['shared_items#app_items'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSharedItemsAppItems<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['shared_items#app_items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['shared_items#app_items']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['shared_items#app_items']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSharedItemsAppItemsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['shared_items#app_items']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSharedItemsAppItemsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getUsersQueryKey(options?: Parameters<typeof client.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users', keyArgs] as const
}

export function getUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options?: Parameters<typeof client.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersQueryKey>
  >({
    queryKey: getUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostUsersMutationKey() {
  return ['users', '/users', 'POST'] as const
}

export function getPostUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.post>[0]
      options?: Parameters<typeof client.users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.users.post>[0]
            options?: Parameters<typeof client.users.post>[1]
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
    const mutationDefaults = getPostUsersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersMeQueryKey(options?: Parameters<typeof client.users.me.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/me', keyArgs] as const
}

export function getUsersMeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.get>>['error'], null>,
>(options?: Parameters<typeof client.users.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersMeQueryKey>
  >({
    queryKey: getUsersMeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUsersMe<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUsersMeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersMeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostUsersTerminateSessionsMutationKey() {
  return ['users', '/users/terminate_sessions', 'POST'] as const
}

export function getPostUsersTerminateSessionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.terminate_sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.users.terminate_sessions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.users.terminate_sessions.post>[0]
      options?: Parameters<typeof client.users.terminate_sessions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersTerminateSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.terminate_sessions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersTerminateSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.terminate_sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.users.terminate_sessions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.users.terminate_sessions.post>[0]
            options?: Parameters<typeof client.users.terminate_sessions.post>[1]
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
    const mutationDefaults = getPostUsersTerminateSessionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersUserIdQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_id}', params, keyArgs] as const
}

export function getUsersUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdQueryKey>
  >({
    queryKey: getUsersUserIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersUserIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutUsersUserIdMutationKey() {
  return ['users', '/users/{user_id}', 'PUT'] as const
}

export function getPutUsersUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['put']>[0]
      options?: Parameters<ReturnType<typeof client.users>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.users>['put']>[0]
            options?: Parameters<ReturnType<typeof client.users>['put']>[1]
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
    const mutationDefaults = getPutUsersUserIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteUsersUserIdMutationKey() {
  return ['users', '/users/{user_id}', 'DELETE'] as const
}

export function getDeleteUsersUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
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
    const mutationDefaults = getDeleteUsersUserIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersUserIdAvatarQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{user_id}/avatar', params] as const
}

export function getUsersUserIdAvatarQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['avatar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['avatar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['avatar']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['avatar']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdAvatarQueryKey>
  >({
    queryKey: getUsersUserIdAvatarQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .avatar.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdAvatar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['avatar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['avatar']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['avatar']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdAvatarQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['avatar']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersUserIdAvatarQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostUsersUserIdAvatarMutationKey() {
  return ['users', '/users/{user_id}/avatar', 'POST'] as const
}

export function getPostUsersUserIdAvatarMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['avatar']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['avatar']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['avatar']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['avatar']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdAvatarMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).avatar.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersUserIdAvatar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['avatar']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['avatar']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.users>['avatar']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['avatar']['post']>[1]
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
    const mutationDefaults = getPostUsersUserIdAvatarMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteUsersUserIdAvatarMutationKey() {
  return ['users', '/users/{user_id}/avatar', 'DELETE'] as const
}

export function getDeleteUsersUserIdAvatarMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['avatar']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['avatar']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['avatar']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.users>['avatar']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdAvatarMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).avatar.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUsersUserIdAvatar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['avatar']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['avatar']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.users>['avatar']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.users>['avatar']['delete']>[1]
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
    const mutationDefaults = getDeleteUsersUserIdAvatarMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutUsersUserIdFolders0MutationKey() {
  return ['users', '/users/{user_id}/folders/0', 'PUT'] as const
}

export function getPutUsersUserIdFolders0MutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['folders']['0']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['folders']['0']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['folders']['0']['put']>[0]
      options?: Parameters<ReturnType<typeof client.users>['folders']['0']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersUserIdFolders0MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).folders['0'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutUsersUserIdFolders0<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['folders']['0']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['folders']['0']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.users>['folders']['0']['put']>[0]
            options?: Parameters<ReturnType<typeof client.users>['folders']['0']['put']>[1]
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
    const mutationDefaults = getPutUsersUserIdFolders0MutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersUserIdEmailAliasesQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{user_id}/email_aliases', params] as const
}

export function getUsersUserIdEmailAliasesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['email_aliases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['email_aliases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['email_aliases']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['email_aliases']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdEmailAliasesQueryKey>
  >({
    queryKey: getUsersUserIdEmailAliasesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .email_aliases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdEmailAliases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['email_aliases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['email_aliases']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['email_aliases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdEmailAliasesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['email_aliases']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdEmailAliasesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostUsersUserIdEmailAliasesMutationKey() {
  return ['users', '/users/{user_id}/email_aliases', 'POST'] as const
}

export function getPostUsersUserIdEmailAliasesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['email_aliases']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['email_aliases']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['email_aliases']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['email_aliases']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdEmailAliasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).email_aliases.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersUserIdEmailAliases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['email_aliases']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['email_aliases']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.users>['email_aliases']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['email_aliases']['post']>[1]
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
    const mutationDefaults = getPostUsersUserIdEmailAliasesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteUsersUserIdEmailAliasesEmailAliasIdMutationKey() {
  return ['users', '/users/{user_id}/email_aliases/{email_alias_id}', 'DELETE'] as const
}

export function getDeleteUsersUserIdEmailAliasesEmailAliasIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['email_aliases']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['email_aliases']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['email_aliases']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.users>['email_aliases']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.users>['email_aliases']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdEmailAliasesEmailAliasIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .email_aliases(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUsersUserIdEmailAliasesEmailAliasId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['email_aliases']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['email_aliases']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.users>['email_aliases']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.users>['email_aliases']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>['email_aliases']>['delete']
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
    const mutationDefaults = getDeleteUsersUserIdEmailAliasesEmailAliasIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersUserIdMembershipsQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_id}/memberships', params, keyArgs] as const
}

export function getUsersUserIdMembershipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['memberships']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdMembershipsQueryKey>
  >({
    queryKey: getUsersUserIdMembershipsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .memberships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdMembershipsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['memberships']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdMembershipsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostInvitesMutationKey() {
  return ['invites', '/invites', 'POST'] as const
}

export function getPostInvitesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.invites.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.invites.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.invites.post>[0]
      options?: Parameters<typeof client.invites.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvitesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invites.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostInvites<
  TError = Exclude<Awaited<ReturnType<typeof client.invites.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.invites.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.invites.post>[0]
            options?: Parameters<typeof client.invites.post>[1]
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
    const mutationDefaults = getPostInvitesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getInvitesInviteIdQueryKey(
  params: Parameters<typeof client.invites>[0],
  options?: Parameters<ReturnType<typeof client.invites>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['invites', '/invites/{invite_id}', params, keyArgs] as const
}

export function getInvitesInviteIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.invites>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.invites>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.invites>[0],
  options?: Parameters<ReturnType<typeof client.invites>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.invites>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInvitesInviteIdQueryKey>
  >({
    queryKey: getInvitesInviteIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .invites(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInvitesInviteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.invites>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.invites>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.invites>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.invites>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInvitesInviteIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.invites>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInvitesInviteIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getGroupsQueryKey(options?: Parameters<typeof client.groups.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups', keyArgs] as const
}

export function getGroupsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(options?: Parameters<typeof client.groups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsQueryKey>
  >({
    queryKey: getGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGroups<
  TData = Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.groups.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGroupsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostGroupsMutationKey() {
  return ['groups', '/groups', 'POST'] as const
}

export function getPostGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.groups.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.groups.post>[0]
      options?: Parameters<typeof client.groups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.groups.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.groups.post>[0]
            options?: Parameters<typeof client.groups.post>[1]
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
    const mutationDefaults = getPostGroupsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGroupsTerminateSessionsMutationKey() {
  return ['groups', '/groups/terminate_sessions', 'POST'] as const
}

export function getPostGroupsTerminateSessionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.groups.terminate_sessions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.groups.terminate_sessions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.groups.terminate_sessions.post>[0]
      options?: Parameters<typeof client.groups.terminate_sessions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsTerminateSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups.terminate_sessions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGroupsTerminateSessions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.groups.terminate_sessions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.groups.terminate_sessions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.groups.terminate_sessions.post>[0]
            options?: Parameters<typeof client.groups.terminate_sessions.post>[1]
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
    const mutationDefaults = getPostGroupsTerminateSessionsMutationOptions<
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

export function getGroupsGroupIdQueryKey(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{group_id}', params, keyArgs] as const
}

export function getGroupsGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsGroupIdQueryKey>
  >({
    queryKey: getGroupsGroupIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGroupsGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGroupsGroupIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGroupsGroupIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutGroupsGroupIdMutationKey() {
  return ['groups', '/groups/{group_id}', 'PUT'] as const
}

export function getPutGroupsGroupIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.groups>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.groups>['put']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGroupsGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutGroupsGroupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.groups>['put']>[0]
            options?: Parameters<ReturnType<typeof client.groups>['put']>[1]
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
    const mutationDefaults = getPutGroupsGroupIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteGroupsGroupIdMutationKey() {
  return ['groups', '/groups/{group_id}', 'DELETE'] as const
}

export function getDeleteGroupsGroupIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.groups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGroupsGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteGroupsGroupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.groups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.groups>['delete']>[1]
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
    const mutationDefaults = getDeleteGroupsGroupIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGroupsGroupIdMembershipsQueryKey(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{group_id}/memberships', params, keyArgs] as const
}

export function getGroupsGroupIdMembershipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['memberships']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsGroupIdMembershipsQueryKey>
  >({
    queryKey: getGroupsGroupIdMembershipsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .memberships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGroupsGroupIdMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGroupsGroupIdMembershipsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['memberships']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGroupsGroupIdMembershipsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getGroupsGroupIdCollaborationsQueryKey(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['collaborations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{group_id}/collaborations', params, keyArgs] as const
}

export function getGroupsGroupIdCollaborationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['collaborations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['collaborations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['collaborations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['collaborations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsGroupIdCollaborationsQueryKey>
  >({
    queryKey: getGroupsGroupIdCollaborationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .collaborations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGroupsGroupIdCollaborations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['collaborations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['collaborations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['collaborations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGroupsGroupIdCollaborationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['collaborations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGroupsGroupIdCollaborationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostGroupMembershipsMutationKey() {
  return ['group_memberships', '/group_memberships', 'POST'] as const
}

export function getPostGroupMembershipsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.group_memberships.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.group_memberships.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.group_memberships.post>[0]
      options?: Parameters<typeof client.group_memberships.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupMembershipsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.group_memberships.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGroupMemberships<
  TError = Exclude<Awaited<ReturnType<typeof client.group_memberships.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.group_memberships.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.group_memberships.post>[0]
            options?: Parameters<typeof client.group_memberships.post>[1]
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
    const mutationDefaults = getPostGroupMembershipsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGroupMembershipsGroupMembershipIdQueryKey(
  params: Parameters<typeof client.group_memberships>[0],
  options?: Parameters<ReturnType<typeof client.group_memberships>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['group_memberships', '/group_memberships/{group_membership_id}', params, keyArgs] as const
}

export function getGroupMembershipsGroupMembershipIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.group_memberships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group_memberships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.group_memberships>[0],
  options?: Parameters<ReturnType<typeof client.group_memberships>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.group_memberships>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupMembershipsGroupMembershipIdQueryKey>
  >({
    queryKey: getGroupMembershipsGroupMembershipIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .group_memberships(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGroupMembershipsGroupMembershipId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.group_memberships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group_memberships>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.group_memberships>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.group_memberships>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGroupMembershipsGroupMembershipIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.group_memberships>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGroupMembershipsGroupMembershipIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutGroupMembershipsGroupMembershipIdMutationKey() {
  return ['group_memberships', '/group_memberships/{group_membership_id}', 'PUT'] as const
}

export function getPutGroupMembershipsGroupMembershipIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group_memberships>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.group_memberships>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.group_memberships>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.group_memberships>['put']>[0]
      options?: Parameters<ReturnType<typeof client.group_memberships>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGroupMembershipsGroupMembershipIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.group_memberships(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutGroupMembershipsGroupMembershipId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group_memberships>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.group_memberships>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.group_memberships>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.group_memberships>['put']>[0]
            options?: Parameters<ReturnType<typeof client.group_memberships>['put']>[1]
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
    const mutationDefaults = getPutGroupMembershipsGroupMembershipIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteGroupMembershipsGroupMembershipIdMutationKey() {
  return ['group_memberships', '/group_memberships/{group_membership_id}', 'DELETE'] as const
}

export function getDeleteGroupMembershipsGroupMembershipIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group_memberships>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.group_memberships>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.group_memberships>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.group_memberships>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.group_memberships>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGroupMembershipsGroupMembershipIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.group_memberships(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteGroupMembershipsGroupMembershipId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group_memberships>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.group_memberships>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.group_memberships>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.group_memberships>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.group_memberships>['delete']>[1]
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
    const mutationDefaults = getDeleteGroupMembershipsGroupMembershipIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getWebhooksQueryKey(options?: Parameters<typeof client.webhooks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks', '/webhooks', keyArgs] as const
}

export function getWebhooksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(options?: Parameters<typeof client.webhooks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWebhooksQueryKey>
  >({
    queryKey: getWebhooksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWebhooks<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getWebhooksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhooks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWebhooksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostWebhooksMutationKey() {
  return ['webhooks', '/webhooks', 'POST'] as const
}

export function getPostWebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.webhooks.post>[0]
      options?: Parameters<typeof client.webhooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.webhooks.post>[0]
            options?: Parameters<typeof client.webhooks.post>[1]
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
    const mutationDefaults = getPostWebhooksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getWebhooksWebhookIdQueryKey(params: Parameters<typeof client.webhooks>[0]) {
  return ['webhooks', '/webhooks/{webhook_id}', params] as const
}

export function getWebhooksWebhookIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebhooksWebhookIdQueryKey>
  >({
    queryKey: getWebhooksWebhookIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .webhooks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createWebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.webhooks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWebhooksWebhookIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWebhooksWebhookIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutWebhooksWebhookIdMutationKey() {
  return ['webhooks', '/webhooks/{webhook_id}', 'PUT'] as const
}

export function getPutWebhooksWebhookIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webhooks>['put']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutWebhooksWebhookId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.webhooks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.webhooks>['put']>[0]
            options?: Parameters<ReturnType<typeof client.webhooks>['put']>[1]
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
    const mutationDefaults = getPutWebhooksWebhookIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteWebhooksWebhookIdMutationKey() {
  return ['webhooks', '/webhooks/{webhook_id}', 'DELETE'] as const
}

export function getDeleteWebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.webhooks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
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
    const mutationDefaults = getDeleteWebhooksWebhookIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutSkillInvocationsSkillIdMutationKey() {
  return ['skill_invocations', '/skill_invocations/{skill_id}', 'PUT'] as const
}

export function getPutSkillInvocationsSkillIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.skill_invocations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.skill_invocations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.skill_invocations>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.skill_invocations>['put']>[0]
      options?: Parameters<ReturnType<typeof client.skill_invocations>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSkillInvocationsSkillIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.skill_invocations(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSkillInvocationsSkillId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.skill_invocations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.skill_invocations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.skill_invocations>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.skill_invocations>['put']>[0]
            options?: Parameters<ReturnType<typeof client.skill_invocations>['put']>[1]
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
    const mutationDefaults = getPutSkillInvocationsSkillIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getEventsQueryKey(options?: Parameters<typeof client.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events', keyArgs] as const
}

export function getEventsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(options?: Parameters<typeof client.events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventsQueryKey>
  >({
    queryKey: getEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEvents<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getEventsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEventsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOptionsEventsMutationKey() {
  return ['events', '/events', 'OPTIONS'] as const
}

export function getOptionsEventsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.events.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.events.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.events.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsEventsMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.events.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.events.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.events.options>>, { error: null }>['data'],
          TError,
          { options?: Parameters<typeof client.events.options>[0] },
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
    const mutationDefaults = getOptionsEventsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCollectionsQueryKey(options?: Parameters<typeof client.collections.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['collections', '/collections', keyArgs] as const
}

export function getCollectionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(options?: Parameters<typeof client.collections.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsQueryKey>
  >({
    queryKey: getCollectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.collections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCollections<
  TData = Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCollectionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.collections.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCollectionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getCollectionsCollectionIdItemsQueryKey(
  params: Parameters<typeof client.collections>[0],
  options?: Parameters<ReturnType<typeof client.collections>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['collections', '/collections/{collection_id}/items', params, keyArgs] as const
}

export function getCollectionsCollectionIdItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: Parameters<ReturnType<typeof client.collections>['items']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['items']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdItemsQueryKey>
  >({
    queryKey: getCollectionsCollectionIdItemsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCollectionsCollectionIdItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['items']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.collections>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['items']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCollectionsCollectionIdItemsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['items']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdItemsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCollectionsCollectionIdQueryKey(
  params: Parameters<typeof client.collections>[0],
) {
  return ['collections', '/collections/{collection_id}', params] as const
}

export function getCollectionsCollectionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: Parameters<ReturnType<typeof client.collections>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdQueryKey>
  >({
    queryKey: getCollectionsCollectionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCollectionsCollectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.collections>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCollectionsCollectionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getRecentItemsQueryKey(options?: Parameters<typeof client.recent_items.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recent_items', '/recent_items', keyArgs] as const
}

export function getRecentItemsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.recent_items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recent_items.get>>['error'], null>,
>(options?: Parameters<typeof client.recent_items.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.recent_items.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRecentItemsQueryKey>
  >({
    queryKey: getRecentItemsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.recent_items.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRecentItems<
  TData = Extract<Awaited<ReturnType<typeof client.recent_items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recent_items.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.recent_items.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRecentItemsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recent_items.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRecentItemsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRetentionPoliciesQueryKey(
  options?: Parameters<typeof client.retention_policies.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['retention_policies', '/retention_policies', keyArgs] as const
}

export function getRetentionPoliciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.retention_policies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.retention_policies.get>>['error'], null>,
>(options?: Parameters<typeof client.retention_policies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.retention_policies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRetentionPoliciesQueryKey>
  >({
    queryKey: getRetentionPoliciesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.retention_policies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRetentionPolicies<
  TData = Extract<
    Awaited<ReturnType<typeof client.retention_policies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.retention_policies.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.retention_policies.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRetentionPoliciesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.retention_policies.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRetentionPoliciesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostRetentionPoliciesMutationKey() {
  return ['retention_policies', '/retention_policies', 'POST'] as const
}

export function getPostRetentionPoliciesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.retention_policies.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.retention_policies.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.retention_policies.post>[0]
      options?: Parameters<typeof client.retention_policies.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRetentionPoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.retention_policies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRetentionPolicies<
  TError = Exclude<Awaited<ReturnType<typeof client.retention_policies.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.retention_policies.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.retention_policies.post>[0]
            options?: Parameters<typeof client.retention_policies.post>[1]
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
    const mutationDefaults = getPostRetentionPoliciesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRetentionPoliciesRetentionPolicyIdQueryKey(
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

export function getRetentionPoliciesRetentionPolicyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.retention_policies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.retention_policies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.retention_policies>[0],
  options?: Parameters<ReturnType<typeof client.retention_policies>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.retention_policies>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRetentionPoliciesRetentionPolicyIdQueryKey>
  >({
    queryKey: getRetentionPoliciesRetentionPolicyIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .retention_policies(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRetentionPoliciesRetentionPolicyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.retention_policies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.retention_policies>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.retention_policies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.retention_policies>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRetentionPoliciesRetentionPolicyIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.retention_policies>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRetentionPoliciesRetentionPolicyIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutRetentionPoliciesRetentionPolicyIdMutationKey() {
  return ['retention_policies', '/retention_policies/{retention_policy_id}', 'PUT'] as const
}

export function getPutRetentionPoliciesRetentionPolicyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.retention_policies>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.retention_policies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.retention_policies>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.retention_policies>['put']>[0]
      options?: Parameters<ReturnType<typeof client.retention_policies>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRetentionPoliciesRetentionPolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.retention_policies(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRetentionPoliciesRetentionPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.retention_policies>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.retention_policies>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.retention_policies>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.retention_policies>['put']>[0]
            options?: Parameters<ReturnType<typeof client.retention_policies>['put']>[1]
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
    const mutationDefaults = getPutRetentionPoliciesRetentionPolicyIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteRetentionPoliciesRetentionPolicyIdMutationKey() {
  return ['retention_policies', '/retention_policies/{retention_policy_id}', 'DELETE'] as const
}

export function getDeleteRetentionPoliciesRetentionPolicyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.retention_policies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.retention_policies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.retention_policies>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.retention_policies>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.retention_policies>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRetentionPoliciesRetentionPolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.retention_policies(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRetentionPoliciesRetentionPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.retention_policies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.retention_policies>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.retention_policies>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.retention_policies>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.retention_policies>['delete']>[1]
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
    const mutationDefaults = getDeleteRetentionPoliciesRetentionPolicyIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRetentionPoliciesRetentionPolicyIdAssignmentsQueryKey(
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

export function getRetentionPoliciesRetentionPolicyIdAssignmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.retention_policies>['assignments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.retention_policies>['assignments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.retention_policies>[0],
  options?: Parameters<ReturnType<typeof client.retention_policies>['assignments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.retention_policies>['assignments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRetentionPoliciesRetentionPolicyIdAssignmentsQueryKey>
  >({
    queryKey: getRetentionPoliciesRetentionPolicyIdAssignmentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .retention_policies(params)
        .assignments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRetentionPoliciesRetentionPolicyIdAssignments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.retention_policies>['assignments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.retention_policies>['assignments']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.retention_policies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.retention_policies>['assignments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRetentionPoliciesRetentionPolicyIdAssignmentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.retention_policies>['assignments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRetentionPoliciesRetentionPolicyIdAssignmentsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostRetentionPolicyAssignmentsMutationKey() {
  return ['retention_policy_assignments', '/retention_policy_assignments', 'POST'] as const
}

export function getPostRetentionPolicyAssignmentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.retention_policy_assignments.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.retention_policy_assignments.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.retention_policy_assignments.post>[0]
      options?: Parameters<typeof client.retention_policy_assignments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRetentionPolicyAssignmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.retention_policy_assignments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRetentionPolicyAssignments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.retention_policy_assignments.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.retention_policy_assignments.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.retention_policy_assignments.post>[0]
            options?: Parameters<typeof client.retention_policy_assignments.post>[1]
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
    const mutationDefaults = getPostRetentionPolicyAssignmentsMutationOptions<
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

export function getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdQueryKey(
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

export function getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.retention_policy_assignments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.retention_policy_assignments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.retention_policy_assignments>[0],
  options?: Parameters<ReturnType<typeof client.retention_policy_assignments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.retention_policy_assignments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdQueryKey>
  >({
    queryKey: getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .retention_policy_assignments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRetentionPolicyAssignmentsRetentionPolicyAssignmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.retention_policy_assignments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.retention_policy_assignments>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.retention_policy_assignments>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.retention_policy_assignments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.retention_policy_assignments>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteRetentionPolicyAssignmentsRetentionPolicyAssignmentIdMutationKey() {
  return [
    'retention_policy_assignments',
    '/retention_policy_assignments/{retention_policy_assignment_id}',
    'DELETE',
  ] as const
}

export function getDeleteRetentionPolicyAssignmentsRetentionPolicyAssignmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.retention_policy_assignments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.retention_policy_assignments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.retention_policy_assignments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.retention_policy_assignments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.retention_policy_assignments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRetentionPolicyAssignmentsRetentionPolicyAssignmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .retention_policy_assignments(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRetentionPolicyAssignmentsRetentionPolicyAssignmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.retention_policy_assignments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.retention_policy_assignments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.retention_policy_assignments>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.retention_policy_assignments>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.retention_policy_assignments>['delete']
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
      getDeleteRetentionPolicyAssignmentsRetentionPolicyAssignmentIdMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFilesUnderRetentionQueryKey(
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

export function getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFilesUnderRetentionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.retention_policy_assignments>['files_under_retention']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<typeof client.retention_policy_assignments>['files_under_retention']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.retention_policy_assignments>['files_under_retention']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFilesUnderRetentionQueryKey
    >
  >({
    queryKey: getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFilesUnderRetentionQueryKey(
      params,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .retention_policy_assignments(params)
        .files_under_retention.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFilesUnderRetention<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.retention_policy_assignments>['files_under_retention']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.retention_policy_assignments>['files_under_retention']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.retention_policy_assignments>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.retention_policy_assignments
                >['files_under_retention']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFilesUnderRetentionQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.retention_policy_assignments>['files_under_retention']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFilesUnderRetentionQueryOptions<
        TData,
        TError
      >(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFileVersionsUnderRetentionQueryKey(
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

export function getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFileVersionsUnderRetentionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.retention_policy_assignments
        >['file_versions_under_retention']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<typeof client.retention_policy_assignments>['file_versions_under_retention']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFileVersionsUnderRetentionQueryKey
    >
  >({
    queryKey:
      getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFileVersionsUnderRetentionQueryKey(
        params,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .retention_policy_assignments(params)
        .file_versions_under_retention.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFileVersionsUnderRetention<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.retention_policy_assignments
        >['file_versions_under_retention']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: () => Parameters<typeof client.retention_policy_assignments>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          TError,
          TData,
          ReturnType<
            typeof getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFileVersionsUnderRetentionQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.retention_policy_assignments>['file_versions_under_retention']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFileVersionsUnderRetentionQueryOptions<
        TData,
        TError
      >(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getLegalHoldPoliciesQueryKey(
  options?: Parameters<typeof client.legal_hold_policies.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['legal_hold_policies', '/legal_hold_policies', keyArgs] as const
}

export function getLegalHoldPoliciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.legal_hold_policies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.legal_hold_policies.get>>['error'], null>,
>(options?: Parameters<typeof client.legal_hold_policies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.legal_hold_policies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLegalHoldPoliciesQueryKey>
  >({
    queryKey: getLegalHoldPoliciesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.legal_hold_policies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLegalHoldPolicies<
  TData = Extract<
    Awaited<ReturnType<typeof client.legal_hold_policies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.legal_hold_policies.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.legal_hold_policies.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLegalHoldPoliciesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.legal_hold_policies.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLegalHoldPoliciesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostLegalHoldPoliciesMutationKey() {
  return ['legal_hold_policies', '/legal_hold_policies', 'POST'] as const
}

export function getPostLegalHoldPoliciesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.legal_hold_policies.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.legal_hold_policies.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.legal_hold_policies.post>[0]
      options?: Parameters<typeof client.legal_hold_policies.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLegalHoldPoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.legal_hold_policies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLegalHoldPolicies<
  TError = Exclude<Awaited<ReturnType<typeof client.legal_hold_policies.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.legal_hold_policies.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.legal_hold_policies.post>[0]
            options?: Parameters<typeof client.legal_hold_policies.post>[1]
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
    const mutationDefaults = getPostLegalHoldPoliciesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getLegalHoldPoliciesLegalHoldPolicyIdQueryKey(
  params: Parameters<typeof client.legal_hold_policies>[0],
) {
  return ['legal_hold_policies', '/legal_hold_policies/{legal_hold_policy_id}', params] as const
}

export function getLegalHoldPoliciesLegalHoldPolicyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.legal_hold_policies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legal_hold_policies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.legal_hold_policies>[0],
  options?: Parameters<ReturnType<typeof client.legal_hold_policies>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.legal_hold_policies>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLegalHoldPoliciesLegalHoldPolicyIdQueryKey>
  >({
    queryKey: getLegalHoldPoliciesLegalHoldPolicyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .legal_hold_policies(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLegalHoldPoliciesLegalHoldPolicyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.legal_hold_policies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legal_hold_policies>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.legal_hold_policies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.legal_hold_policies>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLegalHoldPoliciesLegalHoldPolicyIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.legal_hold_policies>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLegalHoldPoliciesLegalHoldPolicyIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutLegalHoldPoliciesLegalHoldPolicyIdMutationKey() {
  return ['legal_hold_policies', '/legal_hold_policies/{legal_hold_policy_id}', 'PUT'] as const
}

export function getPutLegalHoldPoliciesLegalHoldPolicyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legal_hold_policies>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.legal_hold_policies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.legal_hold_policies>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.legal_hold_policies>['put']>[0]
      options?: Parameters<ReturnType<typeof client.legal_hold_policies>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutLegalHoldPoliciesLegalHoldPolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.legal_hold_policies(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutLegalHoldPoliciesLegalHoldPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legal_hold_policies>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.legal_hold_policies>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.legal_hold_policies>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.legal_hold_policies>['put']>[0]
            options?: Parameters<ReturnType<typeof client.legal_hold_policies>['put']>[1]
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
    const mutationDefaults = getPutLegalHoldPoliciesLegalHoldPolicyIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteLegalHoldPoliciesLegalHoldPolicyIdMutationKey() {
  return ['legal_hold_policies', '/legal_hold_policies/{legal_hold_policy_id}', 'DELETE'] as const
}

export function getDeleteLegalHoldPoliciesLegalHoldPolicyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legal_hold_policies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.legal_hold_policies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.legal_hold_policies>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.legal_hold_policies>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.legal_hold_policies>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLegalHoldPoliciesLegalHoldPolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.legal_hold_policies(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteLegalHoldPoliciesLegalHoldPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legal_hold_policies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.legal_hold_policies>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.legal_hold_policies>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.legal_hold_policies>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.legal_hold_policies>['delete']>[1]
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
    const mutationDefaults = getDeleteLegalHoldPoliciesLegalHoldPolicyIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getLegalHoldPolicyAssignmentsQueryKey(
  options: Parameters<typeof client.legal_hold_policy_assignments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['legal_hold_policy_assignments', '/legal_hold_policy_assignments', keyArgs] as const
}

export function getLegalHoldPolicyAssignmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.legal_hold_policy_assignments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.legal_hold_policy_assignments.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.legal_hold_policy_assignments.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.legal_hold_policy_assignments.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLegalHoldPolicyAssignmentsQueryKey>
  >({
    queryKey: getLegalHoldPolicyAssignmentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.legal_hold_policy_assignments.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLegalHoldPolicyAssignments<
  TData = Extract<
    Awaited<ReturnType<typeof client.legal_hold_policy_assignments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.legal_hold_policy_assignments.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.legal_hold_policy_assignments.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLegalHoldPolicyAssignmentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.legal_hold_policy_assignments.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getLegalHoldPolicyAssignmentsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostLegalHoldPolicyAssignmentsMutationKey() {
  return ['legal_hold_policy_assignments', '/legal_hold_policy_assignments', 'POST'] as const
}

export function getPostLegalHoldPolicyAssignmentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.legal_hold_policy_assignments.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.legal_hold_policy_assignments.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.legal_hold_policy_assignments.post>[0]
      options?: Parameters<typeof client.legal_hold_policy_assignments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLegalHoldPolicyAssignmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.legal_hold_policy_assignments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLegalHoldPolicyAssignments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.legal_hold_policy_assignments.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.legal_hold_policy_assignments.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.legal_hold_policy_assignments.post>[0]
            options?: Parameters<typeof client.legal_hold_policy_assignments.post>[1]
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
    const mutationDefaults = getPostLegalHoldPolicyAssignmentsMutationOptions<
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

export function getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdQueryKey(
  params: Parameters<typeof client.legal_hold_policy_assignments>[0],
) {
  return [
    'legal_hold_policy_assignments',
    '/legal_hold_policy_assignments/{legal_hold_policy_assignment_id}',
    params,
  ] as const
}

export function getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.legal_hold_policy_assignments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legal_hold_policy_assignments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.legal_hold_policy_assignments>[0],
  options?: Parameters<ReturnType<typeof client.legal_hold_policy_assignments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.legal_hold_policy_assignments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdQueryKey>
  >({
    queryKey: getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .legal_hold_policy_assignments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.legal_hold_policy_assignments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legal_hold_policy_assignments>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.legal_hold_policy_assignments>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.legal_hold_policy_assignments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.legal_hold_policy_assignments>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdMutationKey() {
  return [
    'legal_hold_policy_assignments',
    '/legal_hold_policy_assignments/{legal_hold_policy_assignment_id}',
    'DELETE',
  ] as const
}

export function getDeleteLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legal_hold_policy_assignments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.legal_hold_policy_assignments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.legal_hold_policy_assignments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.legal_hold_policy_assignments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.legal_hold_policy_assignments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .legal_hold_policy_assignments(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legal_hold_policy_assignments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.legal_hold_policy_assignments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.legal_hold_policy_assignments>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.legal_hold_policy_assignments>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.legal_hold_policy_assignments>['delete']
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
      getDeleteLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFilesOnHoldQueryKey(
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

export function getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFilesOnHoldQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.legal_hold_policy_assignments>['files_on_hold']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legal_hold_policy_assignments>['files_on_hold']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.legal_hold_policy_assignments>[0],
  options?: Parameters<
    ReturnType<typeof client.legal_hold_policy_assignments>['files_on_hold']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.legal_hold_policy_assignments>['files_on_hold']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFilesOnHoldQueryKey>
  >({
    queryKey: getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFilesOnHoldQueryKey(
      params,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .legal_hold_policy_assignments(params)
        .files_on_hold.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFilesOnHold<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.legal_hold_policy_assignments>['files_on_hold']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legal_hold_policy_assignments>['files_on_hold']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.legal_hold_policy_assignments>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.legal_hold_policy_assignments>['files_on_hold']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFilesOnHoldQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.legal_hold_policy_assignments>['files_on_hold']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFilesOnHoldQueryOptions<
        TData,
        TError
      >(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFileVersionRetentionsQueryKey(
  options?: Parameters<typeof client.file_version_retentions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['file_version_retentions', '/file_version_retentions', keyArgs] as const
}

export function getFileVersionRetentionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.file_version_retentions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.file_version_retentions.get>>['error'], null>,
>(options?: Parameters<typeof client.file_version_retentions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.file_version_retentions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFileVersionRetentionsQueryKey>
  >({
    queryKey: getFileVersionRetentionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.file_version_retentions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFileVersionRetentions<
  TData = Extract<
    Awaited<ReturnType<typeof client.file_version_retentions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.file_version_retentions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.file_version_retentions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFileVersionRetentionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.file_version_retentions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFileVersionRetentionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFileVersionsOnHoldQueryKey(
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

export function getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFileVersionsOnHoldQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.legal_hold_policy_assignments>['file_versions_on_hold']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<typeof client.legal_hold_policy_assignments>['file_versions_on_hold']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.legal_hold_policy_assignments>['file_versions_on_hold']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFileVersionsOnHoldQueryKey
    >
  >({
    queryKey: getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFileVersionsOnHoldQueryKey(
      params,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .legal_hold_policy_assignments(params)
        .file_versions_on_hold.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFileVersionsOnHold<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.legal_hold_policy_assignments>['file_versions_on_hold']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.legal_hold_policy_assignments>['file_versions_on_hold']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.legal_hold_policy_assignments>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.legal_hold_policy_assignments
                >['file_versions_on_hold']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFileVersionsOnHoldQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.legal_hold_policy_assignments>['file_versions_on_hold']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFileVersionsOnHoldQueryOptions<
        TData,
        TError
      >(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFileVersionRetentionsFileVersionRetentionIdQueryKey(
  params: Parameters<typeof client.file_version_retentions>[0],
) {
  return [
    'file_version_retentions',
    '/file_version_retentions/{file_version_retention_id}',
    params,
  ] as const
}

export function getFileVersionRetentionsFileVersionRetentionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.file_version_retentions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file_version_retentions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.file_version_retentions>[0],
  options?: Parameters<ReturnType<typeof client.file_version_retentions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.file_version_retentions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFileVersionRetentionsFileVersionRetentionIdQueryKey>
  >({
    queryKey: getFileVersionRetentionsFileVersionRetentionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .file_version_retentions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFileVersionRetentionsFileVersionRetentionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.file_version_retentions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file_version_retentions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.file_version_retentions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.file_version_retentions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFileVersionRetentionsFileVersionRetentionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.file_version_retentions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFileVersionRetentionsFileVersionRetentionIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getFileVersionLegalHoldsFileVersionLegalHoldIdQueryKey(
  params: Parameters<typeof client.file_version_legal_holds>[0],
) {
  return [
    'file_version_legal_holds',
    '/file_version_legal_holds/{file_version_legal_hold_id}',
    params,
  ] as const
}

export function getFileVersionLegalHoldsFileVersionLegalHoldIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.file_version_legal_holds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file_version_legal_holds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.file_version_legal_holds>[0],
  options?: Parameters<ReturnType<typeof client.file_version_legal_holds>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.file_version_legal_holds>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFileVersionLegalHoldsFileVersionLegalHoldIdQueryKey>
  >({
    queryKey: getFileVersionLegalHoldsFileVersionLegalHoldIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .file_version_legal_holds(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFileVersionLegalHoldsFileVersionLegalHoldId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.file_version_legal_holds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file_version_legal_holds>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.file_version_legal_holds>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.file_version_legal_holds>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFileVersionLegalHoldsFileVersionLegalHoldIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.file_version_legal_holds>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFileVersionLegalHoldsFileVersionLegalHoldIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getFileVersionLegalHoldsQueryKey(
  options: Parameters<typeof client.file_version_legal_holds.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['file_version_legal_holds', '/file_version_legal_holds', keyArgs] as const
}

export function getFileVersionLegalHoldsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.file_version_legal_holds.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.file_version_legal_holds.get>>['error'], null>,
>(options: Parameters<typeof client.file_version_legal_holds.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.file_version_legal_holds.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFileVersionLegalHoldsQueryKey>
  >({
    queryKey: getFileVersionLegalHoldsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.file_version_legal_holds.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFileVersionLegalHolds<
  TData = Extract<
    Awaited<ReturnType<typeof client.file_version_legal_holds.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.file_version_legal_holds.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.file_version_legal_holds.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFileVersionLegalHoldsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.file_version_legal_holds.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getFileVersionLegalHoldsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getShieldInformationBarriersShieldInformationBarrierIdQueryKey(
  params: Parameters<typeof client.shield_information_barriers>[0],
) {
  return [
    'shield_information_barriers',
    '/shield_information_barriers/{shield_information_barrier_id}',
    params,
  ] as const
}

export function getShieldInformationBarriersShieldInformationBarrierIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shield_information_barriers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shield_information_barriers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shield_information_barriers>[0],
  options?: Parameters<ReturnType<typeof client.shield_information_barriers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shield_information_barriers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShieldInformationBarriersShieldInformationBarrierIdQueryKey>
  >({
    queryKey: getShieldInformationBarriersShieldInformationBarrierIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shield_information_barriers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createShieldInformationBarriersShieldInformationBarrierId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shield_information_barriers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shield_information_barriers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.shield_information_barriers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shield_information_barriers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShieldInformationBarriersShieldInformationBarrierIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shield_information_barriers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShieldInformationBarriersShieldInformationBarrierIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostShieldInformationBarriersChangeStatusMutationKey() {
  return [
    'shield_information_barriers',
    '/shield_information_barriers/change_status',
    'POST',
  ] as const
}

export function getPostShieldInformationBarriersChangeStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barriers.change_status.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.shield_information_barriers.change_status.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.shield_information_barriers.change_status.post>[0]
      options?: Parameters<typeof client.shield_information_barriers.change_status.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostShieldInformationBarriersChangeStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shield_information_barriers.change_status.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostShieldInformationBarriersChangeStatus<
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barriers.change_status.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.shield_information_barriers.change_status.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.shield_information_barriers.change_status.post>[0]
            options?: Parameters<typeof client.shield_information_barriers.change_status.post>[1]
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
    const mutationDefaults = getPostShieldInformationBarriersChangeStatusMutationOptions<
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

export function getShieldInformationBarriersQueryKey(
  options?: Parameters<typeof client.shield_information_barriers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shield_information_barriers', '/shield_information_barriers', keyArgs] as const
}

export function getShieldInformationBarriersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.shield_information_barriers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barriers.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.shield_information_barriers.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.shield_information_barriers.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShieldInformationBarriersQueryKey>
  >({
    queryKey: getShieldInformationBarriersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.shield_information_barriers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createShieldInformationBarriers<
  TData = Extract<
    Awaited<ReturnType<typeof client.shield_information_barriers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barriers.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.shield_information_barriers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShieldInformationBarriersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shield_information_barriers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getShieldInformationBarriersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostShieldInformationBarriersMutationKey() {
  return ['shield_information_barriers', '/shield_information_barriers', 'POST'] as const
}

export function getPostShieldInformationBarriersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barriers.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.shield_information_barriers.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.shield_information_barriers.post>[0]
      options?: Parameters<typeof client.shield_information_barriers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostShieldInformationBarriersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shield_information_barriers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostShieldInformationBarriers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barriers.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.shield_information_barriers.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.shield_information_barriers.post>[0]
            options?: Parameters<typeof client.shield_information_barriers.post>[1]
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
    const mutationDefaults = getPostShieldInformationBarriersMutationOptions<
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

export function getShieldInformationBarrierReportsQueryKey(
  options: Parameters<typeof client.shield_information_barrier_reports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'shield_information_barrier_reports',
    '/shield_information_barrier_reports',
    keyArgs,
  ] as const
}

export function getShieldInformationBarrierReportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.shield_information_barrier_reports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barrier_reports.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.shield_information_barrier_reports.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.shield_information_barrier_reports.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShieldInformationBarrierReportsQueryKey>
  >({
    queryKey: getShieldInformationBarrierReportsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.shield_information_barrier_reports.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createShieldInformationBarrierReports<
  TData = Extract<
    Awaited<ReturnType<typeof client.shield_information_barrier_reports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barrier_reports.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.shield_information_barrier_reports.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShieldInformationBarrierReportsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shield_information_barrier_reports.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getShieldInformationBarrierReportsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostShieldInformationBarrierReportsMutationKey() {
  return [
    'shield_information_barrier_reports',
    '/shield_information_barrier_reports',
    'POST',
  ] as const
}

export function getPostShieldInformationBarrierReportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barrier_reports.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.shield_information_barrier_reports.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.shield_information_barrier_reports.post>[0]
      options?: Parameters<typeof client.shield_information_barrier_reports.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostShieldInformationBarrierReportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shield_information_barrier_reports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostShieldInformationBarrierReports<
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barrier_reports.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.shield_information_barrier_reports.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.shield_information_barrier_reports.post>[0]
            options?: Parameters<typeof client.shield_information_barrier_reports.post>[1]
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
    const mutationDefaults = getPostShieldInformationBarrierReportsMutationOptions<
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

export function getShieldInformationBarrierReportsShieldInformationBarrierReportIdQueryKey(
  params: Parameters<typeof client.shield_information_barrier_reports>[0],
) {
  return [
    'shield_information_barrier_reports',
    '/shield_information_barrier_reports/{shield_information_barrier_report_id}',
    params,
  ] as const
}

export function getShieldInformationBarrierReportsShieldInformationBarrierReportIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shield_information_barrier_reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.shield_information_barrier_reports>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shield_information_barrier_reports>[0],
  options?: Parameters<ReturnType<typeof client.shield_information_barrier_reports>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shield_information_barrier_reports>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShieldInformationBarrierReportsShieldInformationBarrierReportIdQueryKey>
  >({
    queryKey: getShieldInformationBarrierReportsShieldInformationBarrierReportIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shield_information_barrier_reports(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createShieldInformationBarrierReportsShieldInformationBarrierReportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shield_information_barrier_reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.shield_information_barrier_reports>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.shield_information_barrier_reports>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.shield_information_barrier_reports>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getShieldInformationBarrierReportsShieldInformationBarrierReportIdQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shield_information_barrier_reports>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShieldInformationBarrierReportsShieldInformationBarrierReportIdQueryOptions<
        TData,
        TError
      >(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdQueryKey(
  params: Parameters<typeof client.shield_information_barrier_segments>[0],
) {
  return [
    'shield_information_barrier_segments',
    '/shield_information_barrier_segments/{shield_information_barrier_segment_id}',
    params,
  ] as const
}

export function getShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shield_information_barrier_segments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.shield_information_barrier_segments>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shield_information_barrier_segments>[0],
  options?: Parameters<ReturnType<typeof client.shield_information_barrier_segments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shield_information_barrier_segments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdQueryKey>
  >({
    queryKey: getShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shield_information_barrier_segments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createShieldInformationBarrierSegmentsShieldInformationBarrierSegmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shield_information_barrier_segments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.shield_information_barrier_segments>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.shield_information_barrier_segments>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.shield_information_barrier_segments>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shield_information_barrier_segments>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdQueryOptions<
        TData,
        TError
      >(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdMutationKey() {
  return [
    'shield_information_barrier_segments',
    '/shield_information_barrier_segments/{shield_information_barrier_segment_id}',
    'PUT',
  ] as const
}

export function getPutShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.shield_information_barrier_segments>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.shield_information_barrier_segments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shield_information_barrier_segments>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.shield_information_barrier_segments>['put']>[0]
      options?: Parameters<ReturnType<typeof client.shield_information_barrier_segments>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .shield_information_barrier_segments(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutShieldInformationBarrierSegmentsShieldInformationBarrierSegmentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.shield_information_barrier_segments>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.shield_information_barrier_segments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.shield_information_barrier_segments>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.shield_information_barrier_segments>['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.shield_information_barrier_segments>['put']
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
      getPutShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdMutationKey() {
  return [
    'shield_information_barrier_segments',
    '/shield_information_barrier_segments/{shield_information_barrier_segment_id}',
    'DELETE',
  ] as const
}

export function getDeleteShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.shield_information_barrier_segments>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.shield_information_barrier_segments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shield_information_barrier_segments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.shield_information_barrier_segments>['delete']>[0]
      options?: Parameters<
        ReturnType<typeof client.shield_information_barrier_segments>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .shield_information_barrier_segments(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteShieldInformationBarrierSegmentsShieldInformationBarrierSegmentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.shield_information_barrier_segments>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.shield_information_barrier_segments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.shield_information_barrier_segments>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.shield_information_barrier_segments>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.shield_information_barrier_segments>['delete']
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
      getDeleteShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getShieldInformationBarrierSegmentsQueryKey(
  options: Parameters<typeof client.shield_information_barrier_segments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'shield_information_barrier_segments',
    '/shield_information_barrier_segments',
    keyArgs,
  ] as const
}

export function getShieldInformationBarrierSegmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.shield_information_barrier_segments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barrier_segments.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.shield_information_barrier_segments.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.shield_information_barrier_segments.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShieldInformationBarrierSegmentsQueryKey>
  >({
    queryKey: getShieldInformationBarrierSegmentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.shield_information_barrier_segments.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createShieldInformationBarrierSegments<
  TData = Extract<
    Awaited<ReturnType<typeof client.shield_information_barrier_segments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barrier_segments.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.shield_information_barrier_segments.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShieldInformationBarrierSegmentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shield_information_barrier_segments.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getShieldInformationBarrierSegmentsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostShieldInformationBarrierSegmentsMutationKey() {
  return [
    'shield_information_barrier_segments',
    '/shield_information_barrier_segments',
    'POST',
  ] as const
}

export function getPostShieldInformationBarrierSegmentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barrier_segments.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.shield_information_barrier_segments.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.shield_information_barrier_segments.post>[0]
      options?: Parameters<typeof client.shield_information_barrier_segments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostShieldInformationBarrierSegmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shield_information_barrier_segments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostShieldInformationBarrierSegments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barrier_segments.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.shield_information_barrier_segments.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.shield_information_barrier_segments.post>[0]
            options?: Parameters<typeof client.shield_information_barrier_segments.post>[1]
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
    const mutationDefaults = getPostShieldInformationBarrierSegmentsMutationOptions<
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

export function getShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberIdQueryKey(
  params: Parameters<typeof client.shield_information_barrier_segment_members>[0],
) {
  return [
    'shield_information_barrier_segment_members',
    '/shield_information_barrier_segment_members/{shield_information_barrier_segment_member_id}',
    params,
  ] as const
}

export function getShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.shield_information_barrier_segment_members>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.shield_information_barrier_segment_members>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shield_information_barrier_segment_members>[0],
  options?: Parameters<
    ReturnType<typeof client.shield_information_barrier_segment_members>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.shield_information_barrier_segment_members>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberIdQueryKey
    >
  >({
    queryKey:
      getShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberIdQueryKey(
        params,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shield_information_barrier_segment_members(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.shield_information_barrier_segment_members>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.shield_information_barrier_segment_members>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.shield_information_barrier_segment_members>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.shield_information_barrier_segment_members>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberIdQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.shield_information_barrier_segment_members>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberIdQueryOptions<
        TData,
        TError
      >(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberIdMutationKey() {
  return [
    'shield_information_barrier_segment_members',
    '/shield_information_barrier_segment_members/{shield_information_barrier_segment_member_id}',
    'DELETE',
  ] as const
}

export function getDeleteShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.shield_information_barrier_segment_members>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.shield_information_barrier_segment_members>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.shield_information_barrier_segment_members>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.shield_information_barrier_segment_members>['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.shield_information_barrier_segment_members>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .shield_information_barrier_segment_members(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.shield_information_barrier_segment_members>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.shield_information_barrier_segment_members>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.shield_information_barrier_segment_members>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.shield_information_barrier_segment_members>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.shield_information_barrier_segment_members>['delete']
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
      getDeleteShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberIdMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getShieldInformationBarrierSegmentMembersQueryKey(
  options: Parameters<typeof client.shield_information_barrier_segment_members.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'shield_information_barrier_segment_members',
    '/shield_information_barrier_segment_members',
    keyArgs,
  ] as const
}

export function getShieldInformationBarrierSegmentMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.shield_information_barrier_segment_members.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barrier_segment_members.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.shield_information_barrier_segment_members.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.shield_information_barrier_segment_members.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShieldInformationBarrierSegmentMembersQueryKey>
  >({
    queryKey: getShieldInformationBarrierSegmentMembersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.shield_information_barrier_segment_members.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createShieldInformationBarrierSegmentMembers<
  TData = Extract<
    Awaited<ReturnType<typeof client.shield_information_barrier_segment_members.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barrier_segment_members.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.shield_information_barrier_segment_members.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShieldInformationBarrierSegmentMembersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shield_information_barrier_segment_members.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getShieldInformationBarrierSegmentMembersQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostShieldInformationBarrierSegmentMembersMutationKey() {
  return [
    'shield_information_barrier_segment_members',
    '/shield_information_barrier_segment_members',
    'POST',
  ] as const
}

export function getPostShieldInformationBarrierSegmentMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barrier_segment_members.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.shield_information_barrier_segment_members.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.shield_information_barrier_segment_members.post>[0]
      options?: Parameters<typeof client.shield_information_barrier_segment_members.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostShieldInformationBarrierSegmentMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shield_information_barrier_segment_members.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostShieldInformationBarrierSegmentMembers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barrier_segment_members.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.shield_information_barrier_segment_members.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.shield_information_barrier_segment_members.post>[0]
            options?: Parameters<typeof client.shield_information_barrier_segment_members.post>[1]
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
    const mutationDefaults = getPostShieldInformationBarrierSegmentMembersMutationOptions<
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

export function getShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionIdQueryKey(
  params: Parameters<typeof client.shield_information_barrier_segment_restrictions>[0],
) {
  return [
    'shield_information_barrier_segment_restrictions',
    '/shield_information_barrier_segment_restrictions/{shield_information_barrier_segment_restriction_id}',
    params,
  ] as const
}

export function getShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.shield_information_barrier_segment_restrictions>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.shield_information_barrier_segment_restrictions>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shield_information_barrier_segment_restrictions>[0],
  options?: Parameters<
    ReturnType<typeof client.shield_information_barrier_segment_restrictions>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.shield_information_barrier_segment_restrictions>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionIdQueryKey
    >
  >({
    queryKey:
      getShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionIdQueryKey(
        params,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shield_information_barrier_segment_restrictions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.shield_information_barrier_segment_restrictions>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.shield_information_barrier_segment_restrictions>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.shield_information_barrier_segment_restrictions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.shield_information_barrier_segment_restrictions>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionIdQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.shield_information_barrier_segment_restrictions>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionIdQueryOptions<
        TData,
        TError
      >(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionIdMutationKey() {
  return [
    'shield_information_barrier_segment_restrictions',
    '/shield_information_barrier_segment_restrictions/{shield_information_barrier_segment_restriction_id}',
    'DELETE',
  ] as const
}

export function getDeleteShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.shield_information_barrier_segment_restrictions>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.shield_information_barrier_segment_restrictions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.shield_information_barrier_segment_restrictions>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.shield_information_barrier_segment_restrictions>['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.shield_information_barrier_segment_restrictions>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .shield_information_barrier_segment_restrictions(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.shield_information_barrier_segment_restrictions>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.shield_information_barrier_segment_restrictions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.shield_information_barrier_segment_restrictions>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.shield_information_barrier_segment_restrictions>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.shield_information_barrier_segment_restrictions>['delete']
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
      getDeleteShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionIdMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getShieldInformationBarrierSegmentRestrictionsQueryKey(
  options: Parameters<typeof client.shield_information_barrier_segment_restrictions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'shield_information_barrier_segment_restrictions',
    '/shield_information_barrier_segment_restrictions',
    keyArgs,
  ] as const
}

export function getShieldInformationBarrierSegmentRestrictionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.shield_information_barrier_segment_restrictions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barrier_segment_restrictions.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.shield_information_barrier_segment_restrictions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.shield_information_barrier_segment_restrictions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShieldInformationBarrierSegmentRestrictionsQueryKey>
  >({
    queryKey: getShieldInformationBarrierSegmentRestrictionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.shield_information_barrier_segment_restrictions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createShieldInformationBarrierSegmentRestrictions<
  TData = Extract<
    Awaited<ReturnType<typeof client.shield_information_barrier_segment_restrictions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barrier_segment_restrictions.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.shield_information_barrier_segment_restrictions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShieldInformationBarrierSegmentRestrictionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shield_information_barrier_segment_restrictions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getShieldInformationBarrierSegmentRestrictionsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostShieldInformationBarrierSegmentRestrictionsMutationKey() {
  return [
    'shield_information_barrier_segment_restrictions',
    '/shield_information_barrier_segment_restrictions',
    'POST',
  ] as const
}

export function getPostShieldInformationBarrierSegmentRestrictionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.shield_information_barrier_segment_restrictions.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.shield_information_barrier_segment_restrictions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.shield_information_barrier_segment_restrictions.post>[0]
      options?: Parameters<typeof client.shield_information_barrier_segment_restrictions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostShieldInformationBarrierSegmentRestrictionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shield_information_barrier_segment_restrictions.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostShieldInformationBarrierSegmentRestrictions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.shield_information_barrier_segment_restrictions.post>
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
            Awaited<ReturnType<typeof client.shield_information_barrier_segment_restrictions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.shield_information_barrier_segment_restrictions.post>[0]
            options?: Parameters<
              typeof client.shield_information_barrier_segment_restrictions.post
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
    const mutationDefaults = getPostShieldInformationBarrierSegmentRestrictionsMutationOptions<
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

export function getDevicePinnersDevicePinnerIdQueryKey(
  params: Parameters<typeof client.device_pinners>[0],
) {
  return ['device_pinners', '/device_pinners/{device_pinner_id}', params] as const
}

export function getDevicePinnersDevicePinnerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.device_pinners>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device_pinners>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.device_pinners>[0],
  options?: Parameters<ReturnType<typeof client.device_pinners>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.device_pinners>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDevicePinnersDevicePinnerIdQueryKey>
  >({
    queryKey: getDevicePinnersDevicePinnerIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .device_pinners(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDevicePinnersDevicePinnerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.device_pinners>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device_pinners>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.device_pinners>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.device_pinners>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDevicePinnersDevicePinnerIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.device_pinners>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDevicePinnersDevicePinnerIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteDevicePinnersDevicePinnerIdMutationKey() {
  return ['device_pinners', '/device_pinners/{device_pinner_id}', 'DELETE'] as const
}

export function getDeleteDevicePinnersDevicePinnerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device_pinners>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.device_pinners>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.device_pinners>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.device_pinners>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.device_pinners>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDevicePinnersDevicePinnerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.device_pinners(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDevicePinnersDevicePinnerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device_pinners>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.device_pinners>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.device_pinners>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.device_pinners>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.device_pinners>['delete']>[1]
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
    const mutationDefaults = getDeleteDevicePinnersDevicePinnerIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getEnterprisesEnterpriseIdDevicePinnersQueryKey(
  params: Parameters<typeof client.enterprises>[0],
  options?: Parameters<ReturnType<typeof client.enterprises>['device_pinners']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enterprises', '/enterprises/{enterprise_id}/device_pinners', params, keyArgs] as const
}

export function getEnterprisesEnterpriseIdDevicePinnersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['device_pinners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['device_pinners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  options?: Parameters<ReturnType<typeof client.enterprises>['device_pinners']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.enterprises>['device_pinners']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnterprisesEnterpriseIdDevicePinnersQueryKey>
  >({
    queryKey: getEnterprisesEnterpriseIdDevicePinnersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .enterprises(params)
        .device_pinners.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEnterprisesEnterpriseIdDevicePinners<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['device_pinners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['device_pinners']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.enterprises>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.enterprises>['device_pinners']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEnterprisesEnterpriseIdDevicePinnersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.enterprises>['device_pinners']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEnterprisesEnterpriseIdDevicePinnersQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getTermsOfServicesQueryKey(
  options?: Parameters<typeof client.terms_of_services.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['terms_of_services', '/terms_of_services', keyArgs] as const
}

export function getTermsOfServicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.terms_of_services.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.terms_of_services.get>>['error'], null>,
>(options?: Parameters<typeof client.terms_of_services.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.terms_of_services.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTermsOfServicesQueryKey>
  >({
    queryKey: getTermsOfServicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.terms_of_services.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTermsOfServices<
  TData = Extract<
    Awaited<ReturnType<typeof client.terms_of_services.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.terms_of_services.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.terms_of_services.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTermsOfServicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.terms_of_services.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTermsOfServicesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostTermsOfServicesMutationKey() {
  return ['terms_of_services', '/terms_of_services', 'POST'] as const
}

export function getPostTermsOfServicesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.terms_of_services.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.terms_of_services.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.terms_of_services.post>[0]
      options?: Parameters<typeof client.terms_of_services.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTermsOfServicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.terms_of_services.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTermsOfServices<
  TError = Exclude<Awaited<ReturnType<typeof client.terms_of_services.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.terms_of_services.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.terms_of_services.post>[0]
            options?: Parameters<typeof client.terms_of_services.post>[1]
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
    const mutationDefaults = getPostTermsOfServicesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTermsOfServicesTermsOfServiceIdQueryKey(
  params: Parameters<typeof client.terms_of_services>[0],
) {
  return ['terms_of_services', '/terms_of_services/{terms_of_service_id}', params] as const
}

export function getTermsOfServicesTermsOfServiceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.terms_of_services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.terms_of_services>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.terms_of_services>[0],
  options?: Parameters<ReturnType<typeof client.terms_of_services>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.terms_of_services>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTermsOfServicesTermsOfServiceIdQueryKey>
  >({
    queryKey: getTermsOfServicesTermsOfServiceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .terms_of_services(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTermsOfServicesTermsOfServiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.terms_of_services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.terms_of_services>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.terms_of_services>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.terms_of_services>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTermsOfServicesTermsOfServiceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.terms_of_services>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTermsOfServicesTermsOfServiceIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutTermsOfServicesTermsOfServiceIdMutationKey() {
  return ['terms_of_services', '/terms_of_services/{terms_of_service_id}', 'PUT'] as const
}

export function getPutTermsOfServicesTermsOfServiceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.terms_of_services>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.terms_of_services>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.terms_of_services>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.terms_of_services>['put']>[0]
      options?: Parameters<ReturnType<typeof client.terms_of_services>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTermsOfServicesTermsOfServiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.terms_of_services(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutTermsOfServicesTermsOfServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.terms_of_services>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.terms_of_services>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.terms_of_services>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.terms_of_services>['put']>[0]
            options?: Parameters<ReturnType<typeof client.terms_of_services>['put']>[1]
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
    const mutationDefaults = getPutTermsOfServicesTermsOfServiceIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTermsOfServiceUserStatusesQueryKey(
  options: Parameters<typeof client.terms_of_service_user_statuses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['terms_of_service_user_statuses', '/terms_of_service_user_statuses', keyArgs] as const
}

export function getTermsOfServiceUserStatusesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.terms_of_service_user_statuses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.terms_of_service_user_statuses.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.terms_of_service_user_statuses.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.terms_of_service_user_statuses.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTermsOfServiceUserStatusesQueryKey>
  >({
    queryKey: getTermsOfServiceUserStatusesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.terms_of_service_user_statuses.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTermsOfServiceUserStatuses<
  TData = Extract<
    Awaited<ReturnType<typeof client.terms_of_service_user_statuses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.terms_of_service_user_statuses.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.terms_of_service_user_statuses.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTermsOfServiceUserStatusesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.terms_of_service_user_statuses.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getTermsOfServiceUserStatusesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostTermsOfServiceUserStatusesMutationKey() {
  return ['terms_of_service_user_statuses', '/terms_of_service_user_statuses', 'POST'] as const
}

export function getPostTermsOfServiceUserStatusesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.terms_of_service_user_statuses.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.terms_of_service_user_statuses.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.terms_of_service_user_statuses.post>[0]
      options?: Parameters<typeof client.terms_of_service_user_statuses.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTermsOfServiceUserStatusesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.terms_of_service_user_statuses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTermsOfServiceUserStatuses<
  TError = Exclude<
    Awaited<ReturnType<typeof client.terms_of_service_user_statuses.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.terms_of_service_user_statuses.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.terms_of_service_user_statuses.post>[0]
            options?: Parameters<typeof client.terms_of_service_user_statuses.post>[1]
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
    const mutationDefaults = getPostTermsOfServiceUserStatusesMutationOptions<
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

export function getPutTermsOfServiceUserStatusesTermsOfServiceUserStatusIdMutationKey() {
  return [
    'terms_of_service_user_statuses',
    '/terms_of_service_user_statuses/{terms_of_service_user_status_id}',
    'PUT',
  ] as const
}

export function getPutTermsOfServiceUserStatusesTermsOfServiceUserStatusIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.terms_of_service_user_statuses>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.terms_of_service_user_statuses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.terms_of_service_user_statuses>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.terms_of_service_user_statuses>['put']>[0]
      options?: Parameters<ReturnType<typeof client.terms_of_service_user_statuses>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTermsOfServiceUserStatusesTermsOfServiceUserStatusIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.terms_of_service_user_statuses(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutTermsOfServiceUserStatusesTermsOfServiceUserStatusId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.terms_of_service_user_statuses>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.terms_of_service_user_statuses>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.terms_of_service_user_statuses>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.terms_of_service_user_statuses>['put']>[0]
            options?: Parameters<ReturnType<typeof client.terms_of_service_user_statuses>['put']>[1]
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
      getPutTermsOfServiceUserStatusesTermsOfServiceUserStatusIdMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCollaborationWhitelistEntriesQueryKey(
  options?: Parameters<typeof client.collaboration_whitelist_entries.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['collaboration_whitelist_entries', '/collaboration_whitelist_entries', keyArgs] as const
}

export function getCollaborationWhitelistEntriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.collaboration_whitelist_entries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.collaboration_whitelist_entries.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.collaboration_whitelist_entries.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.collaboration_whitelist_entries.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollaborationWhitelistEntriesQueryKey>
  >({
    queryKey: getCollaborationWhitelistEntriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.collaboration_whitelist_entries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCollaborationWhitelistEntries<
  TData = Extract<
    Awaited<ReturnType<typeof client.collaboration_whitelist_entries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.collaboration_whitelist_entries.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.collaboration_whitelist_entries.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCollaborationWhitelistEntriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.collaboration_whitelist_entries.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollaborationWhitelistEntriesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostCollaborationWhitelistEntriesMutationKey() {
  return ['collaboration_whitelist_entries', '/collaboration_whitelist_entries', 'POST'] as const
}

export function getPostCollaborationWhitelistEntriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.collaboration_whitelist_entries.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.collaboration_whitelist_entries.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.collaboration_whitelist_entries.post>[0]
      options?: Parameters<typeof client.collaboration_whitelist_entries.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollaborationWhitelistEntriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collaboration_whitelist_entries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCollaborationWhitelistEntries<
  TError = Exclude<
    Awaited<ReturnType<typeof client.collaboration_whitelist_entries.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.collaboration_whitelist_entries.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.collaboration_whitelist_entries.post>[0]
            options?: Parameters<typeof client.collaboration_whitelist_entries.post>[1]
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
    const mutationDefaults = getPostCollaborationWhitelistEntriesMutationOptions<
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

export function getCollaborationWhitelistEntriesCollaborationWhitelistEntryIdQueryKey(
  params: Parameters<typeof client.collaboration_whitelist_entries>[0],
) {
  return [
    'collaboration_whitelist_entries',
    '/collaboration_whitelist_entries/{collaboration_whitelist_entry_id}',
    params,
  ] as const
}

export function getCollaborationWhitelistEntriesCollaborationWhitelistEntryIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collaboration_whitelist_entries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collaboration_whitelist_entries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collaboration_whitelist_entries>[0],
  options?: Parameters<ReturnType<typeof client.collaboration_whitelist_entries>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collaboration_whitelist_entries>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollaborationWhitelistEntriesCollaborationWhitelistEntryIdQueryKey>
  >({
    queryKey: getCollaborationWhitelistEntriesCollaborationWhitelistEntryIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collaboration_whitelist_entries(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCollaborationWhitelistEntriesCollaborationWhitelistEntryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collaboration_whitelist_entries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collaboration_whitelist_entries>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.collaboration_whitelist_entries>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collaboration_whitelist_entries>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCollaborationWhitelistEntriesCollaborationWhitelistEntryIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collaboration_whitelist_entries>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollaborationWhitelistEntriesCollaborationWhitelistEntryIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteCollaborationWhitelistEntriesCollaborationWhitelistEntryIdMutationKey() {
  return [
    'collaboration_whitelist_entries',
    '/collaboration_whitelist_entries/{collaboration_whitelist_entry_id}',
    'DELETE',
  ] as const
}

export function getDeleteCollaborationWhitelistEntriesCollaborationWhitelistEntryIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.collaboration_whitelist_entries>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.collaboration_whitelist_entries>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collaboration_whitelist_entries>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.collaboration_whitelist_entries>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.collaboration_whitelist_entries>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCollaborationWhitelistEntriesCollaborationWhitelistEntryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .collaboration_whitelist_entries(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteCollaborationWhitelistEntriesCollaborationWhitelistEntryId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.collaboration_whitelist_entries>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.collaboration_whitelist_entries>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.collaboration_whitelist_entries>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.collaboration_whitelist_entries>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.collaboration_whitelist_entries>['delete']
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
      getDeleteCollaborationWhitelistEntriesCollaborationWhitelistEntryIdMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCollaborationWhitelistExemptTargetsQueryKey(
  options?: Parameters<typeof client.collaboration_whitelist_exempt_targets.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'collaboration_whitelist_exempt_targets',
    '/collaboration_whitelist_exempt_targets',
    keyArgs,
  ] as const
}

export function getCollaborationWhitelistExemptTargetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.collaboration_whitelist_exempt_targets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.collaboration_whitelist_exempt_targets.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.collaboration_whitelist_exempt_targets.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.collaboration_whitelist_exempt_targets.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollaborationWhitelistExemptTargetsQueryKey>
  >({
    queryKey: getCollaborationWhitelistExemptTargetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.collaboration_whitelist_exempt_targets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCollaborationWhitelistExemptTargets<
  TData = Extract<
    Awaited<ReturnType<typeof client.collaboration_whitelist_exempt_targets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.collaboration_whitelist_exempt_targets.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.collaboration_whitelist_exempt_targets.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCollaborationWhitelistExemptTargetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.collaboration_whitelist_exempt_targets.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollaborationWhitelistExemptTargetsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostCollaborationWhitelistExemptTargetsMutationKey() {
  return [
    'collaboration_whitelist_exempt_targets',
    '/collaboration_whitelist_exempt_targets',
    'POST',
  ] as const
}

export function getPostCollaborationWhitelistExemptTargetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.collaboration_whitelist_exempt_targets.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.collaboration_whitelist_exempt_targets.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.collaboration_whitelist_exempt_targets.post>[0]
      options?: Parameters<typeof client.collaboration_whitelist_exempt_targets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollaborationWhitelistExemptTargetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collaboration_whitelist_exempt_targets.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostCollaborationWhitelistExemptTargets<
  TError = Exclude<
    Awaited<ReturnType<typeof client.collaboration_whitelist_exempt_targets.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.collaboration_whitelist_exempt_targets.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.collaboration_whitelist_exempt_targets.post>[0]
            options?: Parameters<typeof client.collaboration_whitelist_exempt_targets.post>[1]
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
    const mutationDefaults = getPostCollaborationWhitelistExemptTargetsMutationOptions<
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

export function getCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetIdQueryKey(
  params: Parameters<typeof client.collaboration_whitelist_exempt_targets>[0],
) {
  return [
    'collaboration_whitelist_exempt_targets',
    '/collaboration_whitelist_exempt_targets/{collaboration_whitelist_exempt_target_id}',
    params,
  ] as const
}

export function getCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collaboration_whitelist_exempt_targets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.collaboration_whitelist_exempt_targets>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.collaboration_whitelist_exempt_targets>[0],
  options?: Parameters<ReturnType<typeof client.collaboration_whitelist_exempt_targets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collaboration_whitelist_exempt_targets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetIdQueryKey
    >
  >({
    queryKey:
      getCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collaboration_whitelist_exempt_targets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collaboration_whitelist_exempt_targets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.collaboration_whitelist_exempt_targets>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.collaboration_whitelist_exempt_targets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.collaboration_whitelist_exempt_targets>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetIdQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collaboration_whitelist_exempt_targets>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetIdQueryOptions<
        TData,
        TError
      >(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetIdMutationKey() {
  return [
    'collaboration_whitelist_exempt_targets',
    '/collaboration_whitelist_exempt_targets/{collaboration_whitelist_exempt_target_id}',
    'DELETE',
  ] as const
}

export function getDeleteCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.collaboration_whitelist_exempt_targets>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.collaboration_whitelist_exempt_targets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.collaboration_whitelist_exempt_targets>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.collaboration_whitelist_exempt_targets>['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.collaboration_whitelist_exempt_targets>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .collaboration_whitelist_exempt_targets(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.collaboration_whitelist_exempt_targets>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.collaboration_whitelist_exempt_targets>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.collaboration_whitelist_exempt_targets>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.collaboration_whitelist_exempt_targets>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.collaboration_whitelist_exempt_targets>['delete']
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
      getDeleteCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetIdMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getStoragePoliciesQueryKey(
  options?: Parameters<typeof client.storage_policies.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['storage_policies', '/storage_policies', keyArgs] as const
}

export function getStoragePoliciesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.storage_policies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.storage_policies.get>>['error'], null>,
>(options?: Parameters<typeof client.storage_policies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.storage_policies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStoragePoliciesQueryKey>
  >({
    queryKey: getStoragePoliciesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.storage_policies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStoragePolicies<
  TData = Extract<Awaited<ReturnType<typeof client.storage_policies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.storage_policies.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.storage_policies.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getStoragePoliciesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.storage_policies.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStoragePoliciesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getStoragePoliciesStoragePolicyIdQueryKey(
  params: Parameters<typeof client.storage_policies>[0],
) {
  return ['storage_policies', '/storage_policies/{storage_policy_id}', params] as const
}

export function getStoragePoliciesStoragePolicyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.storage_policies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.storage_policies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.storage_policies>[0],
  options?: Parameters<ReturnType<typeof client.storage_policies>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.storage_policies>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStoragePoliciesStoragePolicyIdQueryKey>
  >({
    queryKey: getStoragePoliciesStoragePolicyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .storage_policies(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStoragePoliciesStoragePolicyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.storage_policies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.storage_policies>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.storage_policies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.storage_policies>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStoragePoliciesStoragePolicyIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.storage_policies>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStoragePoliciesStoragePolicyIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getStoragePolicyAssignmentsQueryKey(
  options: Parameters<typeof client.storage_policy_assignments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['storage_policy_assignments', '/storage_policy_assignments', keyArgs] as const
}

export function getStoragePolicyAssignmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.storage_policy_assignments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.storage_policy_assignments.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.storage_policy_assignments.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.storage_policy_assignments.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStoragePolicyAssignmentsQueryKey>
  >({
    queryKey: getStoragePolicyAssignmentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.storage_policy_assignments.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStoragePolicyAssignments<
  TData = Extract<
    Awaited<ReturnType<typeof client.storage_policy_assignments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.storage_policy_assignments.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.storage_policy_assignments.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStoragePolicyAssignmentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.storage_policy_assignments.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getStoragePolicyAssignmentsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostStoragePolicyAssignmentsMutationKey() {
  return ['storage_policy_assignments', '/storage_policy_assignments', 'POST'] as const
}

export function getPostStoragePolicyAssignmentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.storage_policy_assignments.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.storage_policy_assignments.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.storage_policy_assignments.post>[0]
      options?: Parameters<typeof client.storage_policy_assignments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStoragePolicyAssignmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.storage_policy_assignments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStoragePolicyAssignments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.storage_policy_assignments.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.storage_policy_assignments.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.storage_policy_assignments.post>[0]
            options?: Parameters<typeof client.storage_policy_assignments.post>[1]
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
    const mutationDefaults = getPostStoragePolicyAssignmentsMutationOptions<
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

export function getStoragePolicyAssignmentsStoragePolicyAssignmentIdQueryKey(
  params: Parameters<typeof client.storage_policy_assignments>[0],
) {
  return [
    'storage_policy_assignments',
    '/storage_policy_assignments/{storage_policy_assignment_id}',
    params,
  ] as const
}

export function getStoragePolicyAssignmentsStoragePolicyAssignmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.storage_policy_assignments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.storage_policy_assignments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.storage_policy_assignments>[0],
  options?: Parameters<ReturnType<typeof client.storage_policy_assignments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.storage_policy_assignments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStoragePolicyAssignmentsStoragePolicyAssignmentIdQueryKey>
  >({
    queryKey: getStoragePolicyAssignmentsStoragePolicyAssignmentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .storage_policy_assignments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStoragePolicyAssignmentsStoragePolicyAssignmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.storage_policy_assignments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.storage_policy_assignments>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.storage_policy_assignments>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.storage_policy_assignments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStoragePolicyAssignmentsStoragePolicyAssignmentIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.storage_policy_assignments>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStoragePolicyAssignmentsStoragePolicyAssignmentIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutStoragePolicyAssignmentsStoragePolicyAssignmentIdMutationKey() {
  return [
    'storage_policy_assignments',
    '/storage_policy_assignments/{storage_policy_assignment_id}',
    'PUT',
  ] as const
}

export function getPutStoragePolicyAssignmentsStoragePolicyAssignmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.storage_policy_assignments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.storage_policy_assignments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.storage_policy_assignments>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.storage_policy_assignments>['put']>[0]
      options?: Parameters<ReturnType<typeof client.storage_policy_assignments>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutStoragePolicyAssignmentsStoragePolicyAssignmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.storage_policy_assignments(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutStoragePolicyAssignmentsStoragePolicyAssignmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.storage_policy_assignments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.storage_policy_assignments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.storage_policy_assignments>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.storage_policy_assignments>['put']>[0]
            options?: Parameters<ReturnType<typeof client.storage_policy_assignments>['put']>[1]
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
    const mutationDefaults = getPutStoragePolicyAssignmentsStoragePolicyAssignmentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteStoragePolicyAssignmentsStoragePolicyAssignmentIdMutationKey() {
  return [
    'storage_policy_assignments',
    '/storage_policy_assignments/{storage_policy_assignment_id}',
    'DELETE',
  ] as const
}

export function getDeleteStoragePolicyAssignmentsStoragePolicyAssignmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.storage_policy_assignments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.storage_policy_assignments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.storage_policy_assignments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.storage_policy_assignments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.storage_policy_assignments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteStoragePolicyAssignmentsStoragePolicyAssignmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.storage_policy_assignments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteStoragePolicyAssignmentsStoragePolicyAssignmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.storage_policy_assignments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.storage_policy_assignments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.storage_policy_assignments>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.storage_policy_assignments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.storage_policy_assignments>['delete']>[1]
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
      getDeleteStoragePolicyAssignmentsStoragePolicyAssignmentIdMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostZipDownloadsMutationKey() {
  return ['zip_downloads', '/zip_downloads', 'POST'] as const
}

export function getPostZipDownloadsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.zip_downloads.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.zip_downloads.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.zip_downloads.post>[0]
      options?: Parameters<typeof client.zip_downloads.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostZipDownloadsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.zip_downloads.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostZipDownloads<
  TError = Exclude<Awaited<ReturnType<typeof client.zip_downloads.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.zip_downloads.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.zip_downloads.post>[0]
            options?: Parameters<typeof client.zip_downloads.post>[1]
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
    const mutationDefaults = getPostZipDownloadsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getZipDownloadsZipDownloadIdContentQueryKey(
  params: Parameters<typeof client.zip_downloads>[0],
) {
  return ['zip_downloads', '/zip_downloads/{zip_download_id}/content', params] as const
}

export function getZipDownloadsZipDownloadIdContentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.zip_downloads>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.zip_downloads>['content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.zip_downloads>[0],
  options?: Parameters<ReturnType<typeof client.zip_downloads>['content']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.zip_downloads>['content']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getZipDownloadsZipDownloadIdContentQueryKey>
  >({
    queryKey: getZipDownloadsZipDownloadIdContentQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .zip_downloads(params)
        .content.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createZipDownloadsZipDownloadIdContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.zip_downloads>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.zip_downloads>['content']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.zip_downloads>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.zip_downloads>['content']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getZipDownloadsZipDownloadIdContentQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.zip_downloads>['content']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getZipDownloadsZipDownloadIdContentQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getZipDownloadsZipDownloadIdStatusQueryKey(
  params: Parameters<typeof client.zip_downloads>[0],
) {
  return ['zip_downloads', '/zip_downloads/{zip_download_id}/status', params] as const
}

export function getZipDownloadsZipDownloadIdStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.zip_downloads>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.zip_downloads>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.zip_downloads>[0],
  options?: Parameters<ReturnType<typeof client.zip_downloads>['status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.zip_downloads>['status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getZipDownloadsZipDownloadIdStatusQueryKey>
  >({
    queryKey: getZipDownloadsZipDownloadIdStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .zip_downloads(params)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createZipDownloadsZipDownloadIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.zip_downloads>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.zip_downloads>['status']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.zip_downloads>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.zip_downloads>['status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getZipDownloadsZipDownloadIdStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.zip_downloads>['status']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getZipDownloadsZipDownloadIdStatusQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostSignRequestsSignRequestIdCancelMutationKey() {
  return ['sign_requests', '/sign_requests/{sign_request_id}/cancel', 'POST'] as const
}

export function getPostSignRequestsSignRequestIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sign_requests>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sign_requests>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sign_requests>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sign_requests>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sign_requests>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSignRequestsSignRequestIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sign_requests(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSignRequestsSignRequestIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sign_requests>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sign_requests>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sign_requests>['cancel']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sign_requests>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sign_requests>['cancel']['post']>[1]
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
    const mutationDefaults = getPostSignRequestsSignRequestIdCancelMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSignRequestsSignRequestIdResendMutationKey() {
  return ['sign_requests', '/sign_requests/{sign_request_id}/resend', 'POST'] as const
}

export function getPostSignRequestsSignRequestIdResendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sign_requests>['resend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sign_requests>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sign_requests>['resend']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sign_requests>['resend']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sign_requests>['resend']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSignRequestsSignRequestIdResendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sign_requests(params).resend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSignRequestsSignRequestIdResend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sign_requests>['resend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sign_requests>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sign_requests>['resend']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sign_requests>['resend']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sign_requests>['resend']['post']>[1]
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
    const mutationDefaults = getPostSignRequestsSignRequestIdResendMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSignRequestsSignRequestIdQueryKey(
  params: Parameters<typeof client.sign_requests>[0],
) {
  return ['sign_requests', '/sign_requests/{sign_request_id}', params] as const
}

export function getSignRequestsSignRequestIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sign_requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sign_requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sign_requests>[0],
  options?: Parameters<ReturnType<typeof client.sign_requests>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sign_requests>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSignRequestsSignRequestIdQueryKey>
  >({
    queryKey: getSignRequestsSignRequestIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sign_requests(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSignRequestsSignRequestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sign_requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sign_requests>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sign_requests>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sign_requests>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSignRequestsSignRequestIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sign_requests>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSignRequestsSignRequestIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSignRequestsQueryKey(options?: Parameters<typeof client.sign_requests.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sign_requests', '/sign_requests', keyArgs] as const
}

export function getSignRequestsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sign_requests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sign_requests.get>>['error'], null>,
>(options?: Parameters<typeof client.sign_requests.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sign_requests.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSignRequestsQueryKey>
  >({
    queryKey: getSignRequestsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sign_requests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSignRequests<
  TData = Extract<Awaited<ReturnType<typeof client.sign_requests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sign_requests.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.sign_requests.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSignRequestsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sign_requests.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSignRequestsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSignRequestsMutationKey() {
  return ['sign_requests', '/sign_requests', 'POST'] as const
}

export function getPostSignRequestsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sign_requests.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sign_requests.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sign_requests.post>[0]
      options?: Parameters<typeof client.sign_requests.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSignRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sign_requests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSignRequests<
  TError = Exclude<Awaited<ReturnType<typeof client.sign_requests.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sign_requests.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sign_requests.post>[0]
            options?: Parameters<typeof client.sign_requests.post>[1]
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
    const mutationDefaults = getPostSignRequestsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getWorkflowsQueryKey(options: Parameters<typeof client.workflows.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workflows', '/workflows', keyArgs] as const
}

export function getWorkflowsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.workflows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.workflows.get>>['error'], null>,
>(options: Parameters<typeof client.workflows.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.workflows.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWorkflowsQueryKey>
  >({
    queryKey: getWorkflowsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.workflows.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWorkflows<
  TData = Extract<Awaited<ReturnType<typeof client.workflows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.workflows.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.workflows.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getWorkflowsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.workflows.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getWorkflowsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostWorkflowsWorkflowIdStartMutationKey() {
  return ['workflows', '/workflows/{workflow_id}/start', 'POST'] as const
}

export function getPostWorkflowsWorkflowIdStartMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.workflows>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workflows>['start']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.workflows>['start']['post']>[0]
      options?: Parameters<ReturnType<typeof client.workflows>['start']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkflowsWorkflowIdStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workflows(params).start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWorkflowsWorkflowIdStart<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.workflows>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workflows>['start']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.workflows>['start']['post']>[0]
            options?: Parameters<ReturnType<typeof client.workflows>['start']['post']>[1]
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
    const mutationDefaults = getPostWorkflowsWorkflowIdStartMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSignTemplatesQueryKey(
  options?: Parameters<typeof client.sign_templates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sign_templates', '/sign_templates', keyArgs] as const
}

export function getSignTemplatesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sign_templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sign_templates.get>>['error'], null>,
>(options?: Parameters<typeof client.sign_templates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sign_templates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSignTemplatesQueryKey>
  >({
    queryKey: getSignTemplatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sign_templates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSignTemplates<
  TData = Extract<Awaited<ReturnType<typeof client.sign_templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sign_templates.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.sign_templates.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSignTemplatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sign_templates.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSignTemplatesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSignTemplatesTemplateIdQueryKey(
  params: Parameters<typeof client.sign_templates>[0],
) {
  return ['sign_templates', '/sign_templates/{template_id}', params] as const
}

export function getSignTemplatesTemplateIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sign_templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sign_templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sign_templates>[0],
  options?: Parameters<ReturnType<typeof client.sign_templates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sign_templates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSignTemplatesTemplateIdQueryKey>
  >({
    queryKey: getSignTemplatesTemplateIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sign_templates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSignTemplatesTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sign_templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sign_templates>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sign_templates>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sign_templates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSignTemplatesTemplateIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sign_templates>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSignTemplatesTemplateIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getIntegrationMappingsSlackQueryKey(
  options?: Parameters<typeof client.integration_mappings.slack.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['integration_mappings', '/integration_mappings/slack', keyArgs] as const
}

export function getIntegrationMappingsSlackQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.integration_mappings.slack.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.integration_mappings.slack.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.integration_mappings.slack.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.integration_mappings.slack.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIntegrationMappingsSlackQueryKey>
  >({
    queryKey: getIntegrationMappingsSlackQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.integration_mappings.slack.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createIntegrationMappingsSlack<
  TData = Extract<
    Awaited<ReturnType<typeof client.integration_mappings.slack.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.integration_mappings.slack.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.integration_mappings.slack.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIntegrationMappingsSlackQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.integration_mappings.slack.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIntegrationMappingsSlackQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostIntegrationMappingsSlackMutationKey() {
  return ['integration_mappings', '/integration_mappings/slack', 'POST'] as const
}

export function getPostIntegrationMappingsSlackMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.integration_mappings.slack.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.integration_mappings.slack.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.integration_mappings.slack.post>[0]
      options?: Parameters<typeof client.integration_mappings.slack.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIntegrationMappingsSlackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.integration_mappings.slack.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIntegrationMappingsSlack<
  TError = Exclude<
    Awaited<ReturnType<typeof client.integration_mappings.slack.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.integration_mappings.slack.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.integration_mappings.slack.post>[0]
            options?: Parameters<typeof client.integration_mappings.slack.post>[1]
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
    const mutationDefaults = getPostIntegrationMappingsSlackMutationOptions<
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

export function getPutIntegrationMappingsSlackIntegrationMappingIdMutationKey() {
  return [
    'integration_mappings',
    '/integration_mappings/slack/{integration_mapping_id}',
    'PUT',
  ] as const
}

export function getPutIntegrationMappingsSlackIntegrationMappingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integration_mappings.slack>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.integration_mappings.slack>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.integration_mappings.slack>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.integration_mappings.slack>['put']>[0]
      options?: Parameters<ReturnType<typeof client.integration_mappings.slack>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIntegrationMappingsSlackIntegrationMappingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.integration_mappings.slack(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutIntegrationMappingsSlackIntegrationMappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integration_mappings.slack>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.integration_mappings.slack>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.integration_mappings.slack>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.integration_mappings.slack>['put']>[0]
            options?: Parameters<ReturnType<typeof client.integration_mappings.slack>['put']>[1]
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
    const mutationDefaults = getPutIntegrationMappingsSlackIntegrationMappingIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteIntegrationMappingsSlackIntegrationMappingIdMutationKey() {
  return [
    'integration_mappings',
    '/integration_mappings/slack/{integration_mapping_id}',
    'DELETE',
  ] as const
}

export function getDeleteIntegrationMappingsSlackIntegrationMappingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integration_mappings.slack>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.integration_mappings.slack>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.integration_mappings.slack>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.integration_mappings.slack>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.integration_mappings.slack>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIntegrationMappingsSlackIntegrationMappingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.integration_mappings.slack(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteIntegrationMappingsSlackIntegrationMappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integration_mappings.slack>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.integration_mappings.slack>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.integration_mappings.slack>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.integration_mappings.slack>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.integration_mappings.slack>['delete']>[1]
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
    const mutationDefaults = getDeleteIntegrationMappingsSlackIntegrationMappingIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getIntegrationMappingsTeamsQueryKey(
  options?: Parameters<typeof client.integration_mappings.teams.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['integration_mappings', '/integration_mappings/teams', keyArgs] as const
}

export function getIntegrationMappingsTeamsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.integration_mappings.teams.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.integration_mappings.teams.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.integration_mappings.teams.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.integration_mappings.teams.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIntegrationMappingsTeamsQueryKey>
  >({
    queryKey: getIntegrationMappingsTeamsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.integration_mappings.teams.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createIntegrationMappingsTeams<
  TData = Extract<
    Awaited<ReturnType<typeof client.integration_mappings.teams.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.integration_mappings.teams.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.integration_mappings.teams.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIntegrationMappingsTeamsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.integration_mappings.teams.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIntegrationMappingsTeamsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostIntegrationMappingsTeamsMutationKey() {
  return ['integration_mappings', '/integration_mappings/teams', 'POST'] as const
}

export function getPostIntegrationMappingsTeamsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.integration_mappings.teams.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.integration_mappings.teams.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.integration_mappings.teams.post>[0]
      options?: Parameters<typeof client.integration_mappings.teams.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIntegrationMappingsTeamsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.integration_mappings.teams.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIntegrationMappingsTeams<
  TError = Exclude<
    Awaited<ReturnType<typeof client.integration_mappings.teams.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.integration_mappings.teams.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.integration_mappings.teams.post>[0]
            options?: Parameters<typeof client.integration_mappings.teams.post>[1]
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
    const mutationDefaults = getPostIntegrationMappingsTeamsMutationOptions<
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

export function getPutIntegrationMappingsTeamsIntegrationMappingIdMutationKey() {
  return [
    'integration_mappings',
    '/integration_mappings/teams/{integration_mapping_id}',
    'PUT',
  ] as const
}

export function getPutIntegrationMappingsTeamsIntegrationMappingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integration_mappings.teams>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.integration_mappings.teams>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.integration_mappings.teams>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.integration_mappings.teams>['put']>[0]
      options?: Parameters<ReturnType<typeof client.integration_mappings.teams>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIntegrationMappingsTeamsIntegrationMappingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.integration_mappings.teams(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutIntegrationMappingsTeamsIntegrationMappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integration_mappings.teams>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.integration_mappings.teams>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.integration_mappings.teams>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.integration_mappings.teams>['put']>[0]
            options?: Parameters<ReturnType<typeof client.integration_mappings.teams>['put']>[1]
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
    const mutationDefaults = getPutIntegrationMappingsTeamsIntegrationMappingIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteIntegrationMappingsTeamsIntegrationMappingIdMutationKey() {
  return [
    'integration_mappings',
    '/integration_mappings/teams/{integration_mapping_id}',
    'DELETE',
  ] as const
}

export function getDeleteIntegrationMappingsTeamsIntegrationMappingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integration_mappings.teams>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.integration_mappings.teams>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.integration_mappings.teams>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.integration_mappings.teams>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.integration_mappings.teams>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIntegrationMappingsTeamsIntegrationMappingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.integration_mappings.teams(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteIntegrationMappingsTeamsIntegrationMappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integration_mappings.teams>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.integration_mappings.teams>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.integration_mappings.teams>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.integration_mappings.teams>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.integration_mappings.teams>['delete']>[1]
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
    const mutationDefaults = getDeleteIntegrationMappingsTeamsIntegrationMappingIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAiAskMutationKey() {
  return ['ai', '/ai/ask', 'POST'] as const
}

export function getPostAiAskMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ai.ask.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ai.ask.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ai.ask.post>[0]
      options?: Parameters<typeof client.ai.ask.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAiAskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ai.ask.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAiAsk<
  TError = Exclude<Awaited<ReturnType<typeof client.ai.ask.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ai.ask.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ai.ask.post>[0]
            options?: Parameters<typeof client.ai.ask.post>[1]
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
    const mutationDefaults = getPostAiAskMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAiTextGenMutationKey() {
  return ['ai', '/ai/text_gen', 'POST'] as const
}

export function getPostAiTextGenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ai.text_gen.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ai.text_gen.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ai.text_gen.post>[0]
      options?: Parameters<typeof client.ai.text_gen.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAiTextGenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ai.text_gen.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAiTextGen<
  TError = Exclude<Awaited<ReturnType<typeof client.ai.text_gen.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ai.text_gen.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ai.text_gen.post>[0]
            options?: Parameters<typeof client.ai.text_gen.post>[1]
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
    const mutationDefaults = getPostAiTextGenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAiAgentDefaultQueryKey(
  options: Parameters<typeof client.ai_agent_default.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ai_agent_default', '/ai_agent_default', keyArgs] as const
}

export function getAiAgentDefaultQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ai_agent_default.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ai_agent_default.get>>['error'], null>,
>(options: Parameters<typeof client.ai_agent_default.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ai_agent_default.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAiAgentDefaultQueryKey>
  >({
    queryKey: getAiAgentDefaultQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ai_agent_default.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAiAgentDefault<
  TData = Extract<Awaited<ReturnType<typeof client.ai_agent_default.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ai_agent_default.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ai_agent_default.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAiAgentDefaultQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ai_agent_default.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAiAgentDefaultQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAiExtractMutationKey() {
  return ['ai', '/ai/extract', 'POST'] as const
}

export function getPostAiExtractMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ai.extract.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ai.extract.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ai.extract.post>[0]
      options?: Parameters<typeof client.ai.extract.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAiExtractMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ai.extract.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAiExtract<
  TError = Exclude<Awaited<ReturnType<typeof client.ai.extract.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ai.extract.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ai.extract.post>[0]
            options?: Parameters<typeof client.ai.extract.post>[1]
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
    const mutationDefaults = getPostAiExtractMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAiExtractStructuredMutationKey() {
  return ['ai', '/ai/extract_structured', 'POST'] as const
}

export function getPostAiExtractStructuredMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ai.extract_structured.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ai.extract_structured.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ai.extract_structured.post>[0]
      options?: Parameters<typeof client.ai.extract_structured.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAiExtractStructuredMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ai.extract_structured.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAiExtractStructured<
  TError = Exclude<Awaited<ReturnType<typeof client.ai.extract_structured.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ai.extract_structured.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ai.extract_structured.post>[0]
            options?: Parameters<typeof client.ai.extract_structured.post>[1]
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
    const mutationDefaults = getPostAiExtractStructuredMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAiAgentsQueryKey(options?: Parameters<typeof client.ai_agents.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ai_agents', '/ai_agents', keyArgs] as const
}

export function getAiAgentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ai_agents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ai_agents.get>>['error'], null>,
>(options?: Parameters<typeof client.ai_agents.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ai_agents.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAiAgentsQueryKey>
  >({
    queryKey: getAiAgentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ai_agents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAiAgents<
  TData = Extract<Awaited<ReturnType<typeof client.ai_agents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ai_agents.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ai_agents.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAiAgentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ai_agents.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAiAgentsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAiAgentsMutationKey() {
  return ['ai_agents', '/ai_agents', 'POST'] as const
}

export function getPostAiAgentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ai_agents.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ai_agents.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ai_agents.post>[0]
      options?: Parameters<typeof client.ai_agents.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAiAgentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ai_agents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAiAgents<
  TError = Exclude<Awaited<ReturnType<typeof client.ai_agents.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ai_agents.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ai_agents.post>[0]
            options?: Parameters<typeof client.ai_agents.post>[1]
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
    const mutationDefaults = getPostAiAgentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAiAgentsAgentIdQueryKey(
  params: Parameters<typeof client.ai_agents>[0],
  options?: Parameters<ReturnType<typeof client.ai_agents>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ai_agents', '/ai_agents/{agent_id}', params, keyArgs] as const
}

export function getAiAgentsAgentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ai_agents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ai_agents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ai_agents>[0],
  options?: Parameters<ReturnType<typeof client.ai_agents>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ai_agents>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAiAgentsAgentIdQueryKey>
  >({
    queryKey: getAiAgentsAgentIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ai_agents(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAiAgentsAgentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ai_agents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ai_agents>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.ai_agents>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ai_agents>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAiAgentsAgentIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ai_agents>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAiAgentsAgentIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutAiAgentsAgentIdMutationKey() {
  return ['ai_agents', '/ai_agents/{agent_id}', 'PUT'] as const
}

export function getPutAiAgentsAgentIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ai_agents>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ai_agents>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ai_agents>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ai_agents>['put']>[0]
      options?: Parameters<ReturnType<typeof client.ai_agents>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAiAgentsAgentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ai_agents(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAiAgentsAgentId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ai_agents>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ai_agents>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ai_agents>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.ai_agents>['put']>[0]
            options?: Parameters<ReturnType<typeof client.ai_agents>['put']>[1]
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
    const mutationDefaults = getPutAiAgentsAgentIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteAiAgentsAgentIdMutationKey() {
  return ['ai_agents', '/ai_agents/{agent_id}', 'DELETE'] as const
}

export function getDeleteAiAgentsAgentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai_agents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ai_agents>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ai_agents>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ai_agents>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.ai_agents>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAiAgentsAgentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ai_agents(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAiAgentsAgentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai_agents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ai_agents>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ai_agents>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.ai_agents>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.ai_agents>['delete']>[1]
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
    const mutationDefaults = getDeleteAiAgentsAgentIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostMetadataTaxonomiesMutationKey() {
  return ['metadata_taxonomies', '/metadata_taxonomies', 'POST'] as const
}

export function getPostMetadataTaxonomiesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.metadata_taxonomies.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.metadata_taxonomies.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.metadata_taxonomies.post>[0]
      options?: Parameters<typeof client.metadata_taxonomies.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMetadataTaxonomiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.metadata_taxonomies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMetadataTaxonomies<
  TError = Exclude<Awaited<ReturnType<typeof client.metadata_taxonomies.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.metadata_taxonomies.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.metadata_taxonomies.post>[0]
            options?: Parameters<typeof client.metadata_taxonomies.post>[1]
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
    const mutationDefaults = getPostMetadataTaxonomiesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMetadataTaxonomiesNamespaceQueryKey(
  params: Parameters<typeof client.metadata_taxonomies>[0],
  options?: Parameters<ReturnType<typeof client.metadata_taxonomies>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metadata_taxonomies', '/metadata_taxonomies/{namespace}', params, keyArgs] as const
}

export function getMetadataTaxonomiesNamespaceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metadata_taxonomies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata_taxonomies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata_taxonomies>[0],
  options?: Parameters<ReturnType<typeof client.metadata_taxonomies>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.metadata_taxonomies>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetadataTaxonomiesNamespaceQueryKey>
  >({
    queryKey: getMetadataTaxonomiesNamespaceQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .metadata_taxonomies(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMetadataTaxonomiesNamespace<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metadata_taxonomies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata_taxonomies>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.metadata_taxonomies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.metadata_taxonomies>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetadataTaxonomiesNamespaceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.metadata_taxonomies>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMetadataTaxonomiesNamespaceQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getMetadataTaxonomiesNamespaceTaxonomyKeyQueryKey(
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

export function getMetadataTaxonomiesNamespaceTaxonomyKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata_taxonomies>[0],
  params2: Parameters<ReturnType<typeof client.metadata_taxonomies>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetadataTaxonomiesNamespaceTaxonomyKeyQueryKey>
  >({
    queryKey: getMetadataTaxonomiesNamespaceTaxonomyKeyQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .metadata_taxonomies(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMetadataTaxonomiesNamespaceTaxonomyKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.metadata_taxonomies>[0],
  params2: () => Parameters<ReturnType<typeof client.metadata_taxonomies>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetadataTaxonomiesNamespaceTaxonomyKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMetadataTaxonomiesNamespaceTaxonomyKeyQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteMetadataTaxonomiesNamespaceTaxonomyKeyMutationKey() {
  return [
    'metadata_taxonomies',
    '/metadata_taxonomies/{namespace}/{taxonomy_key}',
    'DELETE',
  ] as const
}

export function getDeleteMetadataTaxonomiesNamespaceTaxonomyKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.metadata_taxonomies>[0],
  params2: Parameters<ReturnType<typeof client.metadata_taxonomies>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMetadataTaxonomiesNamespaceTaxonomyKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .metadata_taxonomies(params)(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteMetadataTaxonomiesNamespaceTaxonomyKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.metadata_taxonomies>[0],
  params2: () => Parameters<ReturnType<typeof client.metadata_taxonomies>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.metadata_taxonomies>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.metadata_taxonomies>>['delete']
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
    const mutationDefaults = getDeleteMetadataTaxonomiesNamespaceTaxonomyKeyMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchMetadataTaxonomiesNamespaceTaxonomyKeyMutationKey() {
  return [
    'metadata_taxonomies',
    '/metadata_taxonomies/{namespace}/{taxonomy_key}',
    'PATCH',
  ] as const
}

export function getPatchMetadataTaxonomiesNamespaceTaxonomyKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.metadata_taxonomies>[0],
  params2: Parameters<ReturnType<typeof client.metadata_taxonomies>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMetadataTaxonomiesNamespaceTaxonomyKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.metadata_taxonomies(params)(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchMetadataTaxonomiesNamespaceTaxonomyKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.metadata_taxonomies>[0],
  params2: () => Parameters<ReturnType<typeof client.metadata_taxonomies>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.metadata_taxonomies>>['patch']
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
    const mutationDefaults = getPatchMetadataTaxonomiesNamespaceTaxonomyKeyMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostMetadataTaxonomiesNamespaceTaxonomyKeyLevelsMutationKey() {
  return [
    'metadata_taxonomies',
    '/metadata_taxonomies/{namespace}/{taxonomy_key}/levels',
    'POST',
  ] as const
}

export function getPostMetadataTaxonomiesNamespaceTaxonomyKeyLevelsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.metadata_taxonomies>[0],
  params2: Parameters<ReturnType<typeof client.metadata_taxonomies>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMetadataTaxonomiesNamespaceTaxonomyKeyLevelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .metadata_taxonomies(params)(params2)
        .levels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMetadataTaxonomiesNamespaceTaxonomyKeyLevels<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.metadata_taxonomies>[0],
  params2: () => Parameters<ReturnType<typeof client.metadata_taxonomies>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels']['post']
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
    const mutationDefaults = getPostMetadataTaxonomiesNamespaceTaxonomyKeyLevelsMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchMetadataTaxonomiesNamespaceTaxonomyKeyLevelsLevelIndexMutationKey() {
  return [
    'metadata_taxonomies',
    '/metadata_taxonomies/{namespace}/{taxonomy_key}/levels/{level_index}',
    'PATCH',
  ] as const
}

export function getPatchMetadataTaxonomiesNamespaceTaxonomyKeyLevelsLevelIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.metadata_taxonomies>[0],
  params2: Parameters<ReturnType<typeof client.metadata_taxonomies>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMetadataTaxonomiesNamespaceTaxonomyKeyLevelsLevelIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .metadata_taxonomies(params)(params2)
        .levels(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchMetadataTaxonomiesNamespaceTaxonomyKeyLevelsLevelIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.metadata_taxonomies>[0],
  params2: () => Parameters<ReturnType<typeof client.metadata_taxonomies>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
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
      getPatchMetadataTaxonomiesNamespaceTaxonomyKeyLevelsLevelIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostMetadataTaxonomiesNamespaceTaxonomyKeyLevelsAppendMutationKey() {
  return [
    'metadata_taxonomies',
    '/metadata_taxonomies/{namespace}/{taxonomy_key}/levels:append',
    'POST',
  ] as const
}

export function getPostMetadataTaxonomiesNamespaceTaxonomyKeyLevelsAppendMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels:append']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.metadata_taxonomies>[0],
  params2: Parameters<ReturnType<typeof client.metadata_taxonomies>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels:append']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels:append']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels:append']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMetadataTaxonomiesNamespaceTaxonomyKeyLevelsAppendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .metadata_taxonomies(params)(params2)
        ['levels:append'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMetadataTaxonomiesNamespaceTaxonomyKeyLevelsAppend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels:append']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.metadata_taxonomies>[0],
  params2: () => Parameters<ReturnType<typeof client.metadata_taxonomies>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels:append']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels:append']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels:append']['post']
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
      getPostMetadataTaxonomiesNamespaceTaxonomyKeyLevelsAppendMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostMetadataTaxonomiesNamespaceTaxonomyKeyLevelsTrimMutationKey() {
  return [
    'metadata_taxonomies',
    '/metadata_taxonomies/{namespace}/{taxonomy_key}/levels:trim',
    'POST',
  ] as const
}

export function getPostMetadataTaxonomiesNamespaceTaxonomyKeyLevelsTrimMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels:trim']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.metadata_taxonomies>[0],
  params2: Parameters<ReturnType<typeof client.metadata_taxonomies>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels:trim']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels:trim']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels:trim']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMetadataTaxonomiesNamespaceTaxonomyKeyLevelsTrimMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .metadata_taxonomies(params)(params2)
        ['levels:trim'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMetadataTaxonomiesNamespaceTaxonomyKeyLevelsTrim<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels:trim']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.metadata_taxonomies>[0],
  params2: () => Parameters<ReturnType<typeof client.metadata_taxonomies>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels:trim']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels:trim']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels:trim']['post']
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
    const mutationDefaults = getPostMetadataTaxonomiesNamespaceTaxonomyKeyLevelsTrimMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMetadataTaxonomiesNamespaceTaxonomyKeyNodesQueryKey(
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

export function getMetadataTaxonomiesNamespaceTaxonomyKeyNodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata_taxonomies>[0],
  params2: Parameters<ReturnType<typeof client.metadata_taxonomies>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetadataTaxonomiesNamespaceTaxonomyKeyNodesQueryKey>
  >({
    queryKey: getMetadataTaxonomiesNamespaceTaxonomyKeyNodesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .metadata_taxonomies(params)(params2)
        .nodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMetadataTaxonomiesNamespaceTaxonomyKeyNodes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.metadata_taxonomies>[0],
  params2: () => Parameters<ReturnType<typeof client.metadata_taxonomies>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetadataTaxonomiesNamespaceTaxonomyKeyNodesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMetadataTaxonomiesNamespaceTaxonomyKeyNodesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostMetadataTaxonomiesNamespaceTaxonomyKeyNodesMutationKey() {
  return [
    'metadata_taxonomies',
    '/metadata_taxonomies/{namespace}/{taxonomy_key}/nodes',
    'POST',
  ] as const
}

export function getPostMetadataTaxonomiesNamespaceTaxonomyKeyNodesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.metadata_taxonomies>[0],
  params2: Parameters<ReturnType<typeof client.metadata_taxonomies>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMetadataTaxonomiesNamespaceTaxonomyKeyNodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .metadata_taxonomies(params)(params2)
        .nodes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMetadataTaxonomiesNamespaceTaxonomyKeyNodes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.metadata_taxonomies>[0],
  params2: () => Parameters<ReturnType<typeof client.metadata_taxonomies>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']['post']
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
    const mutationDefaults = getPostMetadataTaxonomiesNamespaceTaxonomyKeyNodesMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdQueryKey(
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

export function getMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdQueryKey>
  >({
    queryKey: getMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .metadata_taxonomies(params)(params2)
        .nodes(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.metadata_taxonomies>[0],
  params2: () => Parameters<ReturnType<typeof client.metadata_taxonomies>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdMutationKey() {
  return [
    'metadata_taxonomies',
    '/metadata_taxonomies/{namespace}/{taxonomy_key}/nodes/{node_id}',
    'DELETE',
  ] as const
}

export function getDeleteMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.metadata_taxonomies>[0],
  params2: Parameters<ReturnType<typeof client.metadata_taxonomies>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .metadata_taxonomies(params)(params2)
        .nodes(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.metadata_taxonomies>[0],
  params2: () => Parameters<ReturnType<typeof client.metadata_taxonomies>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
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
      getDeleteMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdMutationKey() {
  return [
    'metadata_taxonomies',
    '/metadata_taxonomies/{namespace}/{taxonomy_key}/nodes/{node_id}',
    'PATCH',
  ] as const
}

export function getPatchMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.metadata_taxonomies>[0],
  params2: Parameters<ReturnType<typeof client.metadata_taxonomies>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .metadata_taxonomies(params)(params2)
        .nodes(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.metadata_taxonomies>[0],
  params2: () => Parameters<ReturnType<typeof client.metadata_taxonomies>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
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
      getPatchMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMetadataTemplatesNamespaceTemplateKeyFieldsFieldKeyOptionsQueryKey(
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

export function getMetadataTemplatesNamespaceTemplateKeyFieldsFieldKeyOptionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.metadata_templates>>['fields']
        >['options']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.metadata_templates>>['fields']>['options']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getMetadataTemplatesNamespaceTemplateKeyFieldsFieldKeyOptionsQueryKey>
  >({
    queryKey: getMetadataTemplatesNamespaceTemplateKeyFieldsFieldKeyOptionsQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .metadata_templates(params)(params2)
        .fields(params3)
        .options.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMetadataTemplatesNamespaceTemplateKeyFieldsFieldKeyOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.metadata_templates>>['fields']
        >['options']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: () => Parameters<typeof client.metadata_templates>[0],
  params2: () => Parameters<ReturnType<typeof client.metadata_templates>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.metadata_templates>>['fields']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          TError,
          TData,
          ReturnType<typeof getMetadataTemplatesNamespaceTemplateKeyFieldsFieldKeyOptionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.metadata_templates>>['fields']
      >['options']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMetadataTemplatesNamespaceTemplateKeyFieldsFieldKeyOptionsQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}
