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

export function useAuthorize<
  TData = Extract<Awaited<ReturnType<typeof client.authorize.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.authorize.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.authorize.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthorizeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.authorize.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAuthorizeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuthorize<
  TData = Extract<Awaited<ReturnType<typeof client.authorize.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.authorize.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.authorize.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthorizeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.authorize.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAuthorizeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostOauth2Token<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.oauth2.token.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.oauth2.token.post>[0]
          options?: Parameters<typeof client.oauth2.token.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOauth2TokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostOauth2TokenRefresh<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2)['token#refresh']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOauth2TokenRefreshMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostOauth2Revoke<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.revoke.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.oauth2.revoke.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.oauth2.revoke.post>[0]
          options?: Parameters<typeof client.oauth2.revoke.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOauth2RevokeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useFilesFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFilesFileIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFilesFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFilesFileIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePutFilesFileId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutFilesFileIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostFilesFileId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFilesFileIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteFilesFileId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFilesFileIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useFilesFileIdAppItemAssociations<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['app_item_associations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdAppItemAssociationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['app_item_associations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFilesFileIdAppItemAssociationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFilesFileIdAppItemAssociations<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['app_item_associations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdAppItemAssociationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['app_item_associations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFilesFileIdAppItemAssociationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useFilesFileIdContent<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['content']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdContentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['content']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFilesFileIdContentQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFilesFileIdContent<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['content']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdContentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['content']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFilesFileIdContentQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostFilesFileIdContent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['content']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFilesFileIdContentMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostFilesContent<
  TError = Exclude<Awaited<ReturnType<typeof client.files.content.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.files.content.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.files.content.post>[0]
          options?: Parameters<typeof client.files.content.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFilesContentMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useOptionsFilesContent<
  TError = Exclude<Awaited<ReturnType<typeof client.files.content.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.files.content.options>>, { error: null }>['data'],
        TError,
        { options?: Parameters<typeof client.files.content.options>[0] },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getOptionsFilesContentMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostFilesUploadSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.files.upload_sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFilesUploadSessionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostFilesFileIdUploadSessions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['upload_sessions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFilesFileIdUploadSessionsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useFilesUploadSessionsUploadSessionId<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesUploadSessionsUploadSessionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files.upload_sessions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFilesUploadSessionsUploadSessionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFilesUploadSessionsUploadSessionId<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesUploadSessionsUploadSessionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files.upload_sessions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFilesUploadSessionsUploadSessionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutFilesUploadSessionsUploadSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files.upload_sessions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutFilesUploadSessionsUploadSessionIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteFilesUploadSessionsUploadSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files.upload_sessions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFilesUploadSessionsUploadSessionIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useFilesUploadSessionsUploadSessionIdParts<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['parts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesUploadSessionsUploadSessionIdPartsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files.upload_sessions>['parts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFilesUploadSessionsUploadSessionIdPartsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFilesUploadSessionsUploadSessionIdParts<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['parts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesUploadSessionsUploadSessionIdPartsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files.upload_sessions>['parts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFilesUploadSessionsUploadSessionIdPartsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostFilesUploadSessionsUploadSessionIdPlan<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['plan']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files.upload_sessions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFilesUploadSessionsUploadSessionIdPlanMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostFilesUploadSessionsUploadSessionIdCommit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files.upload_sessions>['commit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files.upload_sessions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFilesUploadSessionsUploadSessionIdCommitMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostFilesFileIdCopy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['copy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFilesFileIdCopyMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useFilesFileIdCollaborations<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['collaborations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdCollaborationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['collaborations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFilesFileIdCollaborationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFilesFileIdCollaborations<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['collaborations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdCollaborationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['collaborations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFilesFileIdCollaborationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useFilesFileIdComments<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['comments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFilesFileIdCommentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFilesFileIdComments<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['comments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFilesFileIdCommentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useFilesFileIdTasks<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['tasks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFilesFileIdTasksQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFilesFileIdTasks<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['tasks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFilesFileIdTasksQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useFilesFileIdTrash<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['trash']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdTrashQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['trash']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFilesFileIdTrashQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFilesFileIdTrash<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['trash']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdTrashQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['trash']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFilesFileIdTrashQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useDeleteFilesFileIdTrash<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['trash']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFilesFileIdTrashMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useFilesFileIdVersions<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFilesFileIdVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFilesFileIdVersions<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFilesFileIdVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useFilesFileIdVersionsFileVersionId<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['versions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdVersionsFileVersionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.files>['versions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFilesFileIdVersionsFileVersionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFilesFileIdVersionsFileVersionId<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['versions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdVersionsFileVersionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.files>['versions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFilesFileIdVersionsFileVersionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutFilesFileIdVersionsFileVersionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['versions']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['versions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutFilesFileIdVersionsFileVersionIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteFilesFileIdVersionsFileVersionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['versions']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['versions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFilesFileIdVersionsFileVersionIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostFilesFileIdVersionsCurrent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['versions']['current']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFilesFileIdVersionsCurrentMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useFilesFileIdMetadata<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['metadata']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdMetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['metadata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFilesFileIdMetadataQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFilesFileIdMetadata<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['metadata']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdMetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['metadata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFilesFileIdMetadataQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWo<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        typeof client.files
      >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWo<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        typeof client.files
      >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useFilesFileIdMetadataScopeTemplateKey<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdMetadataScopeTemplateKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFilesFileIdMetadataScopeTemplateKeyQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFilesFileIdMetadataScopeTemplateKey<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdMetadataScopeTemplateKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.files>['metadata']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFilesFileIdMetadataScopeTemplateKeyQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutFilesFileIdMetadataScopeTemplateKey<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutFilesFileIdMetadataScopeTemplateKeyMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostFilesFileIdMetadataScopeTemplateKey<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFilesFileIdMetadataScopeTemplateKeyMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteFilesFileIdMetadataScopeTemplateKey<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFilesFileIdMetadataScopeTemplateKeyMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useFilesFileIdMetadataGlobalBoxSkillsCards<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFilesFileIdMetadataGlobalBoxSkillsCardsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFilesFileIdMetadataGlobalBoxSkillsCards<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFilesFileIdMetadataGlobalBoxSkillsCardsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutFilesFileIdMetadataGlobalBoxSkillsCards<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutFilesFileIdMetadataGlobalBoxSkillsCardsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostFilesFileIdMetadataGlobalBoxSkillsCards<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFilesFileIdMetadataGlobalBoxSkillsCardsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteFilesFileIdMetadataGlobalBoxSkillsCards<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.files>['metadata']['global']['boxSkillsCards']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFilesFileIdMetadataGlobalBoxSkillsCardsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useFilesFileIdWatermark<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['watermark']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdWatermarkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['watermark']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFilesFileIdWatermarkQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFilesFileIdWatermark<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['watermark']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdWatermarkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['watermark']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFilesFileIdWatermarkQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutFilesFileIdWatermark<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['watermark']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutFilesFileIdWatermarkMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteFilesFileIdWatermark<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['watermark']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFilesFileIdWatermarkMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useFileRequestsFileRequestId<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.file_requests>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFileRequestsFileRequestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.file_requests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFileRequestsFileRequestIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFileRequestsFileRequestId<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.file_requests>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFileRequestsFileRequestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.file_requests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFileRequestsFileRequestIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutFileRequestsFileRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file_requests>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.file_requests>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutFileRequestsFileRequestIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteFileRequestsFileRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file_requests>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.file_requests>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFileRequestsFileRequestIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostFileRequestsFileRequestIdCopy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file_requests>['copy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.file_requests>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFileRequestsFileRequestIdCopyMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useFoldersFolderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoldersFolderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.folders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFoldersFolderIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFoldersFolderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoldersFolderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.folders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFoldersFolderIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePutFoldersFolderId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutFoldersFolderIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostFoldersFolderId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFoldersFolderIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteFoldersFolderId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFoldersFolderIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useFoldersFolderIdAppItemAssociations<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.folders>['app_item_associations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoldersFolderIdAppItemAssociationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.folders>['app_item_associations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFoldersFolderIdAppItemAssociationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFoldersFolderIdAppItemAssociations<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.folders>['app_item_associations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoldersFolderIdAppItemAssociationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.folders>['app_item_associations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFoldersFolderIdAppItemAssociationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useFoldersFolderIdItems<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.folders>['items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoldersFolderIdItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.folders>['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFoldersFolderIdItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFoldersFolderIdItems<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.folders>['items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoldersFolderIdItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.folders>['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFoldersFolderIdItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostFolders<
  TError = Exclude<Awaited<ReturnType<typeof client.folders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.folders.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.folders.post>[0]
          options?: Parameters<typeof client.folders.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFoldersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostFoldersFolderIdCopy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['copy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFoldersFolderIdCopyMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useFoldersFolderIdCollaborations<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.folders>['collaborations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoldersFolderIdCollaborationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.folders>['collaborations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFoldersFolderIdCollaborationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFoldersFolderIdCollaborations<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.folders>['collaborations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoldersFolderIdCollaborationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.folders>['collaborations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFoldersFolderIdCollaborationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useFoldersFolderIdTrash<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.folders>['trash']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoldersFolderIdTrashQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.folders>['trash']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFoldersFolderIdTrashQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFoldersFolderIdTrash<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.folders>['trash']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoldersFolderIdTrashQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.folders>['trash']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFoldersFolderIdTrashQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useDeleteFoldersFolderIdTrash<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['trash']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFoldersFolderIdTrashMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useFoldersFolderIdMetadata<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.folders>['metadata']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoldersFolderIdMetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.folders>['metadata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFoldersFolderIdMetadataQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFoldersFolderIdMetadata<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.folders>['metadata']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoldersFolderIdMetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.folders>['metadata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFoldersFolderIdMetadataQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWo<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        typeof client.folders
      >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWo<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        typeof client.folders
      >['metadata']['enterprise']['securityClassification-6VMVochwUWo']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useFoldersFolderIdMetadataScopeTemplateKey<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoldersFolderIdMetadataScopeTemplateKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFoldersFolderIdMetadataScopeTemplateKeyQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFoldersFolderIdMetadataScopeTemplateKey<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoldersFolderIdMetadataScopeTemplateKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.folders>['metadata']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFoldersFolderIdMetadataScopeTemplateKeyQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutFoldersFolderIdMetadataScopeTemplateKey<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutFoldersFolderIdMetadataScopeTemplateKeyMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostFoldersFolderIdMetadataScopeTemplateKey<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFoldersFolderIdMetadataScopeTemplateKeyMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteFoldersFolderIdMetadataScopeTemplateKey<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFoldersFolderIdMetadataScopeTemplateKeyMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useFoldersTrashItems<
  TData = Extract<
    Awaited<ReturnType<typeof client.folders.trash.items.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.folders.trash.items.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.folders.trash.items.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoldersTrashItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.folders.trash.items.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFoldersTrashItemsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFoldersTrashItems<
  TData = Extract<
    Awaited<ReturnType<typeof client.folders.trash.items.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.folders.trash.items.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.folders.trash.items.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoldersTrashItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.folders.trash.items.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFoldersTrashItemsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useFoldersFolderIdWatermark<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.folders>['watermark']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoldersFolderIdWatermarkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.folders>['watermark']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFoldersFolderIdWatermarkQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFoldersFolderIdWatermark<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.folders>['watermark']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoldersFolderIdWatermarkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.folders>['watermark']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFoldersFolderIdWatermarkQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutFoldersFolderIdWatermark<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['watermark']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutFoldersFolderIdWatermarkMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteFoldersFolderIdWatermark<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['watermark']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFoldersFolderIdWatermarkMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useFolderLocks<
  TData = Extract<Awaited<ReturnType<typeof client.folder_locks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.folder_locks.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.folder_locks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFolderLocksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.folder_locks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getFolderLocksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFolderLocks<
  TData = Extract<Awaited<ReturnType<typeof client.folder_locks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.folder_locks.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.folder_locks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFolderLocksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.folder_locks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getFolderLocksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostFolderLocks<
  TError = Exclude<Awaited<ReturnType<typeof client.folder_locks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.folder_locks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.folder_locks.post>[0]
          options?: Parameters<typeof client.folder_locks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFolderLocksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteFolderLocksFolderLockId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folder_locks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.folder_locks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFolderLocksFolderLockIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useMetadataTemplates<
  TData = Extract<
    Awaited<ReturnType<typeof client.metadata_templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metadata_templates.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.metadata_templates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetadataTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.metadata_templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMetadataTemplatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetadataTemplates<
  TData = Extract<
    Awaited<ReturnType<typeof client.metadata_templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metadata_templates.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.metadata_templates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetadataTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.metadata_templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMetadataTemplatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchema<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaQueryOptions<
        TData,
        TError
      >(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchema<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.metadata_templates.enterprise)['securityClassification-6VMVochwUWo']['schema']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaQueryOptions<
        TData,
        TError
      >(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaAdd<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaAddMutationOptions<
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

export function usePutMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaUpdate<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaUpdateMutationOptions<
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

export function useMetadataTemplatesScopeTemplateKeySchema<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetadataTemplatesScopeTemplateKeySchemaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMetadataTemplatesScopeTemplateKeySchemaQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMetadataTemplatesScopeTemplateKeySchema<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetadataTemplatesScopeTemplateKeySchemaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.metadata_templates>>['schema']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMetadataTemplatesScopeTemplateKeySchemaQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutMetadataTemplatesScopeTemplateKeySchema<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMetadataTemplatesScopeTemplateKeySchemaMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteMetadataTemplatesScopeTemplateKeySchema<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMetadataTemplatesScopeTemplateKeySchemaMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useMetadataTemplatesTemplateId<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.metadata_templates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetadataTemplatesTemplateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.metadata_templates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMetadataTemplatesTemplateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMetadataTemplatesTemplateId<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.metadata_templates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetadataTemplatesTemplateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.metadata_templates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMetadataTemplatesTemplateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useMetadataTemplatesGlobal<
  TData = Extract<
    Awaited<ReturnType<typeof client.metadata_templates.global.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metadata_templates.global.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.metadata_templates.global.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetadataTemplatesGlobalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metadata_templates.global.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMetadataTemplatesGlobalQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetadataTemplatesGlobal<
  TData = Extract<
    Awaited<ReturnType<typeof client.metadata_templates.global.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metadata_templates.global.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.metadata_templates.global.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetadataTemplatesGlobalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metadata_templates.global.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMetadataTemplatesGlobalQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useMetadataTemplatesEnterprise<
  TData = Extract<
    Awaited<ReturnType<typeof client.metadata_templates.enterprise.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.metadata_templates.enterprise.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.metadata_templates.enterprise.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetadataTemplatesEnterpriseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metadata_templates.enterprise.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMetadataTemplatesEnterpriseQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMetadataTemplatesEnterprise<
  TData = Extract<
    Awaited<ReturnType<typeof client.metadata_templates.enterprise.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.metadata_templates.enterprise.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.metadata_templates.enterprise.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetadataTemplatesEnterpriseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metadata_templates.enterprise.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMetadataTemplatesEnterpriseQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostMetadataTemplatesSchema<
  TError = Exclude<
    Awaited<ReturnType<typeof client.metadata_templates.schema.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMetadataTemplatesSchemaMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostMetadataTemplatesSchemaClassifications<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.metadata_templates)['schema#classifications']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.metadata_templates)['schema#classifications']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.metadata_templates)['schema#classifications']['post']>[0]
          options?: Parameters<
            (typeof client.metadata_templates)['schema#classifications']['post']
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
  const mutationDefaults = getPostMetadataTemplatesSchemaClassificationsMutationOptions<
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

export function useMetadataCascadePolicies<
  TData = Extract<
    Awaited<ReturnType<typeof client.metadata_cascade_policies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metadata_cascade_policies.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.metadata_cascade_policies.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetadataCascadePoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.metadata_cascade_policies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMetadataCascadePoliciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetadataCascadePolicies<
  TData = Extract<
    Awaited<ReturnType<typeof client.metadata_cascade_policies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metadata_cascade_policies.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.metadata_cascade_policies.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetadataCascadePoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.metadata_cascade_policies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMetadataCascadePoliciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostMetadataCascadePolicies<
  TError = Exclude<
    Awaited<ReturnType<typeof client.metadata_cascade_policies.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMetadataCascadePoliciesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useMetadataCascadePoliciesMetadataCascadePolicyId<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.metadata_cascade_policies>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetadataCascadePoliciesMetadataCascadePolicyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.metadata_cascade_policies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMetadataCascadePoliciesMetadataCascadePolicyIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMetadataCascadePoliciesMetadataCascadePolicyId<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.metadata_cascade_policies>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetadataCascadePoliciesMetadataCascadePolicyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.metadata_cascade_policies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMetadataCascadePoliciesMetadataCascadePolicyIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useDeleteMetadataCascadePoliciesMetadataCascadePolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata_cascade_policies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.metadata_cascade_policies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMetadataCascadePoliciesMetadataCascadePolicyIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostMetadataCascadePoliciesMetadataCascadePolicyIdApply<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.metadata_cascade_policies>['apply']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.metadata_cascade_policies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.metadata_cascade_policies>['apply']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.metadata_cascade_policies>['apply']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.metadata_cascade_policies>['apply']['post']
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
  const mutationDefaults =
    getPostMetadataCascadePoliciesMetadataCascadePolicyIdApplyMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostMetadataQueriesExecuteRead<
  TError = Exclude<
    Awaited<ReturnType<typeof client.metadata_queries.execute_read.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMetadataQueriesExecuteReadMutationOptions<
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

export function useCommentsCommentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommentsCommentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.comments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCommentsCommentIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCommentsCommentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommentsCommentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.comments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCommentsCommentIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePutCommentsCommentId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCommentsCommentIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteCommentsCommentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCommentsCommentIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostComments<
  TError = Exclude<Awaited<ReturnType<typeof client.comments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.comments.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.comments.post>[0]
          options?: Parameters<typeof client.comments.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCommentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useCollaborationsCollaborationId<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collaborations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollaborationsCollaborationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collaborations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCollaborationsCollaborationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCollaborationsCollaborationId<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collaborations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollaborationsCollaborationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collaborations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCollaborationsCollaborationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutCollaborationsCollaborationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collaborations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.collaborations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCollaborationsCollaborationIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteCollaborationsCollaborationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collaborations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.collaborations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCollaborationsCollaborationIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useCollaborations<
  TData = Extract<Awaited<ReturnType<typeof client.collaborations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.collaborations.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.collaborations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCollaborationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.collaborations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCollaborationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCollaborations<
  TData = Extract<Awaited<ReturnType<typeof client.collaborations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.collaborations.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.collaborations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCollaborationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.collaborations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCollaborationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostCollaborations<
  TError = Exclude<Awaited<ReturnType<typeof client.collaborations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.collaborations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.collaborations.post>[0]
          options?: Parameters<typeof client.collaborations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCollaborationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useSearch<
  TData = Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSearch<
  TData = Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostTasks<
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.tasks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.tasks.post>[0]
          options?: Parameters<typeof client.tasks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useTasksTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTasksTaskIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTasksTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTasksTaskIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePutTasksTaskId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTasksTaskIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteTasksTaskId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTasksTaskIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useTasksTaskIdAssignments<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['assignments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskIdAssignmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['assignments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTasksTaskIdAssignmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTasksTaskIdAssignments<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['assignments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskIdAssignmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['assignments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTasksTaskIdAssignmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostTaskAssignments<
  TError = Exclude<Awaited<ReturnType<typeof client.task_assignments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.task_assignments.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.task_assignments.post>[0]
          options?: Parameters<typeof client.task_assignments.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTaskAssignmentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useTaskAssignmentsTaskAssignmentId<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.task_assignments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaskAssignmentsTaskAssignmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.task_assignments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTaskAssignmentsTaskAssignmentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTaskAssignmentsTaskAssignmentId<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.task_assignments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaskAssignmentsTaskAssignmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.task_assignments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTaskAssignmentsTaskAssignmentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutTaskAssignmentsTaskAssignmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_assignments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.task_assignments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTaskAssignmentsTaskAssignmentIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteTaskAssignmentsTaskAssignmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_assignments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.task_assignments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTaskAssignmentsTaskAssignmentIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useSharedItems<
  TData = Extract<Awaited<ReturnType<typeof client.shared_items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shared_items.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.shared_items.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSharedItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shared_items.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSharedItemsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSharedItems<
  TData = Extract<Awaited<ReturnType<typeof client.shared_items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shared_items.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.shared_items.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSharedItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shared_items.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSharedItemsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useSharedItemsFolders<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['shared_items#folders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['shared_items#folders']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['shared_items#folders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedItemsFoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['shared_items#folders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSharedItemsFoldersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSharedItemsFolders<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['shared_items#folders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['shared_items#folders']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['shared_items#folders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedItemsFoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['shared_items#folders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSharedItemsFoldersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostWebLinks<
  TError = Exclude<Awaited<ReturnType<typeof client.web_links.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.web_links.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.web_links.post>[0]
          options?: Parameters<typeof client.web_links.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWebLinksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useWebLinksWebLinkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.web_links>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.web_links>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.web_links>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.web_links>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebLinksWebLinkIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.web_links>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWebLinksWebLinkIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWebLinksWebLinkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.web_links>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.web_links>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.web_links>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.web_links>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebLinksWebLinkIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.web_links>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWebLinksWebLinkIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePutWebLinksWebLinkId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.web_links>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.web_links>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWebLinksWebLinkIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostWebLinksWebLinkId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.web_links>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.web_links>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWebLinksWebLinkIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteWebLinksWebLinkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.web_links>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.web_links>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWebLinksWebLinkIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useWebLinksWebLinkIdTrash<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.web_links>['trash']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebLinksWebLinkIdTrashQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.web_links>['trash']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWebLinksWebLinkIdTrashQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWebLinksWebLinkIdTrash<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.web_links>['trash']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebLinksWebLinkIdTrashQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.web_links>['trash']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWebLinksWebLinkIdTrashQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useDeleteWebLinksWebLinkIdTrash<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.web_links>['trash']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.web_links>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWebLinksWebLinkIdTrashMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useSharedItemsWebLinks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['shared_items#web_links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['shared_items#web_links']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['shared_items#web_links']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedItemsWebLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['shared_items#web_links']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSharedItemsWebLinksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSharedItemsWebLinks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['shared_items#web_links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['shared_items#web_links']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['shared_items#web_links']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedItemsWebLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['shared_items#web_links']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSharedItemsWebLinksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useSharedItemsAppItems<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['shared_items#app_items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['shared_items#app_items']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['shared_items#app_items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedItemsAppItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['shared_items#app_items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSharedItemsAppItemsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSharedItemsAppItems<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['shared_items#app_items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['shared_items#app_items']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['shared_items#app_items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedItemsAppItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['shared_items#app_items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSharedItemsAppItemsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.post>[0]
          options?: Parameters<typeof client.users.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useUsersMe<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersMe<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostUsersTerminateSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.terminate_sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersTerminateSessionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePutUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUsersUserIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersUserIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useUsersUserIdAvatar<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['avatar']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdAvatarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['avatar']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersUserIdAvatarQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersUserIdAvatar<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['avatar']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdAvatarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['avatar']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersUserIdAvatarQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostUsersUserIdAvatar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['avatar']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdAvatarMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteUsersUserIdAvatar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['avatar']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersUserIdAvatarMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePutUsersUserIdFolders0<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['folders']['0']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUsersUserIdFolders0MutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useUsersUserIdEmailAliases<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['email_aliases']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdEmailAliasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['email_aliases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersUserIdEmailAliasesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersUserIdEmailAliases<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['email_aliases']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdEmailAliasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['email_aliases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersUserIdEmailAliasesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostUsersUserIdEmailAliases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['email_aliases']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdEmailAliasesMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteUsersUserIdEmailAliasesEmailAliasId<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersUserIdEmailAliasesEmailAliasIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useUsersUserIdMemberships<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersUserIdMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersUserIdMemberships<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersUserIdMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostInvites<
  TError = Exclude<Awaited<ReturnType<typeof client.invites.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.invites.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.invites.post>[0]
          options?: Parameters<typeof client.invites.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInvitesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useInvitesInviteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.invites>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.invites>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.invites>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.invites>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInvitesInviteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.invites>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInvitesInviteIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInvitesInviteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.invites>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.invites>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.invites>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.invites>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInvitesInviteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.invites>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInvitesInviteIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useGroups<
  TData = Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGroups<
  TData = Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.groups.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.groups.post>[0]
          options?: Parameters<typeof client.groups.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostGroupsTerminateSessions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.groups.terminate_sessions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGroupsTerminateSessionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useGroupsGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGroupsGroupIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGroupsGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGroupsGroupIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePutGroupsGroupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutGroupsGroupIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteGroupsGroupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteGroupsGroupIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useGroupsGroupIdMemberships<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupIdMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGroupsGroupIdMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGroupsGroupIdMemberships<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupIdMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGroupsGroupIdMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useGroupsGroupIdCollaborations<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['collaborations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupIdCollaborationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['collaborations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGroupsGroupIdCollaborationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGroupsGroupIdCollaborations<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['collaborations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupIdCollaborationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['collaborations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGroupsGroupIdCollaborationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostGroupMemberships<
  TError = Exclude<Awaited<ReturnType<typeof client.group_memberships.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.group_memberships.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.group_memberships.post>[0]
          options?: Parameters<typeof client.group_memberships.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGroupMembershipsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useGroupMembershipsGroupMembershipId<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.group_memberships>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupMembershipsGroupMembershipIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.group_memberships>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGroupMembershipsGroupMembershipIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGroupMembershipsGroupMembershipId<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.group_memberships>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupMembershipsGroupMembershipIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.group_memberships>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGroupMembershipsGroupMembershipIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutGroupMembershipsGroupMembershipId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group_memberships>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.group_memberships>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutGroupMembershipsGroupMembershipIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteGroupMembershipsGroupMembershipId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group_memberships>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.group_memberships>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteGroupMembershipsGroupMembershipIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useWebhooks<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWebhooks<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.webhooks.post>[0]
          options?: Parameters<typeof client.webhooks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWebhooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useWebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWebhooksWebhookIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWebhooksWebhookIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePutWebhooksWebhookId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWebhooksWebhookIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWebhooksWebhookIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePutSkillInvocationsSkillId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.skill_invocations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.skill_invocations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSkillInvocationsSkillIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useEvents<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEvents<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useOptionsEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.events.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.events.options>>, { error: null }>['data'],
        TError,
        { options?: Parameters<typeof client.events.options>[0] },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getOptionsEventsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useCollections<
  TData = Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCollectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCollections<
  TData = Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCollectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useCollectionsCollectionIdItems<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionIdItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCollectionsCollectionIdItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCollectionsCollectionIdItems<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionIdItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCollectionsCollectionIdItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useCollectionsCollectionId<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCollectionsCollectionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCollectionsCollectionId<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCollectionsCollectionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useRecentItems<
  TData = Extract<Awaited<ReturnType<typeof client.recent_items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recent_items.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.recent_items.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRecentItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recent_items.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRecentItemsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRecentItems<
  TData = Extract<Awaited<ReturnType<typeof client.recent_items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recent_items.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.recent_items.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRecentItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recent_items.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRecentItemsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useRetentionPolicies<
  TData = Extract<
    Awaited<ReturnType<typeof client.retention_policies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.retention_policies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.retention_policies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRetentionPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.retention_policies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRetentionPoliciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRetentionPolicies<
  TData = Extract<
    Awaited<ReturnType<typeof client.retention_policies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.retention_policies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.retention_policies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRetentionPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.retention_policies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRetentionPoliciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostRetentionPolicies<
  TError = Exclude<Awaited<ReturnType<typeof client.retention_policies.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRetentionPoliciesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useRetentionPoliciesRetentionPolicyId<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.retention_policies>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRetentionPoliciesRetentionPolicyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.retention_policies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRetentionPoliciesRetentionPolicyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRetentionPoliciesRetentionPolicyId<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.retention_policies>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRetentionPoliciesRetentionPolicyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.retention_policies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRetentionPoliciesRetentionPolicyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutRetentionPoliciesRetentionPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.retention_policies>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.retention_policies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRetentionPoliciesRetentionPolicyIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteRetentionPoliciesRetentionPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.retention_policies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.retention_policies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRetentionPoliciesRetentionPolicyIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useRetentionPoliciesRetentionPolicyIdAssignments<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.retention_policies>['assignments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRetentionPoliciesRetentionPolicyIdAssignmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.retention_policies>['assignments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRetentionPoliciesRetentionPolicyIdAssignmentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRetentionPoliciesRetentionPolicyIdAssignments<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.retention_policies>['assignments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRetentionPoliciesRetentionPolicyIdAssignmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.retention_policies>['assignments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRetentionPoliciesRetentionPolicyIdAssignmentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostRetentionPolicyAssignments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.retention_policy_assignments.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRetentionPolicyAssignmentsMutationOptions<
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

export function useRetentionPolicyAssignmentsRetentionPolicyAssignmentId<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.retention_policy_assignments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.retention_policy_assignments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRetentionPolicyAssignmentsRetentionPolicyAssignmentId<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.retention_policy_assignments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.retention_policy_assignments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useDeleteRetentionPolicyAssignmentsRetentionPolicyAssignmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.retention_policy_assignments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.retention_policy_assignments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteRetentionPolicyAssignmentsRetentionPolicyAssignmentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFilesUnderRetention<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.retention_policy_assignments>['files_under_retention']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFilesUnderRetentionQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFilesUnderRetention<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.retention_policy_assignments>['files_under_retention']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFilesUnderRetentionQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFileVersionsUnderRetention<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.retention_policy_assignments>['file_versions_under_retention']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFileVersionsUnderRetentionQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFileVersionsUnderRetention<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.retention_policy_assignments>['file_versions_under_retention']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFileVersionsUnderRetentionQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useLegalHoldPolicies<
  TData = Extract<
    Awaited<ReturnType<typeof client.legal_hold_policies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.legal_hold_policies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.legal_hold_policies.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLegalHoldPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.legal_hold_policies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLegalHoldPoliciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLegalHoldPolicies<
  TData = Extract<
    Awaited<ReturnType<typeof client.legal_hold_policies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.legal_hold_policies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.legal_hold_policies.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLegalHoldPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.legal_hold_policies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLegalHoldPoliciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostLegalHoldPolicies<
  TError = Exclude<Awaited<ReturnType<typeof client.legal_hold_policies.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLegalHoldPoliciesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useLegalHoldPoliciesLegalHoldPolicyId<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.legal_hold_policies>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLegalHoldPoliciesLegalHoldPolicyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.legal_hold_policies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLegalHoldPoliciesLegalHoldPolicyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLegalHoldPoliciesLegalHoldPolicyId<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.legal_hold_policies>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLegalHoldPoliciesLegalHoldPolicyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.legal_hold_policies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLegalHoldPoliciesLegalHoldPolicyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutLegalHoldPoliciesLegalHoldPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legal_hold_policies>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.legal_hold_policies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutLegalHoldPoliciesLegalHoldPolicyIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteLegalHoldPoliciesLegalHoldPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legal_hold_policies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.legal_hold_policies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteLegalHoldPoliciesLegalHoldPolicyIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useLegalHoldPolicyAssignments<
  TData = Extract<
    Awaited<ReturnType<typeof client.legal_hold_policy_assignments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.legal_hold_policy_assignments.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.legal_hold_policy_assignments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLegalHoldPolicyAssignmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.legal_hold_policy_assignments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getLegalHoldPolicyAssignmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLegalHoldPolicyAssignments<
  TData = Extract<
    Awaited<ReturnType<typeof client.legal_hold_policy_assignments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.legal_hold_policy_assignments.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.legal_hold_policy_assignments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLegalHoldPolicyAssignmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.legal_hold_policy_assignments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getLegalHoldPolicyAssignmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostLegalHoldPolicyAssignments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.legal_hold_policy_assignments.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLegalHoldPolicyAssignmentsMutationOptions<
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

export function useLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentId<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.legal_hold_policy_assignments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.legal_hold_policy_assignments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentId<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.legal_hold_policy_assignments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.legal_hold_policy_assignments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useDeleteLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legal_hold_policy_assignments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.legal_hold_policy_assignments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFilesOnHold<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.legal_hold_policy_assignments>['files_on_hold']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFilesOnHoldQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFilesOnHold<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.legal_hold_policy_assignments>['files_on_hold']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFilesOnHoldQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useFileVersionRetentions<
  TData = Extract<
    Awaited<ReturnType<typeof client.file_version_retentions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.file_version_retentions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.file_version_retentions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFileVersionRetentionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.file_version_retentions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFileVersionRetentionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFileVersionRetentions<
  TData = Extract<
    Awaited<ReturnType<typeof client.file_version_retentions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.file_version_retentions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.file_version_retentions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFileVersionRetentionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.file_version_retentions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFileVersionRetentionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFileVersionsOnHold<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.legal_hold_policy_assignments>['file_versions_on_hold']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFileVersionsOnHoldQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFileVersionsOnHold<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.legal_hold_policy_assignments>['file_versions_on_hold']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFileVersionsOnHoldQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useFileVersionRetentionsFileVersionRetentionId<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.file_version_retentions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFileVersionRetentionsFileVersionRetentionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.file_version_retentions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFileVersionRetentionsFileVersionRetentionIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFileVersionRetentionsFileVersionRetentionId<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.file_version_retentions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFileVersionRetentionsFileVersionRetentionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.file_version_retentions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFileVersionRetentionsFileVersionRetentionIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useFileVersionLegalHoldsFileVersionLegalHoldId<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.file_version_legal_holds>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFileVersionLegalHoldsFileVersionLegalHoldIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.file_version_legal_holds>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFileVersionLegalHoldsFileVersionLegalHoldIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFileVersionLegalHoldsFileVersionLegalHoldId<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.file_version_legal_holds>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFileVersionLegalHoldsFileVersionLegalHoldIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.file_version_legal_holds>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFileVersionLegalHoldsFileVersionLegalHoldIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useFileVersionLegalHolds<
  TData = Extract<
    Awaited<ReturnType<typeof client.file_version_legal_holds.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.file_version_legal_holds.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.file_version_legal_holds.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFileVersionLegalHoldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.file_version_legal_holds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getFileVersionLegalHoldsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFileVersionLegalHolds<
  TData = Extract<
    Awaited<ReturnType<typeof client.file_version_legal_holds.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.file_version_legal_holds.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.file_version_legal_holds.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFileVersionLegalHoldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.file_version_legal_holds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getFileVersionLegalHoldsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useShieldInformationBarriersShieldInformationBarrierId<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shield_information_barriers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShieldInformationBarriersShieldInformationBarrierIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shield_information_barriers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getShieldInformationBarriersShieldInformationBarrierIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShieldInformationBarriersShieldInformationBarrierId<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shield_information_barriers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShieldInformationBarriersShieldInformationBarrierIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shield_information_barriers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getShieldInformationBarriersShieldInformationBarrierIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostShieldInformationBarriersChangeStatus<
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barriers.change_status.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostShieldInformationBarriersChangeStatusMutationOptions<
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

export function useShieldInformationBarriers<
  TData = Extract<
    Awaited<ReturnType<typeof client.shield_information_barriers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barriers.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.shield_information_barriers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShieldInformationBarriersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shield_information_barriers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getShieldInformationBarriersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShieldInformationBarriers<
  TData = Extract<
    Awaited<ReturnType<typeof client.shield_information_barriers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barriers.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.shield_information_barriers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShieldInformationBarriersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shield_information_barriers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getShieldInformationBarriersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostShieldInformationBarriers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barriers.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostShieldInformationBarriersMutationOptions<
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

export function useShieldInformationBarrierReports<
  TData = Extract<
    Awaited<ReturnType<typeof client.shield_information_barrier_reports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barrier_reports.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.shield_information_barrier_reports.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShieldInformationBarrierReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shield_information_barrier_reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getShieldInformationBarrierReportsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShieldInformationBarrierReports<
  TData = Extract<
    Awaited<ReturnType<typeof client.shield_information_barrier_reports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barrier_reports.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.shield_information_barrier_reports.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShieldInformationBarrierReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shield_information_barrier_reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getShieldInformationBarrierReportsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostShieldInformationBarrierReports<
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barrier_reports.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostShieldInformationBarrierReportsMutationOptions<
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

export function useShieldInformationBarrierReportsShieldInformationBarrierReportId<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shield_information_barrier_reports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getShieldInformationBarrierReportsShieldInformationBarrierReportIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shield_information_barrier_reports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getShieldInformationBarrierReportsShieldInformationBarrierReportIdQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShieldInformationBarrierReportsShieldInformationBarrierReportId<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shield_information_barrier_reports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getShieldInformationBarrierReportsShieldInformationBarrierReportIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shield_information_barrier_reports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getShieldInformationBarrierReportsShieldInformationBarrierReportIdQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useShieldInformationBarrierSegmentsShieldInformationBarrierSegmentId<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shield_information_barrier_segments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shield_information_barrier_segments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShieldInformationBarrierSegmentsShieldInformationBarrierSegmentId<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shield_information_barrier_segments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shield_information_barrier_segments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutShieldInformationBarrierSegmentsShieldInformationBarrierSegmentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.shield_information_barrier_segments>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.shield_information_barrier_segments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shield_information_barrier_segments>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.shield_information_barrier_segments>['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.shield_information_barrier_segments>['put']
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
  const mutationDefaults =
    getPutShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteShieldInformationBarrierSegmentsShieldInformationBarrierSegmentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.shield_information_barrier_segments>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.shield_information_barrier_segments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useShieldInformationBarrierSegments<
  TData = Extract<
    Awaited<ReturnType<typeof client.shield_information_barrier_segments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barrier_segments.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.shield_information_barrier_segments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShieldInformationBarrierSegmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shield_information_barrier_segments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getShieldInformationBarrierSegmentsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShieldInformationBarrierSegments<
  TData = Extract<
    Awaited<ReturnType<typeof client.shield_information_barrier_segments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barrier_segments.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.shield_information_barrier_segments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShieldInformationBarrierSegmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shield_information_barrier_segments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getShieldInformationBarrierSegmentsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostShieldInformationBarrierSegments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barrier_segments.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostShieldInformationBarrierSegmentsMutationOptions<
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

export function useShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberId<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.shield_information_barrier_segment_members>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberIdQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberId<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.shield_information_barrier_segment_members>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberIdQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useDeleteShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.shield_information_barrier_segment_members>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.shield_information_barrier_segment_members>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberIdMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useShieldInformationBarrierSegmentMembers<
  TData = Extract<
    Awaited<ReturnType<typeof client.shield_information_barrier_segment_members.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barrier_segment_members.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.shield_information_barrier_segment_members.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShieldInformationBarrierSegmentMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shield_information_barrier_segment_members.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getShieldInformationBarrierSegmentMembersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShieldInformationBarrierSegmentMembers<
  TData = Extract<
    Awaited<ReturnType<typeof client.shield_information_barrier_segment_members.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barrier_segment_members.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.shield_information_barrier_segment_members.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShieldInformationBarrierSegmentMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shield_information_barrier_segment_members.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getShieldInformationBarrierSegmentMembersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostShieldInformationBarrierSegmentMembers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barrier_segment_members.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostShieldInformationBarrierSegmentMembersMutationOptions<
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

export function useShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionId<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.shield_information_barrier_segment_restrictions>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionIdQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionId<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.shield_information_barrier_segment_restrictions>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionIdQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useDeleteShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionId<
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
  params: Parameters<typeof client.shield_information_barrier_segment_restrictions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useShieldInformationBarrierSegmentRestrictions<
  TData = Extract<
    Awaited<ReturnType<typeof client.shield_information_barrier_segment_restrictions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barrier_segment_restrictions.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.shield_information_barrier_segment_restrictions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShieldInformationBarrierSegmentRestrictionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shield_information_barrier_segment_restrictions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getShieldInformationBarrierSegmentRestrictionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShieldInformationBarrierSegmentRestrictions<
  TData = Extract<
    Awaited<ReturnType<typeof client.shield_information_barrier_segment_restrictions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.shield_information_barrier_segment_restrictions.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.shield_information_barrier_segment_restrictions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShieldInformationBarrierSegmentRestrictionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shield_information_barrier_segment_restrictions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getShieldInformationBarrierSegmentRestrictionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostShieldInformationBarrierSegmentRestrictions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.shield_information_barrier_segment_restrictions.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostShieldInformationBarrierSegmentRestrictionsMutationOptions<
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

export function useDevicePinnersDevicePinnerId<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.device_pinners>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicePinnersDevicePinnerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.device_pinners>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDevicePinnersDevicePinnerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDevicePinnersDevicePinnerId<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.device_pinners>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicePinnersDevicePinnerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.device_pinners>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDevicePinnersDevicePinnerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useDeleteDevicePinnersDevicePinnerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device_pinners>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.device_pinners>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDevicePinnersDevicePinnerIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useEnterprisesEnterpriseIdDevicePinners<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.enterprises>['device_pinners']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnterprisesEnterpriseIdDevicePinnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.enterprises>['device_pinners']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEnterprisesEnterpriseIdDevicePinnersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEnterprisesEnterpriseIdDevicePinners<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.enterprises>['device_pinners']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnterprisesEnterpriseIdDevicePinnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.enterprises>['device_pinners']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEnterprisesEnterpriseIdDevicePinnersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useTermsOfServices<
  TData = Extract<
    Awaited<ReturnType<typeof client.terms_of_services.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.terms_of_services.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.terms_of_services.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTermsOfServicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.terms_of_services.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTermsOfServicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTermsOfServices<
  TData = Extract<
    Awaited<ReturnType<typeof client.terms_of_services.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.terms_of_services.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.terms_of_services.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTermsOfServicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.terms_of_services.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTermsOfServicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostTermsOfServices<
  TError = Exclude<Awaited<ReturnType<typeof client.terms_of_services.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.terms_of_services.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.terms_of_services.post>[0]
          options?: Parameters<typeof client.terms_of_services.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTermsOfServicesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useTermsOfServicesTermsOfServiceId<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.terms_of_services>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTermsOfServicesTermsOfServiceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.terms_of_services>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTermsOfServicesTermsOfServiceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTermsOfServicesTermsOfServiceId<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.terms_of_services>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTermsOfServicesTermsOfServiceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.terms_of_services>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTermsOfServicesTermsOfServiceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutTermsOfServicesTermsOfServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.terms_of_services>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.terms_of_services>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTermsOfServicesTermsOfServiceIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useTermsOfServiceUserStatuses<
  TData = Extract<
    Awaited<ReturnType<typeof client.terms_of_service_user_statuses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.terms_of_service_user_statuses.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.terms_of_service_user_statuses.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTermsOfServiceUserStatusesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.terms_of_service_user_statuses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTermsOfServiceUserStatusesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTermsOfServiceUserStatuses<
  TData = Extract<
    Awaited<ReturnType<typeof client.terms_of_service_user_statuses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.terms_of_service_user_statuses.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.terms_of_service_user_statuses.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTermsOfServiceUserStatusesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.terms_of_service_user_statuses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTermsOfServiceUserStatusesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostTermsOfServiceUserStatuses<
  TError = Exclude<
    Awaited<ReturnType<typeof client.terms_of_service_user_statuses.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTermsOfServiceUserStatusesMutationOptions<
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

export function usePutTermsOfServiceUserStatusesTermsOfServiceUserStatusId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.terms_of_service_user_statuses>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.terms_of_service_user_statuses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutTermsOfServiceUserStatusesTermsOfServiceUserStatusIdMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useCollaborationWhitelistEntries<
  TData = Extract<
    Awaited<ReturnType<typeof client.collaboration_whitelist_entries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.collaboration_whitelist_entries.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.collaboration_whitelist_entries.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollaborationWhitelistEntriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.collaboration_whitelist_entries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCollaborationWhitelistEntriesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCollaborationWhitelistEntries<
  TData = Extract<
    Awaited<ReturnType<typeof client.collaboration_whitelist_entries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.collaboration_whitelist_entries.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.collaboration_whitelist_entries.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollaborationWhitelistEntriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.collaboration_whitelist_entries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCollaborationWhitelistEntriesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostCollaborationWhitelistEntries<
  TError = Exclude<
    Awaited<ReturnType<typeof client.collaboration_whitelist_entries.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCollaborationWhitelistEntriesMutationOptions<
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

export function useCollaborationWhitelistEntriesCollaborationWhitelistEntryId<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collaboration_whitelist_entries>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollaborationWhitelistEntriesCollaborationWhitelistEntryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collaboration_whitelist_entries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCollaborationWhitelistEntriesCollaborationWhitelistEntryIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCollaborationWhitelistEntriesCollaborationWhitelistEntryId<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collaboration_whitelist_entries>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollaborationWhitelistEntriesCollaborationWhitelistEntryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collaboration_whitelist_entries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCollaborationWhitelistEntriesCollaborationWhitelistEntryIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useDeleteCollaborationWhitelistEntriesCollaborationWhitelistEntryId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.collaboration_whitelist_entries>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.collaboration_whitelist_entries>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collaboration_whitelist_entries>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.collaboration_whitelist_entries>['delete']>[0]
          options?: Parameters<
            ReturnType<typeof client.collaboration_whitelist_entries>['delete']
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
  const mutationDefaults =
    getDeleteCollaborationWhitelistEntriesCollaborationWhitelistEntryIdMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useCollaborationWhitelistExemptTargets<
  TData = Extract<
    Awaited<ReturnType<typeof client.collaboration_whitelist_exempt_targets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.collaboration_whitelist_exempt_targets.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.collaboration_whitelist_exempt_targets.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollaborationWhitelistExemptTargetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.collaboration_whitelist_exempt_targets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCollaborationWhitelistExemptTargetsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCollaborationWhitelistExemptTargets<
  TData = Extract<
    Awaited<ReturnType<typeof client.collaboration_whitelist_exempt_targets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.collaboration_whitelist_exempt_targets.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.collaboration_whitelist_exempt_targets.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollaborationWhitelistExemptTargetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.collaboration_whitelist_exempt_targets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCollaborationWhitelistExemptTargetsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostCollaborationWhitelistExemptTargets<
  TError = Exclude<
    Awaited<ReturnType<typeof client.collaboration_whitelist_exempt_targets.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCollaborationWhitelistExemptTargetsMutationOptions<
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

export function useCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetId<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collaboration_whitelist_exempt_targets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetIdQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetId<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collaboration_whitelist_exempt_targets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetIdQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useDeleteCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.collaboration_whitelist_exempt_targets>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.collaboration_whitelist_exempt_targets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetIdMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useStoragePolicies<
  TData = Extract<Awaited<ReturnType<typeof client.storage_policies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.storage_policies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.storage_policies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStoragePoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.storage_policies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStoragePoliciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStoragePolicies<
  TData = Extract<Awaited<ReturnType<typeof client.storage_policies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.storage_policies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.storage_policies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStoragePoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.storage_policies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStoragePoliciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useStoragePoliciesStoragePolicyId<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.storage_policies>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoragePoliciesStoragePolicyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.storage_policies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStoragePoliciesStoragePolicyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStoragePoliciesStoragePolicyId<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.storage_policies>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoragePoliciesStoragePolicyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.storage_policies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStoragePoliciesStoragePolicyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useStoragePolicyAssignments<
  TData = Extract<
    Awaited<ReturnType<typeof client.storage_policy_assignments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.storage_policy_assignments.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.storage_policy_assignments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoragePolicyAssignmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.storage_policy_assignments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getStoragePolicyAssignmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStoragePolicyAssignments<
  TData = Extract<
    Awaited<ReturnType<typeof client.storage_policy_assignments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.storage_policy_assignments.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.storage_policy_assignments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoragePolicyAssignmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.storage_policy_assignments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getStoragePolicyAssignmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostStoragePolicyAssignments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.storage_policy_assignments.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStoragePolicyAssignmentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useStoragePolicyAssignmentsStoragePolicyAssignmentId<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.storage_policy_assignments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoragePolicyAssignmentsStoragePolicyAssignmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.storage_policy_assignments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStoragePolicyAssignmentsStoragePolicyAssignmentIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStoragePolicyAssignmentsStoragePolicyAssignmentId<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.storage_policy_assignments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoragePolicyAssignmentsStoragePolicyAssignmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.storage_policy_assignments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStoragePolicyAssignmentsStoragePolicyAssignmentIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutStoragePolicyAssignmentsStoragePolicyAssignmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.storage_policy_assignments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.storage_policy_assignments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutStoragePolicyAssignmentsStoragePolicyAssignmentIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteStoragePolicyAssignmentsStoragePolicyAssignmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.storage_policy_assignments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.storage_policy_assignments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteStoragePolicyAssignmentsStoragePolicyAssignmentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostZipDownloads<
  TError = Exclude<Awaited<ReturnType<typeof client.zip_downloads.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.zip_downloads.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.zip_downloads.post>[0]
          options?: Parameters<typeof client.zip_downloads.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostZipDownloadsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useZipDownloadsZipDownloadIdContent<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.zip_downloads>['content']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getZipDownloadsZipDownloadIdContentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.zip_downloads>['content']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getZipDownloadsZipDownloadIdContentQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseZipDownloadsZipDownloadIdContent<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.zip_downloads>['content']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getZipDownloadsZipDownloadIdContentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.zip_downloads>['content']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getZipDownloadsZipDownloadIdContentQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useZipDownloadsZipDownloadIdStatus<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.zip_downloads>['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getZipDownloadsZipDownloadIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.zip_downloads>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getZipDownloadsZipDownloadIdStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseZipDownloadsZipDownloadIdStatus<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.zip_downloads>['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getZipDownloadsZipDownloadIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.zip_downloads>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getZipDownloadsZipDownloadIdStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostSignRequestsSignRequestIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sign_requests>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sign_requests>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSignRequestsSignRequestIdCancelMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostSignRequestsSignRequestIdResend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sign_requests>['resend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sign_requests>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSignRequestsSignRequestIdResendMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useSignRequestsSignRequestId<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sign_requests>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSignRequestsSignRequestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sign_requests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSignRequestsSignRequestIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSignRequestsSignRequestId<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sign_requests>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSignRequestsSignRequestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sign_requests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSignRequestsSignRequestIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useSignRequests<
  TData = Extract<Awaited<ReturnType<typeof client.sign_requests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sign_requests.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sign_requests.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSignRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sign_requests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSignRequestsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSignRequests<
  TData = Extract<Awaited<ReturnType<typeof client.sign_requests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sign_requests.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sign_requests.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSignRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sign_requests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSignRequestsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostSignRequests<
  TError = Exclude<Awaited<ReturnType<typeof client.sign_requests.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.sign_requests.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.sign_requests.post>[0]
          options?: Parameters<typeof client.sign_requests.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSignRequestsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useWorkflows<
  TData = Extract<Awaited<ReturnType<typeof client.workflows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.workflows.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.workflows.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWorkflowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.workflows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getWorkflowsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWorkflows<
  TData = Extract<Awaited<ReturnType<typeof client.workflows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.workflows.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.workflows.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWorkflowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.workflows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getWorkflowsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostWorkflowsWorkflowIdStart<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workflows>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWorkflowsWorkflowIdStartMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useSignTemplates<
  TData = Extract<Awaited<ReturnType<typeof client.sign_templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sign_templates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sign_templates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSignTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sign_templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSignTemplatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSignTemplates<
  TData = Extract<Awaited<ReturnType<typeof client.sign_templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sign_templates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sign_templates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSignTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sign_templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSignTemplatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useSignTemplatesTemplateId<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sign_templates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSignTemplatesTemplateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sign_templates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSignTemplatesTemplateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSignTemplatesTemplateId<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sign_templates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSignTemplatesTemplateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sign_templates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSignTemplatesTemplateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useIntegrationMappingsSlack<
  TData = Extract<
    Awaited<ReturnType<typeof client.integration_mappings.slack.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.integration_mappings.slack.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.integration_mappings.slack.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationMappingsSlackQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.integration_mappings.slack.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIntegrationMappingsSlackQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIntegrationMappingsSlack<
  TData = Extract<
    Awaited<ReturnType<typeof client.integration_mappings.slack.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.integration_mappings.slack.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.integration_mappings.slack.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationMappingsSlackQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.integration_mappings.slack.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIntegrationMappingsSlackQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostIntegrationMappingsSlack<
  TError = Exclude<
    Awaited<ReturnType<typeof client.integration_mappings.slack.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIntegrationMappingsSlackMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePutIntegrationMappingsSlackIntegrationMappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integration_mappings.slack>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.integration_mappings.slack>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutIntegrationMappingsSlackIntegrationMappingIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteIntegrationMappingsSlackIntegrationMappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integration_mappings.slack>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.integration_mappings.slack>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIntegrationMappingsSlackIntegrationMappingIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useIntegrationMappingsTeams<
  TData = Extract<
    Awaited<ReturnType<typeof client.integration_mappings.teams.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.integration_mappings.teams.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.integration_mappings.teams.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationMappingsTeamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.integration_mappings.teams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIntegrationMappingsTeamsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIntegrationMappingsTeams<
  TData = Extract<
    Awaited<ReturnType<typeof client.integration_mappings.teams.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.integration_mappings.teams.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.integration_mappings.teams.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationMappingsTeamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.integration_mappings.teams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIntegrationMappingsTeamsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostIntegrationMappingsTeams<
  TError = Exclude<
    Awaited<ReturnType<typeof client.integration_mappings.teams.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIntegrationMappingsTeamsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePutIntegrationMappingsTeamsIntegrationMappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integration_mappings.teams>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.integration_mappings.teams>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutIntegrationMappingsTeamsIntegrationMappingIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteIntegrationMappingsTeamsIntegrationMappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integration_mappings.teams>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.integration_mappings.teams>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIntegrationMappingsTeamsIntegrationMappingIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostAiAsk<
  TError = Exclude<Awaited<ReturnType<typeof client.ai.ask.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ai.ask.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ai.ask.post>[0]
          options?: Parameters<typeof client.ai.ask.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAiAskMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostAiTextGen<
  TError = Exclude<Awaited<ReturnType<typeof client.ai.text_gen.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ai.text_gen.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ai.text_gen.post>[0]
          options?: Parameters<typeof client.ai.text_gen.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAiTextGenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useAiAgentDefault<
  TData = Extract<Awaited<ReturnType<typeof client.ai_agent_default.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ai_agent_default.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ai_agent_default.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAiAgentDefaultQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ai_agent_default.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAiAgentDefaultQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAiAgentDefault<
  TData = Extract<Awaited<ReturnType<typeof client.ai_agent_default.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ai_agent_default.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ai_agent_default.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAiAgentDefaultQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ai_agent_default.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAiAgentDefaultQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostAiExtract<
  TError = Exclude<Awaited<ReturnType<typeof client.ai.extract.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ai.extract.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ai.extract.post>[0]
          options?: Parameters<typeof client.ai.extract.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAiExtractMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostAiExtractStructured<
  TError = Exclude<Awaited<ReturnType<typeof client.ai.extract_structured.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAiExtractStructuredMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useAiAgents<
  TData = Extract<Awaited<ReturnType<typeof client.ai_agents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ai_agents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ai_agents.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAiAgentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ai_agents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAiAgentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAiAgents<
  TData = Extract<Awaited<ReturnType<typeof client.ai_agents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ai_agents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ai_agents.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAiAgentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ai_agents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAiAgentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostAiAgents<
  TError = Exclude<Awaited<ReturnType<typeof client.ai_agents.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ai_agents.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ai_agents.post>[0]
          options?: Parameters<typeof client.ai_agents.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAiAgentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useAiAgentsAgentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ai_agents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ai_agents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ai_agents>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ai_agents>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAiAgentsAgentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ai_agents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAiAgentsAgentIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAiAgentsAgentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ai_agents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ai_agents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ai_agents>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ai_agents>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAiAgentsAgentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ai_agents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAiAgentsAgentIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePutAiAgentsAgentId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ai_agents>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ai_agents>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAiAgentsAgentIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteAiAgentsAgentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai_agents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ai_agents>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAiAgentsAgentIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostMetadataTaxonomies<
  TError = Exclude<Awaited<ReturnType<typeof client.metadata_taxonomies.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMetadataTaxonomiesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useMetadataTaxonomiesNamespace<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.metadata_taxonomies>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetadataTaxonomiesNamespaceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.metadata_taxonomies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMetadataTaxonomiesNamespaceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMetadataTaxonomiesNamespace<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.metadata_taxonomies>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetadataTaxonomiesNamespaceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.metadata_taxonomies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMetadataTaxonomiesNamespaceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useMetadataTaxonomiesNamespaceTaxonomyKey<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetadataTaxonomiesNamespaceTaxonomyKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMetadataTaxonomiesNamespaceTaxonomyKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMetadataTaxonomiesNamespaceTaxonomyKey<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetadataTaxonomiesNamespaceTaxonomyKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMetadataTaxonomiesNamespaceTaxonomyKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useDeleteMetadataTaxonomiesNamespaceTaxonomyKey<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.metadata_taxonomies>>['delete']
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
  const mutationDefaults = getDeleteMetadataTaxonomiesNamespaceTaxonomyKeyMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePatchMetadataTaxonomiesNamespaceTaxonomyKey<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMetadataTaxonomiesNamespaceTaxonomyKeyMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostMetadataTaxonomiesNamespaceTaxonomyKeyLevels<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMetadataTaxonomiesNamespaceTaxonomyKeyLevelsMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePatchMetadataTaxonomiesNamespaceTaxonomyKeyLevelsLevelIndex<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
            ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['levels']>['patch']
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
  const mutationDefaults =
    getPatchMetadataTaxonomiesNamespaceTaxonomyKeyLevelsLevelIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostMetadataTaxonomiesNamespaceTaxonomyKeyLevelsAppend<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMetadataTaxonomiesNamespaceTaxonomyKeyLevelsAppendMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostMetadataTaxonomiesNamespaceTaxonomyKeyLevelsTrim<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMetadataTaxonomiesNamespaceTaxonomyKeyLevelsTrimMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useMetadataTaxonomiesNamespaceTaxonomyKeyNodes<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetadataTaxonomiesNamespaceTaxonomyKeyNodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMetadataTaxonomiesNamespaceTaxonomyKeyNodesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMetadataTaxonomiesNamespaceTaxonomyKeyNodes<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetadataTaxonomiesNamespaceTaxonomyKeyNodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMetadataTaxonomiesNamespaceTaxonomyKeyNodesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostMetadataTaxonomiesNamespaceTaxonomyKeyNodes<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMetadataTaxonomiesNamespaceTaxonomyKeyNodesMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeId<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeId<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useDeleteMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeId<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
            ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>['delete']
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
  const mutationDefaults =
    getDeleteMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePatchMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeId<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
            ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.metadata_taxonomies>>['nodes']>['patch']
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
  const mutationDefaults = getPatchMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useMetadataTemplatesNamespaceTemplateKeyFieldsFieldKeyOptions<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.metadata_templates>>['fields']
      >['options']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMetadataTemplatesNamespaceTemplateKeyFieldsFieldKeyOptionsQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMetadataTemplatesNamespaceTemplateKeyFieldsFieldKeyOptions<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.metadata_templates>>['fields']
      >['options']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMetadataTemplatesNamespaceTemplateKeyFieldsFieldKeyOptionsQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
