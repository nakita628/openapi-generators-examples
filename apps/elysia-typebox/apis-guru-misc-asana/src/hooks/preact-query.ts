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

export function getAttachmentsKey() {
  return ['attachments'] as const
}

export function getBatchKey() {
  return ['batch'] as const
}

export function getCustomFieldsKey() {
  return ['custom_fields'] as const
}

export function getEnumOptionsKey() {
  return ['enum_options'] as const
}

export function getEventsKey() {
  return ['events'] as const
}

export function getGoalRelationshipsKey() {
  return ['goal_relationships'] as const
}

export function getGoalsKey() {
  return ['goals'] as const
}

export function getJobsKey() {
  return ['jobs'] as const
}

export function getOrganizationExportsKey() {
  return ['organization_exports'] as const
}

export function getPortfolioMembershipsKey() {
  return ['portfolio_memberships'] as const
}

export function getPortfoliosKey() {
  return ['portfolios'] as const
}

export function getProjectBriefsKey() {
  return ['project_briefs'] as const
}

export function getProjectMembershipsKey() {
  return ['project_memberships'] as const
}

export function getProjectStatusesKey() {
  return ['project_statuses'] as const
}

export function getProjectTemplatesKey() {
  return ['project_templates'] as const
}

export function getProjectsKey() {
  return ['projects'] as const
}

export function getSectionsKey() {
  return ['sections'] as const
}

export function getStatusUpdatesKey() {
  return ['status_updates'] as const
}

export function getStoriesKey() {
  return ['stories'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getTasksKey() {
  return ['tasks'] as const
}

export function getTeamMembershipsKey() {
  return ['team_memberships'] as const
}

export function getTeamsKey() {
  return ['teams'] as const
}

export function getTimePeriodsKey() {
  return ['time_periods'] as const
}

export function getUserTaskListsKey() {
  return ['user_task_lists'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getWebhooksKey() {
  return ['webhooks'] as const
}

export function getWorkspaceMembershipsKey() {
  return ['workspace_memberships'] as const
}

export function getWorkspacesKey() {
  return ['workspaces'] as const
}

export function getAttachmentsQueryKey(options: Parameters<typeof client.attachments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['attachments', '/attachments', keyArgs] as const
}

export function getAttachmentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.attachments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.attachments.get>>['error'], null>,
>(options: Parameters<typeof client.attachments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.attachments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAttachmentsQueryKey>
  >({
    queryKey: getAttachmentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.attachments.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAttachments<
  TData = Extract<Awaited<ReturnType<typeof client.attachments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.attachments.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.attachments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAttachmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.attachments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAttachmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAttachments<
  TData = Extract<Awaited<ReturnType<typeof client.attachments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.attachments.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.attachments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAttachmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.attachments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAttachmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAttachmentsMutationKey() {
  return ['attachments', '/attachments', 'POST'] as const
}

export function getPostAttachmentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.attachments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.attachments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.attachments.post>[0]
      options?: Parameters<typeof client.attachments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAttachmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.attachments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAttachments<
  TError = Exclude<Awaited<ReturnType<typeof client.attachments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.attachments.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.attachments.post>[0]
          options?: Parameters<typeof client.attachments.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAttachmentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAttachmentsAttachmentGidQueryKey(
  params: Parameters<typeof client.attachments>[0],
) {
  return ['attachments', '/attachments/{attachment_gid}', params] as const
}

export function getAttachmentsAttachmentGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.attachments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attachments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.attachments>[0],
  options?: Parameters<ReturnType<typeof client.attachments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.attachments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAttachmentsAttachmentGidQueryKey>
  >({
    queryKey: getAttachmentsAttachmentGidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .attachments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAttachmentsAttachmentGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.attachments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attachments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.attachments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.attachments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAttachmentsAttachmentGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.attachments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAttachmentsAttachmentGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAttachmentsAttachmentGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.attachments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attachments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.attachments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.attachments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAttachmentsAttachmentGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.attachments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAttachmentsAttachmentGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteAttachmentsAttachmentGidMutationKey() {
  return ['attachments', '/attachments/{attachment_gid}', 'DELETE'] as const
}

export function getDeleteAttachmentsAttachmentGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attachments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.attachments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.attachments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.attachments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.attachments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAttachmentsAttachmentGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.attachments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAttachmentsAttachmentGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attachments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.attachments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.attachments>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.attachments>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.attachments>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAttachmentsAttachmentGidMutationOptions<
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

export function getPostBatchMutationKey() {
  return ['batch', '/batch', 'POST'] as const
}

export function getPostBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.batch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.batch.post>[0]
      options?: Parameters<typeof client.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.batch.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.batch.post>[0]
          options?: Parameters<typeof client.batch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCustomFieldsMutationKey() {
  return ['custom_fields', '/custom_fields', 'POST'] as const
}

export function getPostCustomFieldsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.custom_fields.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.custom_fields.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.custom_fields.post>[0]
      options?: Parameters<typeof client.custom_fields.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCustomFieldsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.custom_fields.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCustomFields<
  TError = Exclude<Awaited<ReturnType<typeof client.custom_fields.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.custom_fields.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.custom_fields.post>[0]
          options?: Parameters<typeof client.custom_fields.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCustomFieldsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCustomFieldsCustomFieldGidQueryKey(
  params: Parameters<typeof client.custom_fields>[0],
) {
  return ['custom_fields', '/custom_fields/{custom_field_gid}', params] as const
}

export function getCustomFieldsCustomFieldGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.custom_fields>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_fields>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.custom_fields>[0],
  options?: Parameters<ReturnType<typeof client.custom_fields>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.custom_fields>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomFieldsCustomFieldGidQueryKey>
  >({
    queryKey: getCustomFieldsCustomFieldGidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .custom_fields(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCustomFieldsCustomFieldGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.custom_fields>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_fields>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.custom_fields>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.custom_fields>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomFieldsCustomFieldGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.custom_fields>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCustomFieldsCustomFieldGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCustomFieldsCustomFieldGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.custom_fields>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_fields>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.custom_fields>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.custom_fields>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomFieldsCustomFieldGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.custom_fields>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCustomFieldsCustomFieldGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCustomFieldsCustomFieldGidMutationKey() {
  return ['custom_fields', '/custom_fields/{custom_field_gid}', 'PUT'] as const
}

export function getPutCustomFieldsCustomFieldGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_fields>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.custom_fields>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.custom_fields>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.custom_fields>['put']>[0]
      options?: Parameters<ReturnType<typeof client.custom_fields>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCustomFieldsCustomFieldGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.custom_fields(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCustomFieldsCustomFieldGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_fields>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.custom_fields>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.custom_fields>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.custom_fields>['put']>[0]
          options?: Parameters<ReturnType<typeof client.custom_fields>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCustomFieldsCustomFieldGidMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteCustomFieldsCustomFieldGidMutationKey() {
  return ['custom_fields', '/custom_fields/{custom_field_gid}', 'DELETE'] as const
}

export function getDeleteCustomFieldsCustomFieldGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_fields>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.custom_fields>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.custom_fields>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.custom_fields>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.custom_fields>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCustomFieldsCustomFieldGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.custom_fields(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCustomFieldsCustomFieldGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_fields>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.custom_fields>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.custom_fields>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.custom_fields>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.custom_fields>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCustomFieldsCustomFieldGidMutationOptions<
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

export function getPostCustomFieldsCustomFieldGidEnumOptionsMutationKey() {
  return ['custom_fields', '/custom_fields/{custom_field_gid}/enum_options', 'POST'] as const
}

export function getPostCustomFieldsCustomFieldGidEnumOptionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_fields>['enum_options']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.custom_fields>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.custom_fields>['enum_options']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.custom_fields>['enum_options']['post']>[0]
      options?: Parameters<ReturnType<typeof client.custom_fields>['enum_options']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCustomFieldsCustomFieldGidEnumOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.custom_fields(params).enum_options.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCustomFieldsCustomFieldGidEnumOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_fields>['enum_options']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.custom_fields>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.custom_fields>['enum_options']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.custom_fields>['enum_options']['post']>[0]
          options?: Parameters<ReturnType<typeof client.custom_fields>['enum_options']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCustomFieldsCustomFieldGidEnumOptionsMutationOptions<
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

export function getPostCustomFieldsCustomFieldGidEnumOptionsInsertMutationKey() {
  return ['custom_fields', '/custom_fields/{custom_field_gid}/enum_options/insert', 'POST'] as const
}

export function getPostCustomFieldsCustomFieldGidEnumOptionsInsertMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.custom_fields>['enum_options']['insert']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.custom_fields>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.custom_fields>['enum_options']['insert']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.custom_fields>['enum_options']['insert']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.custom_fields>['enum_options']['insert']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCustomFieldsCustomFieldGidEnumOptionsInsertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .custom_fields(params)
        .enum_options.insert.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCustomFieldsCustomFieldGidEnumOptionsInsert<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.custom_fields>['enum_options']['insert']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.custom_fields>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.custom_fields>['enum_options']['insert']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.custom_fields>['enum_options']['insert']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.custom_fields>['enum_options']['insert']['post']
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
  const mutationDefaults = getPostCustomFieldsCustomFieldGidEnumOptionsInsertMutationOptions<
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

export function getPutEnumOptionsEnumOptionGidMutationKey() {
  return ['enum_options', '/enum_options/{enum_option_gid}', 'PUT'] as const
}

export function getPutEnumOptionsEnumOptionGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enum_options>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.enum_options>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.enum_options>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.enum_options>['put']>[0]
      options?: Parameters<ReturnType<typeof client.enum_options>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEnumOptionsEnumOptionGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.enum_options(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutEnumOptionsEnumOptionGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enum_options>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.enum_options>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.enum_options>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.enum_options>['put']>[0]
          options?: Parameters<ReturnType<typeof client.enum_options>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutEnumOptionsEnumOptionGidMutationOptions<TError, TOnMutateResult>(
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

export function getEventsQueryKey() {
  return ['events', '/events'] as const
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
    queryKey: getEventsQueryKey(),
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

export function getGoalRelationshipsQueryKey(
  options: Parameters<typeof client.goal_relationships.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['goal_relationships', '/goal_relationships', keyArgs] as const
}

export function getGoalRelationshipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.goal_relationships.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.goal_relationships.get>>['error'], null>,
>(options: Parameters<typeof client.goal_relationships.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.goal_relationships.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGoalRelationshipsQueryKey>
  >({
    queryKey: getGoalRelationshipsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.goal_relationships.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGoalRelationships<
  TData = Extract<
    Awaited<ReturnType<typeof client.goal_relationships.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.goal_relationships.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.goal_relationships.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGoalRelationshipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.goal_relationships.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGoalRelationshipsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGoalRelationships<
  TData = Extract<
    Awaited<ReturnType<typeof client.goal_relationships.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.goal_relationships.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.goal_relationships.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGoalRelationshipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.goal_relationships.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGoalRelationshipsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGoalRelationshipsGoalRelationshipGidQueryKey(
  params: Parameters<typeof client.goal_relationships>[0],
) {
  return ['goal_relationships', '/goal_relationships/{goal_relationship_gid}', params] as const
}

export function getGoalRelationshipsGoalRelationshipGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.goal_relationships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goal_relationships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.goal_relationships>[0],
  options?: Parameters<ReturnType<typeof client.goal_relationships>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.goal_relationships>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGoalRelationshipsGoalRelationshipGidQueryKey>
  >({
    queryKey: getGoalRelationshipsGoalRelationshipGidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .goal_relationships(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGoalRelationshipsGoalRelationshipGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.goal_relationships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goal_relationships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.goal_relationships>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.goal_relationships>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGoalRelationshipsGoalRelationshipGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.goal_relationships>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGoalRelationshipsGoalRelationshipGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGoalRelationshipsGoalRelationshipGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.goal_relationships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goal_relationships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.goal_relationships>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.goal_relationships>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGoalRelationshipsGoalRelationshipGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.goal_relationships>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGoalRelationshipsGoalRelationshipGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutGoalRelationshipsGoalRelationshipGidMutationKey() {
  return ['goal_relationships', '/goal_relationships/{goal_relationship_gid}', 'PUT'] as const
}

export function getPutGoalRelationshipsGoalRelationshipGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goal_relationships>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.goal_relationships>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.goal_relationships>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.goal_relationships>['put']>[0]
      options?: Parameters<ReturnType<typeof client.goal_relationships>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGoalRelationshipsGoalRelationshipGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.goal_relationships(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGoalRelationshipsGoalRelationshipGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goal_relationships>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.goal_relationships>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.goal_relationships>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.goal_relationships>['put']>[0]
          options?: Parameters<ReturnType<typeof client.goal_relationships>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutGoalRelationshipsGoalRelationshipGidMutationOptions<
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

export function getGoalsQueryKey(options?: Parameters<typeof client.goals.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['goals', '/goals', keyArgs] as const
}

export function getGoalsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.goals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.goals.get>>['error'], null>,
>(options?: Parameters<typeof client.goals.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.goals.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGoalsQueryKey>
  >({
    queryKey: getGoalsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.goals.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGoals<
  TData = Extract<Awaited<ReturnType<typeof client.goals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.goals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.goals.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGoalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.goals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGoalsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGoals<
  TData = Extract<Awaited<ReturnType<typeof client.goals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.goals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.goals.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGoalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.goals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGoalsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostGoalsMutationKey() {
  return ['goals', '/goals', 'POST'] as const
}

export function getPostGoalsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.goals.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.goals.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.goals.post>[0]
      options?: Parameters<typeof client.goals.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGoalsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.goals.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGoals<
  TError = Exclude<Awaited<ReturnType<typeof client.goals.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.goals.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.goals.post>[0]
          options?: Parameters<typeof client.goals.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGoalsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGoalsGoalGidQueryKey(params: Parameters<typeof client.goals>[0]) {
  return ['goals', '/goals/{goal_gid}', params] as const
}

export function getGoalsGoalGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.goals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.goals>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.goals>[0],
  options?: Parameters<ReturnType<typeof client.goals>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.goals>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGoalsGoalGidQueryKey>
  >({
    queryKey: getGoalsGoalGidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .goals(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGoalsGoalGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.goals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.goals>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.goals>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.goals>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGoalsGoalGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.goals>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGoalsGoalGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGoalsGoalGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.goals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.goals>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.goals>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.goals>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGoalsGoalGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.goals>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGoalsGoalGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutGoalsGoalGidMutationKey() {
  return ['goals', '/goals/{goal_gid}', 'PUT'] as const
}

export function getPutGoalsGoalGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.goals>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.goals>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.goals>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.goals>['put']>[0]
      options?: Parameters<ReturnType<typeof client.goals>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGoalsGoalGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.goals(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGoalsGoalGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.goals>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.goals>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.goals>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.goals>['put']>[0]
          options?: Parameters<ReturnType<typeof client.goals>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutGoalsGoalGidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteGoalsGoalGidMutationKey() {
  return ['goals', '/goals/{goal_gid}', 'DELETE'] as const
}

export function getDeleteGoalsGoalGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.goals>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.goals>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.goals>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.goals>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.goals>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGoalsGoalGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.goals(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGoalsGoalGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.goals>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.goals>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.goals>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.goals>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.goals>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteGoalsGoalGidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGoalsGoalGidAddFollowersMutationKey() {
  return ['goals', '/goals/{goal_gid}/addFollowers', 'POST'] as const
}

export function getPostGoalsGoalGidAddFollowersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goals>['addFollowers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.goals>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.goals>['addFollowers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.goals>['addFollowers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.goals>['addFollowers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGoalsGoalGidAddFollowersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.goals(params).addFollowers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGoalsGoalGidAddFollowers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goals>['addFollowers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.goals>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.goals>['addFollowers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.goals>['addFollowers']['post']>[0]
          options?: Parameters<ReturnType<typeof client.goals>['addFollowers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGoalsGoalGidAddFollowersMutationOptions<TError, TOnMutateResult>(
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

export function getPostGoalsGoalGidAddSupportingRelationshipMutationKey() {
  return ['goals', '/goals/{goal_gid}/addSupportingRelationship', 'POST'] as const
}

export function getPostGoalsGoalGidAddSupportingRelationshipMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.goals>['addSupportingRelationship']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.goals>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.goals>['addSupportingRelationship']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.goals>['addSupportingRelationship']['post']>[0]
      options?: Parameters<ReturnType<typeof client.goals>['addSupportingRelationship']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGoalsGoalGidAddSupportingRelationshipMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .goals(params)
        .addSupportingRelationship.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGoalsGoalGidAddSupportingRelationship<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.goals>['addSupportingRelationship']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.goals>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.goals>['addSupportingRelationship']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.goals>['addSupportingRelationship']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.goals>['addSupportingRelationship']['post']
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
  const mutationDefaults = getPostGoalsGoalGidAddSupportingRelationshipMutationOptions<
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

export function getGoalsGoalGidParentGoalsQueryKey(params: Parameters<typeof client.goals>[0]) {
  return ['goals', '/goals/{goal_gid}/parentGoals', params] as const
}

export function getGoalsGoalGidParentGoalsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.goals>['parentGoals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goals>['parentGoals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.goals>[0],
  options?: Parameters<ReturnType<typeof client.goals>['parentGoals']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.goals>['parentGoals']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGoalsGoalGidParentGoalsQueryKey>
  >({
    queryKey: getGoalsGoalGidParentGoalsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .goals(params)
        .parentGoals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGoalsGoalGidParentGoals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.goals>['parentGoals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goals>['parentGoals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.goals>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.goals>['parentGoals']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGoalsGoalGidParentGoalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.goals>['parentGoals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGoalsGoalGidParentGoalsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGoalsGoalGidParentGoals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.goals>['parentGoals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goals>['parentGoals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.goals>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.goals>['parentGoals']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGoalsGoalGidParentGoalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.goals>['parentGoals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGoalsGoalGidParentGoalsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostGoalsGoalGidRemoveFollowersMutationKey() {
  return ['goals', '/goals/{goal_gid}/removeFollowers', 'POST'] as const
}

export function getPostGoalsGoalGidRemoveFollowersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goals>['removeFollowers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.goals>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.goals>['removeFollowers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.goals>['removeFollowers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.goals>['removeFollowers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGoalsGoalGidRemoveFollowersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.goals(params).removeFollowers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGoalsGoalGidRemoveFollowers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goals>['removeFollowers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.goals>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.goals>['removeFollowers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.goals>['removeFollowers']['post']>[0]
          options?: Parameters<ReturnType<typeof client.goals>['removeFollowers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGoalsGoalGidRemoveFollowersMutationOptions<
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

export function getPostGoalsGoalGidRemoveSupportingRelationshipMutationKey() {
  return ['goals', '/goals/{goal_gid}/removeSupportingRelationship', 'POST'] as const
}

export function getPostGoalsGoalGidRemoveSupportingRelationshipMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.goals>['removeSupportingRelationship']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.goals>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.goals>['removeSupportingRelationship']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.goals>['removeSupportingRelationship']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.goals>['removeSupportingRelationship']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGoalsGoalGidRemoveSupportingRelationshipMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .goals(params)
        .removeSupportingRelationship.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGoalsGoalGidRemoveSupportingRelationship<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.goals>['removeSupportingRelationship']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.goals>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.goals>['removeSupportingRelationship']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.goals>['removeSupportingRelationship']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.goals>['removeSupportingRelationship']['post']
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
  const mutationDefaults = getPostGoalsGoalGidRemoveSupportingRelationshipMutationOptions<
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

export function getPostGoalsGoalGidSetMetricMutationKey() {
  return ['goals', '/goals/{goal_gid}/setMetric', 'POST'] as const
}

export function getPostGoalsGoalGidSetMetricMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goals>['setMetric']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.goals>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.goals>['setMetric']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.goals>['setMetric']['post']>[0]
      options?: Parameters<ReturnType<typeof client.goals>['setMetric']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGoalsGoalGidSetMetricMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.goals(params).setMetric.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGoalsGoalGidSetMetric<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goals>['setMetric']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.goals>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.goals>['setMetric']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.goals>['setMetric']['post']>[0]
          options?: Parameters<ReturnType<typeof client.goals>['setMetric']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGoalsGoalGidSetMetricMutationOptions<TError, TOnMutateResult>(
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

export function getPostGoalsGoalGidSetMetricCurrentValueMutationKey() {
  return ['goals', '/goals/{goal_gid}/setMetricCurrentValue', 'POST'] as const
}

export function getPostGoalsGoalGidSetMetricCurrentValueMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goals>['setMetricCurrentValue']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.goals>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.goals>['setMetricCurrentValue']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.goals>['setMetricCurrentValue']['post']>[0]
      options?: Parameters<ReturnType<typeof client.goals>['setMetricCurrentValue']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGoalsGoalGidSetMetricCurrentValueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.goals(params).setMetricCurrentValue.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGoalsGoalGidSetMetricCurrentValue<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goals>['setMetricCurrentValue']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.goals>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.goals>['setMetricCurrentValue']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.goals>['setMetricCurrentValue']['post']>[0]
          options?: Parameters<ReturnType<typeof client.goals>['setMetricCurrentValue']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGoalsGoalGidSetMetricCurrentValueMutationOptions<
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

export function getJobsJobGidQueryKey(params: Parameters<typeof client.jobs>[0]) {
  return ['jobs', '/jobs/{job_gid}', params] as const
}

export function getJobsJobGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: Parameters<ReturnType<typeof client.jobs>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getJobsJobGidQueryKey>
  >({
    queryKey: getJobsJobGidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .jobs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useJobsJobGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJobsJobGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getJobsJobGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseJobsJobGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJobsJobGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getJobsJobGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostOrganizationExportsMutationKey() {
  return ['organization_exports', '/organization_exports', 'POST'] as const
}

export function getPostOrganizationExportsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.organization_exports.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.organization_exports.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.organization_exports.post>[0]
      options?: Parameters<typeof client.organization_exports.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationExportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organization_exports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationExports<
  TError = Exclude<Awaited<ReturnType<typeof client.organization_exports.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.organization_exports.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.organization_exports.post>[0]
          options?: Parameters<typeof client.organization_exports.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrganizationExportsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrganizationExportsOrganizationExportGidQueryKey(
  params: Parameters<typeof client.organization_exports>[0],
) {
  return [
    'organization_exports',
    '/organization_exports/{organization_export_gid}',
    params,
  ] as const
}

export function getOrganizationExportsOrganizationExportGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organization_exports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization_exports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organization_exports>[0],
  options?: Parameters<ReturnType<typeof client.organization_exports>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organization_exports>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationExportsOrganizationExportGidQueryKey>
  >({
    queryKey: getOrganizationExportsOrganizationExportGidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organization_exports(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationExportsOrganizationExportGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organization_exports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization_exports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organization_exports>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organization_exports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationExportsOrganizationExportGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organization_exports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationExportsOrganizationExportGidQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationExportsOrganizationExportGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organization_exports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization_exports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organization_exports>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organization_exports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationExportsOrganizationExportGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organization_exports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationExportsOrganizationExportGidQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPortfolioMembershipsQueryKey() {
  return ['portfolio_memberships', '/portfolio_memberships'] as const
}

export function getPortfolioMembershipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.portfolio_memberships.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.portfolio_memberships.get>>['error'], null>,
>(options?: Parameters<typeof client.portfolio_memberships.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.portfolio_memberships.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPortfolioMembershipsQueryKey>
  >({
    queryKey: getPortfolioMembershipsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.portfolio_memberships.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePortfolioMemberships<
  TData = Extract<
    Awaited<ReturnType<typeof client.portfolio_memberships.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.portfolio_memberships.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.portfolio_memberships.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPortfolioMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.portfolio_memberships.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPortfolioMembershipsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePortfolioMemberships<
  TData = Extract<
    Awaited<ReturnType<typeof client.portfolio_memberships.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.portfolio_memberships.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.portfolio_memberships.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPortfolioMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.portfolio_memberships.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPortfolioMembershipsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPortfolioMembershipsPortfolioMembershipGidQueryKey(
  params: Parameters<typeof client.portfolio_memberships>[0],
) {
  return [
    'portfolio_memberships',
    '/portfolio_memberships/{portfolio_membership_gid}',
    params,
  ] as const
}

export function getPortfolioMembershipsPortfolioMembershipGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.portfolio_memberships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portfolio_memberships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.portfolio_memberships>[0],
  options?: Parameters<ReturnType<typeof client.portfolio_memberships>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.portfolio_memberships>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPortfolioMembershipsPortfolioMembershipGidQueryKey>
  >({
    queryKey: getPortfolioMembershipsPortfolioMembershipGidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .portfolio_memberships(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePortfolioMembershipsPortfolioMembershipGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.portfolio_memberships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portfolio_memberships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.portfolio_memberships>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.portfolio_memberships>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPortfolioMembershipsPortfolioMembershipGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.portfolio_memberships>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPortfolioMembershipsPortfolioMembershipGidQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePortfolioMembershipsPortfolioMembershipGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.portfolio_memberships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portfolio_memberships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.portfolio_memberships>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.portfolio_memberships>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPortfolioMembershipsPortfolioMembershipGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.portfolio_memberships>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPortfolioMembershipsPortfolioMembershipGidQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPortfoliosQueryKey(options: Parameters<typeof client.portfolios.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['portfolios', '/portfolios', keyArgs] as const
}

export function getPortfoliosQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.portfolios.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.portfolios.get>>['error'], null>,
>(options: Parameters<typeof client.portfolios.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.portfolios.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPortfoliosQueryKey>
  >({
    queryKey: getPortfoliosQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.portfolios.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePortfolios<
  TData = Extract<Awaited<ReturnType<typeof client.portfolios.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.portfolios.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.portfolios.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPortfoliosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.portfolios.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPortfoliosQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePortfolios<
  TData = Extract<Awaited<ReturnType<typeof client.portfolios.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.portfolios.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.portfolios.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPortfoliosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.portfolios.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPortfoliosQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPortfoliosMutationKey() {
  return ['portfolios', '/portfolios', 'POST'] as const
}

export function getPostPortfoliosMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.portfolios.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.portfolios.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.portfolios.post>[0]
      options?: Parameters<typeof client.portfolios.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfoliosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolios.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPortfolios<
  TError = Exclude<Awaited<ReturnType<typeof client.portfolios.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.portfolios.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.portfolios.post>[0]
          options?: Parameters<typeof client.portfolios.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPortfoliosMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPortfoliosPortfolioGidQueryKey(params: Parameters<typeof client.portfolios>[0]) {
  return ['portfolios', '/portfolios/{portfolio_gid}', params] as const
}

export function getPortfoliosPortfolioGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.portfolios>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.portfolios>[0],
  options?: Parameters<ReturnType<typeof client.portfolios>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.portfolios>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPortfoliosPortfolioGidQueryKey>
  >({
    queryKey: getPortfoliosPortfolioGidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .portfolios(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePortfoliosPortfolioGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.portfolios>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.portfolios>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPortfoliosPortfolioGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.portfolios>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPortfoliosPortfolioGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePortfoliosPortfolioGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.portfolios>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.portfolios>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPortfoliosPortfolioGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.portfolios>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPortfoliosPortfolioGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutPortfoliosPortfolioGidMutationKey() {
  return ['portfolios', '/portfolios/{portfolio_gid}', 'PUT'] as const
}

export function getPutPortfoliosPortfolioGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.portfolios>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.portfolios>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.portfolios>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.portfolios>['put']>[0]
      options?: Parameters<ReturnType<typeof client.portfolios>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPortfoliosPortfolioGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolios(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPortfoliosPortfolioGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.portfolios>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.portfolios>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.portfolios>['put']>[0]
          options?: Parameters<ReturnType<typeof client.portfolios>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPortfoliosPortfolioGidMutationOptions<TError, TOnMutateResult>(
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

export function getDeletePortfoliosPortfolioGidMutationKey() {
  return ['portfolios', '/portfolios/{portfolio_gid}', 'DELETE'] as const
}

export function getDeletePortfoliosPortfolioGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.portfolios>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.portfolios>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.portfolios>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.portfolios>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePortfoliosPortfolioGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolios(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePortfoliosPortfolioGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.portfolios>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.portfolios>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.portfolios>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePortfoliosPortfolioGidMutationOptions<TError, TOnMutateResult>(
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

export function getPostPortfoliosPortfolioGidAddCustomFieldSettingMutationKey() {
  return ['portfolios', '/portfolios/{portfolio_gid}/addCustomFieldSetting', 'POST'] as const
}

export function getPostPortfoliosPortfolioGidAddCustomFieldSettingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.portfolios>['addCustomFieldSetting']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.portfolios>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.portfolios>['addCustomFieldSetting']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.portfolios>['addCustomFieldSetting']['post']>[0]
      options?: Parameters<ReturnType<typeof client.portfolios>['addCustomFieldSetting']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfoliosPortfolioGidAddCustomFieldSettingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .portfolios(params)
        .addCustomFieldSetting.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPortfoliosPortfolioGidAddCustomFieldSetting<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.portfolios>['addCustomFieldSetting']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.portfolios>['addCustomFieldSetting']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.portfolios>['addCustomFieldSetting']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.portfolios>['addCustomFieldSetting']['post']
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
  const mutationDefaults = getPostPortfoliosPortfolioGidAddCustomFieldSettingMutationOptions<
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

export function getPostPortfoliosPortfolioGidAddItemMutationKey() {
  return ['portfolios', '/portfolios/{portfolio_gid}/addItem', 'POST'] as const
}

export function getPostPortfoliosPortfolioGidAddItemMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['addItem']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.portfolios>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.portfolios>['addItem']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.portfolios>['addItem']['post']>[0]
      options?: Parameters<ReturnType<typeof client.portfolios>['addItem']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfoliosPortfolioGidAddItemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolios(params).addItem.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPortfoliosPortfolioGidAddItem<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['addItem']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.portfolios>['addItem']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.portfolios>['addItem']['post']>[0]
          options?: Parameters<ReturnType<typeof client.portfolios>['addItem']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPortfoliosPortfolioGidAddItemMutationOptions<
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

export function getPostPortfoliosPortfolioGidAddMembersMutationKey() {
  return ['portfolios', '/portfolios/{portfolio_gid}/addMembers', 'POST'] as const
}

export function getPostPortfoliosPortfolioGidAddMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['addMembers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.portfolios>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.portfolios>['addMembers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.portfolios>['addMembers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.portfolios>['addMembers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfoliosPortfolioGidAddMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolios(params).addMembers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPortfoliosPortfolioGidAddMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['addMembers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.portfolios>['addMembers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.portfolios>['addMembers']['post']>[0]
          options?: Parameters<ReturnType<typeof client.portfolios>['addMembers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPortfoliosPortfolioGidAddMembersMutationOptions<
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

export function getPortfoliosPortfolioGidCustomFieldSettingsQueryKey(
  params: Parameters<typeof client.portfolios>[0],
) {
  return ['portfolios', '/portfolios/{portfolio_gid}/custom_field_settings', params] as const
}

export function getPortfoliosPortfolioGidCustomFieldSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['custom_field_settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.portfolios>['custom_field_settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.portfolios>[0],
  options?: Parameters<ReturnType<typeof client.portfolios>['custom_field_settings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.portfolios>['custom_field_settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPortfoliosPortfolioGidCustomFieldSettingsQueryKey>
  >({
    queryKey: getPortfoliosPortfolioGidCustomFieldSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .portfolios(params)
        .custom_field_settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePortfoliosPortfolioGidCustomFieldSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['custom_field_settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.portfolios>['custom_field_settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.portfolios>['custom_field_settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPortfoliosPortfolioGidCustomFieldSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.portfolios>['custom_field_settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPortfoliosPortfolioGidCustomFieldSettingsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePortfoliosPortfolioGidCustomFieldSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['custom_field_settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.portfolios>['custom_field_settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.portfolios>['custom_field_settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPortfoliosPortfolioGidCustomFieldSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.portfolios>['custom_field_settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPortfoliosPortfolioGidCustomFieldSettingsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPortfoliosPortfolioGidItemsQueryKey(
  params: Parameters<typeof client.portfolios>[0],
) {
  return ['portfolios', '/portfolios/{portfolio_gid}/items', params] as const
}

export function getPortfoliosPortfolioGidItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.portfolios>[0],
  options?: Parameters<ReturnType<typeof client.portfolios>['items']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.portfolios>['items']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPortfoliosPortfolioGidItemsQueryKey>
  >({
    queryKey: getPortfoliosPortfolioGidItemsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .portfolios(params)
        .items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePortfoliosPortfolioGidItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.portfolios>['items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPortfoliosPortfolioGidItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.portfolios>['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPortfoliosPortfolioGidItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePortfoliosPortfolioGidItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.portfolios>['items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPortfoliosPortfolioGidItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.portfolios>['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPortfoliosPortfolioGidItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPortfoliosPortfolioGidPortfolioMembershipsQueryKey(
  params: Parameters<typeof client.portfolios>[0],
) {
  return ['portfolios', '/portfolios/{portfolio_gid}/portfolio_memberships', params] as const
}

export function getPortfoliosPortfolioGidPortfolioMembershipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['portfolio_memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.portfolios>['portfolio_memberships']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.portfolios>[0],
  options?: Parameters<ReturnType<typeof client.portfolios>['portfolio_memberships']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.portfolios>['portfolio_memberships']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPortfoliosPortfolioGidPortfolioMembershipsQueryKey>
  >({
    queryKey: getPortfoliosPortfolioGidPortfolioMembershipsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .portfolios(params)
        .portfolio_memberships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePortfoliosPortfolioGidPortfolioMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['portfolio_memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.portfolios>['portfolio_memberships']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.portfolios>['portfolio_memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPortfoliosPortfolioGidPortfolioMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.portfolios>['portfolio_memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPortfoliosPortfolioGidPortfolioMembershipsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePortfoliosPortfolioGidPortfolioMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['portfolio_memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.portfolios>['portfolio_memberships']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.portfolios>['portfolio_memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPortfoliosPortfolioGidPortfolioMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.portfolios>['portfolio_memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPortfoliosPortfolioGidPortfolioMembershipsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostPortfoliosPortfolioGidRemoveCustomFieldSettingMutationKey() {
  return ['portfolios', '/portfolios/{portfolio_gid}/removeCustomFieldSetting', 'POST'] as const
}

export function getPostPortfoliosPortfolioGidRemoveCustomFieldSettingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.portfolios>['removeCustomFieldSetting']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.portfolios>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.portfolios>['removeCustomFieldSetting']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.portfolios>['removeCustomFieldSetting']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.portfolios>['removeCustomFieldSetting']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfoliosPortfolioGidRemoveCustomFieldSettingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .portfolios(params)
        .removeCustomFieldSetting.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPortfoliosPortfolioGidRemoveCustomFieldSetting<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.portfolios>['removeCustomFieldSetting']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.portfolios>['removeCustomFieldSetting']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.portfolios>['removeCustomFieldSetting']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.portfolios>['removeCustomFieldSetting']['post']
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
  const mutationDefaults = getPostPortfoliosPortfolioGidRemoveCustomFieldSettingMutationOptions<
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

export function getPostPortfoliosPortfolioGidRemoveItemMutationKey() {
  return ['portfolios', '/portfolios/{portfolio_gid}/removeItem', 'POST'] as const
}

export function getPostPortfoliosPortfolioGidRemoveItemMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['removeItem']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.portfolios>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.portfolios>['removeItem']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.portfolios>['removeItem']['post']>[0]
      options?: Parameters<ReturnType<typeof client.portfolios>['removeItem']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfoliosPortfolioGidRemoveItemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolios(params).removeItem.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPortfoliosPortfolioGidRemoveItem<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['removeItem']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.portfolios>['removeItem']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.portfolios>['removeItem']['post']>[0]
          options?: Parameters<ReturnType<typeof client.portfolios>['removeItem']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPortfoliosPortfolioGidRemoveItemMutationOptions<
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

export function getPostPortfoliosPortfolioGidRemoveMembersMutationKey() {
  return ['portfolios', '/portfolios/{portfolio_gid}/removeMembers', 'POST'] as const
}

export function getPostPortfoliosPortfolioGidRemoveMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['removeMembers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.portfolios>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.portfolios>['removeMembers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.portfolios>['removeMembers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.portfolios>['removeMembers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfoliosPortfolioGidRemoveMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolios(params).removeMembers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPortfoliosPortfolioGidRemoveMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['removeMembers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.portfolios>['removeMembers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.portfolios>['removeMembers']['post']>[0]
          options?: Parameters<ReturnType<typeof client.portfolios>['removeMembers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPortfoliosPortfolioGidRemoveMembersMutationOptions<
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

export function getProjectBriefsProjectBriefGidQueryKey(
  params: Parameters<typeof client.project_briefs>[0],
) {
  return ['project_briefs', '/project_briefs/{project_brief_gid}', params] as const
}

export function getProjectBriefsProjectBriefGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project_briefs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_briefs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project_briefs>[0],
  options?: Parameters<ReturnType<typeof client.project_briefs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.project_briefs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectBriefsProjectBriefGidQueryKey>
  >({
    queryKey: getProjectBriefsProjectBriefGidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .project_briefs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectBriefsProjectBriefGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project_briefs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_briefs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project_briefs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.project_briefs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectBriefsProjectBriefGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.project_briefs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectBriefsProjectBriefGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectBriefsProjectBriefGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project_briefs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_briefs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project_briefs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.project_briefs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectBriefsProjectBriefGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.project_briefs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectBriefsProjectBriefGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutProjectBriefsProjectBriefGidMutationKey() {
  return ['project_briefs', '/project_briefs/{project_brief_gid}', 'PUT'] as const
}

export function getPutProjectBriefsProjectBriefGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_briefs>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.project_briefs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.project_briefs>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.project_briefs>['put']>[0]
      options?: Parameters<ReturnType<typeof client.project_briefs>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProjectBriefsProjectBriefGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.project_briefs(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProjectBriefsProjectBriefGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_briefs>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.project_briefs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.project_briefs>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.project_briefs>['put']>[0]
          options?: Parameters<ReturnType<typeof client.project_briefs>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutProjectBriefsProjectBriefGidMutationOptions<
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

export function getDeleteProjectBriefsProjectBriefGidMutationKey() {
  return ['project_briefs', '/project_briefs/{project_brief_gid}', 'DELETE'] as const
}

export function getDeleteProjectBriefsProjectBriefGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_briefs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.project_briefs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.project_briefs>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.project_briefs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.project_briefs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectBriefsProjectBriefGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.project_briefs(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectBriefsProjectBriefGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_briefs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.project_briefs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.project_briefs>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.project_briefs>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.project_briefs>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteProjectBriefsProjectBriefGidMutationOptions<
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

export function getProjectMembershipsProjectMembershipGidQueryKey(
  params: Parameters<typeof client.project_memberships>[0],
) {
  return ['project_memberships', '/project_memberships/{project_membership_gid}', params] as const
}

export function getProjectMembershipsProjectMembershipGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project_memberships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_memberships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project_memberships>[0],
  options?: Parameters<ReturnType<typeof client.project_memberships>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.project_memberships>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectMembershipsProjectMembershipGidQueryKey>
  >({
    queryKey: getProjectMembershipsProjectMembershipGidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .project_memberships(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectMembershipsProjectMembershipGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project_memberships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_memberships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project_memberships>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.project_memberships>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectMembershipsProjectMembershipGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.project_memberships>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectMembershipsProjectMembershipGidQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectMembershipsProjectMembershipGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project_memberships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_memberships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project_memberships>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.project_memberships>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectMembershipsProjectMembershipGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.project_memberships>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectMembershipsProjectMembershipGidQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProjectStatusesProjectStatusGidQueryKey(
  params: Parameters<typeof client.project_statuses>[0],
) {
  return ['project_statuses', '/project_statuses/{project_status_gid}', params] as const
}

export function getProjectStatusesProjectStatusGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project_statuses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_statuses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project_statuses>[0],
  options?: Parameters<ReturnType<typeof client.project_statuses>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.project_statuses>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectStatusesProjectStatusGidQueryKey>
  >({
    queryKey: getProjectStatusesProjectStatusGidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .project_statuses(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectStatusesProjectStatusGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project_statuses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_statuses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project_statuses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.project_statuses>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectStatusesProjectStatusGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.project_statuses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectStatusesProjectStatusGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectStatusesProjectStatusGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project_statuses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_statuses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project_statuses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.project_statuses>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectStatusesProjectStatusGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.project_statuses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectStatusesProjectStatusGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteProjectStatusesProjectStatusGidMutationKey() {
  return ['project_statuses', '/project_statuses/{project_status_gid}', 'DELETE'] as const
}

export function getDeleteProjectStatusesProjectStatusGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_statuses>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.project_statuses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.project_statuses>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.project_statuses>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.project_statuses>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectStatusesProjectStatusGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.project_statuses(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectStatusesProjectStatusGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_statuses>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.project_statuses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.project_statuses>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.project_statuses>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.project_statuses>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteProjectStatusesProjectStatusGidMutationOptions<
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

export function getProjectTemplatesQueryKey(
  options?: Parameters<typeof client.project_templates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['project_templates', '/project_templates', keyArgs] as const
}

export function getProjectTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.project_templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.project_templates.get>>['error'], null>,
>(options?: Parameters<typeof client.project_templates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.project_templates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProjectTemplatesQueryKey>
  >({
    queryKey: getProjectTemplatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.project_templates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProjectTemplates<
  TData = Extract<
    Awaited<ReturnType<typeof client.project_templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.project_templates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.project_templates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProjectTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.project_templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProjectTemplatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProjectTemplates<
  TData = Extract<
    Awaited<ReturnType<typeof client.project_templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.project_templates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.project_templates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProjectTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.project_templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProjectTemplatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getProjectTemplatesProjectTemplateGidQueryKey(
  params: Parameters<typeof client.project_templates>[0],
) {
  return ['project_templates', '/project_templates/{project_template_gid}', params] as const
}

export function getProjectTemplatesProjectTemplateGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project_templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project_templates>[0],
  options?: Parameters<ReturnType<typeof client.project_templates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.project_templates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectTemplatesProjectTemplateGidQueryKey>
  >({
    queryKey: getProjectTemplatesProjectTemplateGidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .project_templates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectTemplatesProjectTemplateGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project_templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project_templates>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.project_templates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectTemplatesProjectTemplateGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.project_templates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectTemplatesProjectTemplateGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectTemplatesProjectTemplateGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project_templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project_templates>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.project_templates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectTemplatesProjectTemplateGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.project_templates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectTemplatesProjectTemplateGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostProjectTemplatesProjectTemplateGidInstantiateProjectMutationKey() {
  return [
    'project_templates',
    '/project_templates/{project_template_gid}/instantiateProject',
    'POST',
  ] as const
}

export function getPostProjectTemplatesProjectTemplateGidInstantiateProjectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.project_templates>['instantiateProject']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.project_templates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.project_templates>['instantiateProject']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.project_templates>['instantiateProject']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.project_templates>['instantiateProject']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectTemplatesProjectTemplateGidInstantiateProjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .project_templates(params)
        .instantiateProject.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectTemplatesProjectTemplateGidInstantiateProject<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.project_templates>['instantiateProject']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.project_templates>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.project_templates>['instantiateProject']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.project_templates>['instantiateProject']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.project_templates>['instantiateProject']['post']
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
    getPostProjectTemplatesProjectTemplateGidInstantiateProjectMutationOptions<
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

export function getProjectsQueryKey(options?: Parameters<typeof client.projects.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects', keyArgs] as const
}

export function getProjectsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.projects.get>>['error'], null>,
>(options?: Parameters<typeof client.projects.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsQueryKey>
  >({
    queryKey: getProjectsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProjects<
  TData = Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProjectsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProjects<
  TData = Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProjectsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostProjectsMutationKey() {
  return ['projects', '/projects', 'POST'] as const
}

export function getPostProjectsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.projects.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.projects.post>[0]
      options?: Parameters<typeof client.projects.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.projects.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.projects.post>[0]
          options?: Parameters<typeof client.projects.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProjectsProjectGidQueryKey(params: Parameters<typeof client.projects>[0]) {
  return ['projects', '/projects/{project_gid}', params] as const
}

export function getProjectsProjectGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectGidQueryKey>
  >({
    queryKey: getProjectsProjectGidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProjectsProjectGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProjectsProjectGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProjectsProjectGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutProjectsProjectGidMutationKey() {
  return ['projects', '/projects/{project_gid}', 'PUT'] as const
}

export function getPutProjectsProjectGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['put']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProjectsProjectGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProjectsProjectGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['put']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutProjectsProjectGidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteProjectsProjectGidMutationKey() {
  return ['projects', '/projects/{project_gid}', 'DELETE'] as const
}

export function getDeleteProjectsProjectGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.projects>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectsProjectGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectsProjectGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.projects>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteProjectsProjectGidMutationOptions<TError, TOnMutateResult>(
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

export function getPostProjectsProjectGidAddCustomFieldSettingMutationKey() {
  return ['projects', '/projects/{project_gid}/addCustomFieldSetting', 'POST'] as const
}

export function getPostProjectsProjectGidAddCustomFieldSettingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['addCustomFieldSetting']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['addCustomFieldSetting']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['addCustomFieldSetting']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['addCustomFieldSetting']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectGidAddCustomFieldSettingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)
        .addCustomFieldSetting.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectGidAddCustomFieldSetting<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['addCustomFieldSetting']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['addCustomFieldSetting']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['addCustomFieldSetting']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.projects>['addCustomFieldSetting']['post']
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
  const mutationDefaults = getPostProjectsProjectGidAddCustomFieldSettingMutationOptions<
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

export function getPostProjectsProjectGidAddFollowersMutationKey() {
  return ['projects', '/projects/{project_gid}/addFollowers', 'POST'] as const
}

export function getPostProjectsProjectGidAddFollowersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['addFollowers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['addFollowers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['addFollowers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['addFollowers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectGidAddFollowersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).addFollowers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectGidAddFollowers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['addFollowers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['addFollowers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['addFollowers']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['addFollowers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsProjectGidAddFollowersMutationOptions<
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

export function getPostProjectsProjectGidAddMembersMutationKey() {
  return ['projects', '/projects/{project_gid}/addMembers', 'POST'] as const
}

export function getPostProjectsProjectGidAddMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['addMembers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['addMembers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['addMembers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['addMembers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectGidAddMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).addMembers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectGidAddMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['addMembers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['addMembers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['addMembers']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['addMembers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsProjectGidAddMembersMutationOptions<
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

export function getProjectsProjectGidCustomFieldSettingsQueryKey(
  params: Parameters<typeof client.projects>[0],
) {
  return ['projects', '/projects/{project_gid}/custom_field_settings', params] as const
}

export function getProjectsProjectGidCustomFieldSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['custom_field_settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['custom_field_settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['custom_field_settings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['custom_field_settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectGidCustomFieldSettingsQueryKey>
  >({
    queryKey: getProjectsProjectGidCustomFieldSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .custom_field_settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectGidCustomFieldSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['custom_field_settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['custom_field_settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['custom_field_settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectGidCustomFieldSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['custom_field_settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectGidCustomFieldSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectGidCustomFieldSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['custom_field_settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['custom_field_settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['custom_field_settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectGidCustomFieldSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['custom_field_settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectGidCustomFieldSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostProjectsProjectGidDuplicateMutationKey() {
  return ['projects', '/projects/{project_gid}/duplicate', 'POST'] as const
}

export function getPostProjectsProjectGidDuplicateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['duplicate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['duplicate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['duplicate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['duplicate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectGidDuplicateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).duplicate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectGidDuplicate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['duplicate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['duplicate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['duplicate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['duplicate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsProjectGidDuplicateMutationOptions<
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

export function getPostProjectsProjectGidProjectBriefsMutationKey() {
  return ['projects', '/projects/{project_gid}/project_briefs', 'POST'] as const
}

export function getPostProjectsProjectGidProjectBriefsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['project_briefs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['project_briefs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['project_briefs']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['project_briefs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectGidProjectBriefsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).project_briefs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectGidProjectBriefs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['project_briefs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['project_briefs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['project_briefs']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['project_briefs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsProjectGidProjectBriefsMutationOptions<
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

export function getProjectsProjectGidProjectMembershipsQueryKey(
  params: Parameters<typeof client.projects>[0],
) {
  return ['projects', '/projects/{project_gid}/project_memberships', params] as const
}

export function getProjectsProjectGidProjectMembershipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['project_memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['project_memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['project_memberships']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['project_memberships']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectGidProjectMembershipsQueryKey>
  >({
    queryKey: getProjectsProjectGidProjectMembershipsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .project_memberships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectGidProjectMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['project_memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['project_memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['project_memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectGidProjectMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['project_memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectGidProjectMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectGidProjectMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['project_memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['project_memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['project_memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectGidProjectMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['project_memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectGidProjectMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProjectsProjectGidProjectStatusesQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['project_statuses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{project_gid}/project_statuses', params, keyArgs] as const
}

export function getProjectsProjectGidProjectStatusesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['project_statuses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['project_statuses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['project_statuses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['project_statuses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectGidProjectStatusesQueryKey>
  >({
    queryKey: getProjectsProjectGidProjectStatusesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .project_statuses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectGidProjectStatuses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['project_statuses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['project_statuses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['project_statuses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectGidProjectStatusesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['project_statuses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectGidProjectStatusesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectGidProjectStatuses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['project_statuses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['project_statuses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['project_statuses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectGidProjectStatusesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['project_statuses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectGidProjectStatusesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostProjectsProjectGidProjectStatusesMutationKey() {
  return ['projects', '/projects/{project_gid}/project_statuses', 'POST'] as const
}

export function getPostProjectsProjectGidProjectStatusesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['project_statuses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['project_statuses']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['project_statuses']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['project_statuses']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectGidProjectStatusesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).project_statuses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectGidProjectStatuses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['project_statuses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['project_statuses']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['project_statuses']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['project_statuses']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsProjectGidProjectStatusesMutationOptions<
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

export function getPostProjectsProjectGidRemoveCustomFieldSettingMutationKey() {
  return ['projects', '/projects/{project_gid}/removeCustomFieldSetting', 'POST'] as const
}

export function getPostProjectsProjectGidRemoveCustomFieldSettingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['removeCustomFieldSetting']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['removeCustomFieldSetting']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['removeCustomFieldSetting']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.projects>['removeCustomFieldSetting']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectGidRemoveCustomFieldSettingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)
        .removeCustomFieldSetting.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectGidRemoveCustomFieldSetting<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['removeCustomFieldSetting']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.projects>['removeCustomFieldSetting']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.projects>['removeCustomFieldSetting']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.projects>['removeCustomFieldSetting']['post']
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
  const mutationDefaults = getPostProjectsProjectGidRemoveCustomFieldSettingMutationOptions<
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

export function getPostProjectsProjectGidRemoveFollowersMutationKey() {
  return ['projects', '/projects/{project_gid}/removeFollowers', 'POST'] as const
}

export function getPostProjectsProjectGidRemoveFollowersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['removeFollowers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['removeFollowers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['removeFollowers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['removeFollowers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectGidRemoveFollowersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).removeFollowers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectGidRemoveFollowers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['removeFollowers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['removeFollowers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['removeFollowers']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['removeFollowers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsProjectGidRemoveFollowersMutationOptions<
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

export function getPostProjectsProjectGidRemoveMembersMutationKey() {
  return ['projects', '/projects/{project_gid}/removeMembers', 'POST'] as const
}

export function getPostProjectsProjectGidRemoveMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['removeMembers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['removeMembers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['removeMembers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['removeMembers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectGidRemoveMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).removeMembers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectGidRemoveMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['removeMembers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['removeMembers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['removeMembers']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['removeMembers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsProjectGidRemoveMembersMutationOptions<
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

export function getPostProjectsProjectGidSaveAsTemplateMutationKey() {
  return ['projects', '/projects/{project_gid}/saveAsTemplate', 'POST'] as const
}

export function getPostProjectsProjectGidSaveAsTemplateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['saveAsTemplate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['saveAsTemplate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['saveAsTemplate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['saveAsTemplate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectGidSaveAsTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).saveAsTemplate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectGidSaveAsTemplate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['saveAsTemplate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['saveAsTemplate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['saveAsTemplate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['saveAsTemplate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsProjectGidSaveAsTemplateMutationOptions<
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

export function getProjectsProjectGidSectionsQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['sections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{project_gid}/sections', params, keyArgs] as const
}

export function getProjectsProjectGidSectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['sections']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectGidSectionsQueryKey>
  >({
    queryKey: getProjectsProjectGidSectionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .sections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectGidSections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectGidSectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['sections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectGidSectionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectGidSections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectGidSectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['sections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectGidSectionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostProjectsProjectGidSectionsMutationKey() {
  return ['projects', '/projects/{project_gid}/sections', 'POST'] as const
}

export function getPostProjectsProjectGidSectionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['sections']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['sections']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectGidSectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).sections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectGidSections<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['sections']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['sections']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsProjectGidSectionsMutationOptions<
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

export function getPostProjectsProjectGidSectionsInsertMutationKey() {
  return ['projects', '/projects/{project_gid}/sections/insert', 'POST'] as const
}

export function getPostProjectsProjectGidSectionsInsertMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['insert']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['insert']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['sections']['insert']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['sections']['insert']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectGidSectionsInsertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).sections.insert.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectGidSectionsInsert<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['insert']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['insert']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['sections']['insert']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['sections']['insert']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsProjectGidSectionsInsertMutationOptions<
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

export function getProjectsProjectGidTaskCountsQueryKey(
  params: Parameters<typeof client.projects>[0],
) {
  return ['projects', '/projects/{project_gid}/task_counts', params] as const
}

export function getProjectsProjectGidTaskCountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['task_counts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['task_counts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['task_counts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['task_counts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectGidTaskCountsQueryKey>
  >({
    queryKey: getProjectsProjectGidTaskCountsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .task_counts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectGidTaskCounts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['task_counts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['task_counts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['task_counts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectGidTaskCountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['task_counts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectGidTaskCountsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectGidTaskCounts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['task_counts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['task_counts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['task_counts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectGidTaskCountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['task_counts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectGidTaskCountsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProjectsProjectGidTasksQueryKey(params: Parameters<typeof client.projects>[0]) {
  return ['projects', '/projects/{project_gid}/tasks', params] as const
}

export function getProjectsProjectGidTasksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['tasks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['tasks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectGidTasksQueryKey>
  >({
    queryKey: getProjectsProjectGidTasksQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .tasks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectGidTasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['tasks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectGidTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectGidTasksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectGidTasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['tasks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectGidTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectGidTasksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSectionsSectionGidQueryKey(params: Parameters<typeof client.sections>[0]) {
  return ['sections', '/sections/{section_gid}', params] as const
}

export function getSectionsSectionGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sections>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sections>[0],
  options?: Parameters<ReturnType<typeof client.sections>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sections>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSectionsSectionGidQueryKey>
  >({
    queryKey: getSectionsSectionGidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sections(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSectionsSectionGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sections>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSectionsSectionGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSectionsSectionGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSectionsSectionGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sections>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSectionsSectionGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSectionsSectionGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutSectionsSectionGidMutationKey() {
  return ['sections', '/sections/{section_gid}', 'PUT'] as const
}

export function getPutSectionsSectionGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sections>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sections>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sections>['put']>[0]
      options?: Parameters<ReturnType<typeof client.sections>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSectionsSectionGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sections(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSectionsSectionGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sections>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sections>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sections>['put']>[0]
          options?: Parameters<ReturnType<typeof client.sections>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSectionsSectionGidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSectionsSectionGidMutationKey() {
  return ['sections', '/sections/{section_gid}', 'DELETE'] as const
}

export function getDeleteSectionsSectionGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sections>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sections>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.sections>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSectionsSectionGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sections(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSectionsSectionGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sections>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.sections>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.sections>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSectionsSectionGidMutationOptions<TError, TOnMutateResult>(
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

export function getPostSectionsSectionGidAddTaskMutationKey() {
  return ['sections', '/sections/{section_gid}/addTask', 'POST'] as const
}

export function getPostSectionsSectionGidAddTaskMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sections>['addTask']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sections>['addTask']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sections>['addTask']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sections>['addTask']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSectionsSectionGidAddTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sections(params).addTask.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSectionsSectionGidAddTask<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sections>['addTask']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sections>['addTask']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sections>['addTask']['post']>[0]
          options?: Parameters<ReturnType<typeof client.sections>['addTask']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSectionsSectionGidAddTaskMutationOptions<TError, TOnMutateResult>(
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

export function getSectionsSectionGidTasksQueryKey(params: Parameters<typeof client.sections>[0]) {
  return ['sections', '/sections/{section_gid}/tasks', params] as const
}

export function getSectionsSectionGidTasksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sections>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sections>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sections>[0],
  options?: Parameters<ReturnType<typeof client.sections>['tasks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sections>['tasks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSectionsSectionGidTasksQueryKey>
  >({
    queryKey: getSectionsSectionGidTasksQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sections(params)
        .tasks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSectionsSectionGidTasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sections>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sections>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sections>['tasks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSectionsSectionGidTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sections>['tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSectionsSectionGidTasksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSectionsSectionGidTasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sections>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sections>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sections>['tasks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSectionsSectionGidTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sections>['tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSectionsSectionGidTasksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStatusUpdatesQueryKey(options: Parameters<typeof client.status_updates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['status_updates', '/status_updates', keyArgs] as const
}

export function getStatusUpdatesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.status_updates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status_updates.get>>['error'], null>,
>(options: Parameters<typeof client.status_updates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.status_updates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatusUpdatesQueryKey>
  >({
    queryKey: getStatusUpdatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status_updates.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatusUpdates<
  TData = Extract<Awaited<ReturnType<typeof client.status_updates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status_updates.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.status_updates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatusUpdatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.status_updates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getStatusUpdatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatusUpdates<
  TData = Extract<Awaited<ReturnType<typeof client.status_updates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status_updates.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.status_updates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatusUpdatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.status_updates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getStatusUpdatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostStatusUpdatesMutationKey() {
  return ['status_updates', '/status_updates', 'POST'] as const
}

export function getPostStatusUpdatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.status_updates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.status_updates.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.status_updates.post>[0]
      options?: Parameters<typeof client.status_updates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStatusUpdatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.status_updates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStatusUpdates<
  TError = Exclude<Awaited<ReturnType<typeof client.status_updates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.status_updates.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.status_updates.post>[0]
          options?: Parameters<typeof client.status_updates.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStatusUpdatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStatusUpdatesStatusGidQueryKey(
  params: Parameters<typeof client.status_updates>[0],
) {
  return ['status_updates', '/status_updates/{status_gid}', params] as const
}

export function getStatusUpdatesStatusGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.status_updates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.status_updates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.status_updates>[0],
  options?: Parameters<ReturnType<typeof client.status_updates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.status_updates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatusUpdatesStatusGidQueryKey>
  >({
    queryKey: getStatusUpdatesStatusGidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .status_updates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStatusUpdatesStatusGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.status_updates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.status_updates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.status_updates>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.status_updates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatusUpdatesStatusGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.status_updates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStatusUpdatesStatusGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStatusUpdatesStatusGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.status_updates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.status_updates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.status_updates>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.status_updates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatusUpdatesStatusGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.status_updates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStatusUpdatesStatusGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteStatusUpdatesStatusGidMutationKey() {
  return ['status_updates', '/status_updates/{status_gid}', 'DELETE'] as const
}

export function getDeleteStatusUpdatesStatusGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.status_updates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.status_updates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.status_updates>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.status_updates>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.status_updates>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteStatusUpdatesStatusGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.status_updates(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteStatusUpdatesStatusGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.status_updates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.status_updates>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.status_updates>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.status_updates>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.status_updates>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteStatusUpdatesStatusGidMutationOptions<TError, TOnMutateResult>(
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

export function getStoriesStoryGidQueryKey(
  params: Parameters<typeof client.stories>[0],
  options?: Parameters<ReturnType<typeof client.stories>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stories', '/stories/{story_gid}', params, keyArgs] as const
}

export function getStoriesStoryGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stories>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.stories>[0],
  options?: Parameters<ReturnType<typeof client.stories>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.stories>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStoriesStoryGidQueryKey>
  >({
    queryKey: getStoriesStoryGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .stories(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStoriesStoryGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stories>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.stories>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stories>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoriesStoryGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStoriesStoryGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStoriesStoryGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stories>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.stories>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stories>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoriesStoryGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStoriesStoryGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutStoriesStoryGidMutationKey() {
  return ['stories', '/stories/{story_gid}', 'PUT'] as const
}

export function getPutStoriesStoryGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stories>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.stories>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.stories>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.stories>['put']>[0]
      options?: Parameters<ReturnType<typeof client.stories>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutStoriesStoryGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stories(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutStoriesStoryGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stories>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.stories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stories>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.stories>['put']>[0]
          options?: Parameters<ReturnType<typeof client.stories>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutStoriesStoryGidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteStoriesStoryGidMutationKey() {
  return ['stories', '/stories/{story_gid}', 'DELETE'] as const
}

export function getDeleteStoriesStoryGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stories>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.stories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.stories>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.stories>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.stories>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteStoriesStoryGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stories(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteStoriesStoryGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stories>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.stories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stories>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.stories>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.stories>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteStoriesStoryGidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTagsQueryKey(options?: Parameters<typeof client.tags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags', keyArgs] as const
}

export function getTagsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(options?: Parameters<typeof client.tags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsQueryKey>
  >({
    queryKey: getTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTags<
  TData = Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTags<
  TData = Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTagsMutationKey() {
  return ['tags', '/tags', 'POST'] as const
}

export function getPostTagsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tags.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tags.post>[0]
      options?: Parameters<typeof client.tags.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTags<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.tags.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.tags.post>[0]
          options?: Parameters<typeof client.tags.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTagsTagGidQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{tag_gid}', params] as const
}

export function getTagsTagGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsTagGidQueryKey>
  >({
    queryKey: getTagsTagGidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagsTagGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsTagGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTagsTagGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsTagGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsTagGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTagsTagGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutTagsTagGidMutationKey() {
  return ['tags', '/tags/{tag_gid}', 'PUT'] as const
}

export function getPutTagsTagGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['put']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tags>['put']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTagsTagGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTagsTagGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.tags>['put']>[0]
          options?: Parameters<ReturnType<typeof client.tags>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTagsTagGidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteTagsTagGidMutationKey() {
  return ['tags', '/tags/{tag_gid}', 'DELETE'] as const
}

export function getDeleteTagsTagGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tags>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTagsTagGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTagsTagGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.tags>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.tags>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTagsTagGidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTagsTagGidTasksQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{tag_gid}/tasks', params] as const
}

export function getTagsTagGidTasksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['tasks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tags>['tasks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagsTagGidTasksQueryKey>
  >({
    queryKey: getTagsTagGidTasksQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .tasks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagsTagGidTasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['tasks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsTagGidTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTagsTagGidTasksQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsTagGidTasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['tasks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsTagGidTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTagsTagGidTasksQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTasksQueryKey(options?: Parameters<typeof client.tasks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks', keyArgs] as const
}

export function getTasksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.get>>['error'], null>,
>(options?: Parameters<typeof client.tasks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTasksQueryKey>
  >({
    queryKey: getTasksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tasks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTasks<
  TData = Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tasks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTasksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTasks<
  TData = Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tasks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTasksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getTasksTaskGidQueryKey(params: Parameters<typeof client.tasks>[0]) {
  return ['tasks', '/tasks/{task_gid}', params] as const
}

export function getTasksTaskGidQueryOptions<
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
    ReturnType<typeof getTasksTaskGidQueryKey>
  >({
    queryKey: getTasksTaskGidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tasks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTasksTaskGid<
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
        ReturnType<typeof getTasksTaskGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTasksTaskGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTasksTaskGid<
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
        ReturnType<typeof getTasksTaskGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTasksTaskGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutTasksTaskGidMutationKey() {
  return ['tasks', '/tasks/{task_gid}', 'PUT'] as const
}

export function getPutTasksTaskGidMutationOptions<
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
    mutationKey: getPutTasksTaskGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTasksTaskGid<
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
  const mutationDefaults = getPutTasksTaskGidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteTasksTaskGidMutationKey() {
  return ['tasks', '/tasks/{task_gid}', 'DELETE'] as const
}

export function getDeleteTasksTaskGidMutationOptions<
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
    mutationKey: getDeleteTasksTaskGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTasksTaskGid<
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
  const mutationDefaults = getDeleteTasksTaskGidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTasksTaskGidAddDependenciesMutationKey() {
  return ['tasks', '/tasks/{task_gid}/addDependencies', 'POST'] as const
}

export function getPostTasksTaskGidAddDependenciesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['addDependencies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['addDependencies']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['addDependencies']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['addDependencies']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksTaskGidAddDependenciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).addDependencies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksTaskGidAddDependencies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['addDependencies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['addDependencies']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tasks>['addDependencies']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tasks>['addDependencies']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksTaskGidAddDependenciesMutationOptions<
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

export function getPostTasksTaskGidAddDependentsMutationKey() {
  return ['tasks', '/tasks/{task_gid}/addDependents', 'POST'] as const
}

export function getPostTasksTaskGidAddDependentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['addDependents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['addDependents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['addDependents']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['addDependents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksTaskGidAddDependentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).addDependents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksTaskGidAddDependents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['addDependents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['addDependents']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tasks>['addDependents']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tasks>['addDependents']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksTaskGidAddDependentsMutationOptions<TError, TOnMutateResult>(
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

export function getPostTasksTaskGidAddFollowersMutationKey() {
  return ['tasks', '/tasks/{task_gid}/addFollowers', 'POST'] as const
}

export function getPostTasksTaskGidAddFollowersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['addFollowers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['addFollowers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['addFollowers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['addFollowers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksTaskGidAddFollowersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).addFollowers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksTaskGidAddFollowers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['addFollowers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['addFollowers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tasks>['addFollowers']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tasks>['addFollowers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksTaskGidAddFollowersMutationOptions<TError, TOnMutateResult>(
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

export function getPostTasksTaskGidAddProjectMutationKey() {
  return ['tasks', '/tasks/{task_gid}/addProject', 'POST'] as const
}

export function getPostTasksTaskGidAddProjectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['addProject']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['addProject']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['addProject']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['addProject']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksTaskGidAddProjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).addProject.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksTaskGidAddProject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['addProject']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['addProject']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tasks>['addProject']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tasks>['addProject']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksTaskGidAddProjectMutationOptions<TError, TOnMutateResult>(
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

export function getPostTasksTaskGidAddTagMutationKey() {
  return ['tasks', '/tasks/{task_gid}/addTag', 'POST'] as const
}

export function getPostTasksTaskGidAddTagMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['addTag']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['addTag']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['addTag']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['addTag']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksTaskGidAddTagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).addTag.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksTaskGidAddTag<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['addTag']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['addTag']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tasks>['addTag']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tasks>['addTag']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksTaskGidAddTagMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTasksTaskGidDependenciesQueryKey(params: Parameters<typeof client.tasks>[0]) {
  return ['tasks', '/tasks/{task_gid}/dependencies', params] as const
}

export function getTasksTaskGidDependenciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['dependencies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['dependencies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['dependencies']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['dependencies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTasksTaskGidDependenciesQueryKey>
  >({
    queryKey: getTasksTaskGidDependenciesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tasks(params)
        .dependencies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTasksTaskGidDependencies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['dependencies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['dependencies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['dependencies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskGidDependenciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['dependencies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTasksTaskGidDependenciesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTasksTaskGidDependencies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['dependencies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['dependencies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['dependencies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskGidDependenciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['dependencies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTasksTaskGidDependenciesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTasksTaskGidDependentsQueryKey(params: Parameters<typeof client.tasks>[0]) {
  return ['tasks', '/tasks/{task_gid}/dependents', params] as const
}

export function getTasksTaskGidDependentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['dependents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['dependents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['dependents']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['dependents']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTasksTaskGidDependentsQueryKey>
  >({
    queryKey: getTasksTaskGidDependentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tasks(params)
        .dependents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTasksTaskGidDependents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['dependents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['dependents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['dependents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskGidDependentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['dependents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTasksTaskGidDependentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTasksTaskGidDependents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['dependents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['dependents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['dependents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskGidDependentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['dependents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTasksTaskGidDependentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTasksTaskGidDuplicateMutationKey() {
  return ['tasks', '/tasks/{task_gid}/duplicate', 'POST'] as const
}

export function getPostTasksTaskGidDuplicateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['duplicate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['duplicate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['duplicate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['duplicate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksTaskGidDuplicateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).duplicate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksTaskGidDuplicate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['duplicate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['duplicate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tasks>['duplicate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tasks>['duplicate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksTaskGidDuplicateMutationOptions<TError, TOnMutateResult>(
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

export function getTasksTaskGidProjectsQueryKey(params: Parameters<typeof client.tasks>[0]) {
  return ['tasks', '/tasks/{task_gid}/projects', params] as const
}

export function getTasksTaskGidProjectsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['projects']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['projects']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTasksTaskGidProjectsQueryKey>
  >({
    queryKey: getTasksTaskGidProjectsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tasks(params)
        .projects.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTasksTaskGidProjects<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['projects']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskGidProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['projects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTasksTaskGidProjectsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTasksTaskGidProjects<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['projects']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskGidProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['projects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTasksTaskGidProjectsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTasksTaskGidRemoveDependenciesMutationKey() {
  return ['tasks', '/tasks/{task_gid}/removeDependencies', 'POST'] as const
}

export function getPostTasksTaskGidRemoveDependenciesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['removeDependencies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['removeDependencies']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['removeDependencies']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['removeDependencies']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksTaskGidRemoveDependenciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).removeDependencies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksTaskGidRemoveDependencies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['removeDependencies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['removeDependencies']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tasks>['removeDependencies']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tasks>['removeDependencies']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksTaskGidRemoveDependenciesMutationOptions<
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

export function getPostTasksTaskGidRemoveDependentsMutationKey() {
  return ['tasks', '/tasks/{task_gid}/removeDependents', 'POST'] as const
}

export function getPostTasksTaskGidRemoveDependentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['removeDependents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['removeDependents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['removeDependents']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['removeDependents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksTaskGidRemoveDependentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).removeDependents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksTaskGidRemoveDependents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['removeDependents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['removeDependents']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tasks>['removeDependents']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tasks>['removeDependents']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksTaskGidRemoveDependentsMutationOptions<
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

export function getPostTasksTaskGidRemoveFollowersMutationKey() {
  return ['tasks', '/tasks/{task_gid}/removeFollowers', 'POST'] as const
}

export function getPostTasksTaskGidRemoveFollowersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['removeFollowers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['removeFollowers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['removeFollowers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['removeFollowers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksTaskGidRemoveFollowersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).removeFollowers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksTaskGidRemoveFollowers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['removeFollowers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['removeFollowers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tasks>['removeFollowers']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tasks>['removeFollowers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksTaskGidRemoveFollowersMutationOptions<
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

export function getPostTasksTaskGidRemoveProjectMutationKey() {
  return ['tasks', '/tasks/{task_gid}/removeProject', 'POST'] as const
}

export function getPostTasksTaskGidRemoveProjectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['removeProject']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['removeProject']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['removeProject']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['removeProject']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksTaskGidRemoveProjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).removeProject.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksTaskGidRemoveProject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['removeProject']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['removeProject']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tasks>['removeProject']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tasks>['removeProject']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksTaskGidRemoveProjectMutationOptions<TError, TOnMutateResult>(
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

export function getPostTasksTaskGidRemoveTagMutationKey() {
  return ['tasks', '/tasks/{task_gid}/removeTag', 'POST'] as const
}

export function getPostTasksTaskGidRemoveTagMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['removeTag']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['removeTag']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['removeTag']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['removeTag']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksTaskGidRemoveTagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).removeTag.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksTaskGidRemoveTag<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['removeTag']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['removeTag']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tasks>['removeTag']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tasks>['removeTag']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksTaskGidRemoveTagMutationOptions<TError, TOnMutateResult>(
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

export function getPostTasksTaskGidSetParentMutationKey() {
  return ['tasks', '/tasks/{task_gid}/setParent', 'POST'] as const
}

export function getPostTasksTaskGidSetParentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['setParent']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['setParent']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['setParent']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['setParent']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksTaskGidSetParentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).setParent.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksTaskGidSetParent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['setParent']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['setParent']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tasks>['setParent']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tasks>['setParent']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksTaskGidSetParentMutationOptions<TError, TOnMutateResult>(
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

export function getTasksTaskGidStoriesQueryKey(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['stories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks/{task_gid}/stories', params, keyArgs] as const
}

export function getTasksTaskGidStoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['stories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['stories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['stories']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['stories']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTasksTaskGidStoriesQueryKey>
  >({
    queryKey: getTasksTaskGidStoriesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tasks(params)
        .stories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTasksTaskGidStories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['stories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['stories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['stories']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskGidStoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['stories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTasksTaskGidStoriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTasksTaskGidStories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['stories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['stories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['stories']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskGidStoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['stories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTasksTaskGidStoriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTasksTaskGidStoriesMutationKey() {
  return ['tasks', '/tasks/{task_gid}/stories', 'POST'] as const
}

export function getPostTasksTaskGidStoriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['stories']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['stories']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['stories']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['stories']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksTaskGidStoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).stories.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksTaskGidStories<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['stories']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['stories']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tasks>['stories']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tasks>['stories']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksTaskGidStoriesMutationOptions<TError, TOnMutateResult>(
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

export function getTasksTaskGidSubtasksQueryKey(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['subtasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks/{task_gid}/subtasks', params, keyArgs] as const
}

export function getTasksTaskGidSubtasksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['subtasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['subtasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['subtasks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['subtasks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTasksTaskGidSubtasksQueryKey>
  >({
    queryKey: getTasksTaskGidSubtasksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tasks(params)
        .subtasks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTasksTaskGidSubtasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['subtasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['subtasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['subtasks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskGidSubtasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['subtasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTasksTaskGidSubtasksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTasksTaskGidSubtasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['subtasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['subtasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['subtasks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskGidSubtasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['subtasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTasksTaskGidSubtasksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTasksTaskGidSubtasksMutationKey() {
  return ['tasks', '/tasks/{task_gid}/subtasks', 'POST'] as const
}

export function getPostTasksTaskGidSubtasksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['subtasks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['subtasks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['subtasks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['subtasks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksTaskGidSubtasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).subtasks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksTaskGidSubtasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['subtasks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['subtasks']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tasks>['subtasks']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tasks>['subtasks']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksTaskGidSubtasksMutationOptions<TError, TOnMutateResult>(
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

export function getTasksTaskGidTagsQueryKey(params: Parameters<typeof client.tasks>[0]) {
  return ['tasks', '/tasks/{task_gid}/tags', params] as const
}

export function getTasksTaskGidTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['tags']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTasksTaskGidTagsQueryKey>
  >({
    queryKey: getTasksTaskGidTagsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tasks(params)
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTasksTaskGidTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskGidTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTasksTaskGidTagsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTasksTaskGidTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskGidTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTasksTaskGidTagsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTeamMembershipsQueryKey(
  options?: Parameters<typeof client.team_memberships.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['team_memberships', '/team_memberships', keyArgs] as const
}

export function getTeamMembershipsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.team_memberships.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.team_memberships.get>>['error'], null>,
>(options?: Parameters<typeof client.team_memberships.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.team_memberships.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTeamMembershipsQueryKey>
  >({
    queryKey: getTeamMembershipsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.team_memberships.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTeamMemberships<
  TData = Extract<Awaited<ReturnType<typeof client.team_memberships.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.team_memberships.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.team_memberships.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTeamMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.team_memberships.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeamMembershipsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeamMemberships<
  TData = Extract<Awaited<ReturnType<typeof client.team_memberships.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.team_memberships.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.team_memberships.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTeamMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.team_memberships.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeamMembershipsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTeamMembershipsTeamMembershipGidQueryKey(
  params: Parameters<typeof client.team_memberships>[0],
) {
  return ['team_memberships', '/team_memberships/{team_membership_gid}', params] as const
}

export function getTeamMembershipsTeamMembershipGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team_memberships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team_memberships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team_memberships>[0],
  options?: Parameters<ReturnType<typeof client.team_memberships>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.team_memberships>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamMembershipsTeamMembershipGidQueryKey>
  >({
    queryKey: getTeamMembershipsTeamMembershipGidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .team_memberships(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTeamMembershipsTeamMembershipGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team_memberships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team_memberships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team_memberships>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.team_memberships>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamMembershipsTeamMembershipGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.team_memberships>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTeamMembershipsTeamMembershipGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamMembershipsTeamMembershipGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team_memberships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team_memberships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team_memberships>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.team_memberships>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamMembershipsTeamMembershipGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.team_memberships>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamMembershipsTeamMembershipGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutTeamsMutationKey() {
  return ['teams', '/teams', 'PUT'] as const
}

export function getPutTeamsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.teams.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.teams.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.teams.put>[0]
      options?: Parameters<typeof client.teams.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTeamsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teams.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTeams<
  TError = Exclude<Awaited<ReturnType<typeof client.teams.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.teams.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.teams.put>[0]
          options?: Parameters<typeof client.teams.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTeamsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTeamsMutationKey() {
  return ['teams', '/teams', 'POST'] as const
}

export function getPostTeamsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.teams.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.teams.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.teams.post>[0]
      options?: Parameters<typeof client.teams.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTeamsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teams.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTeams<
  TError = Exclude<Awaited<ReturnType<typeof client.teams.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.teams.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.teams.post>[0]
          options?: Parameters<typeof client.teams.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTeamsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTeamsTeamGidQueryKey(params: Parameters<typeof client.teams>[0]) {
  return ['teams', '/teams/{team_gid}', params] as const
}

export function getTeamsTeamGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsTeamGidQueryKey>
  >({
    queryKey: getTeamsTeamGidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTeamsTeamGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeamsTeamGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeamsTeamGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeamsTeamGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTeamsTeamGidAddUserMutationKey() {
  return ['teams', '/teams/{team_gid}/addUser', 'POST'] as const
}

export function getPostTeamsTeamGidAddUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['addUser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.teams>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['addUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.teams>['addUser']['post']>[0]
      options?: Parameters<ReturnType<typeof client.teams>['addUser']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTeamsTeamGidAddUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teams(params).addUser.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTeamsTeamGidAddUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['addUser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['addUser']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.teams>['addUser']['post']>[0]
          options?: Parameters<ReturnType<typeof client.teams>['addUser']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTeamsTeamGidAddUserMutationOptions<TError, TOnMutateResult>(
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

export function getTeamsTeamGidProjectTemplatesQueryKey(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['project_templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams/{team_gid}/project_templates', params, keyArgs] as const
}

export function getTeamsTeamGidProjectTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['project_templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['project_templates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['project_templates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['project_templates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsTeamGidProjectTemplatesQueryKey>
  >({
    queryKey: getTeamsTeamGidProjectTemplatesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .project_templates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTeamsTeamGidProjectTemplates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['project_templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['project_templates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['project_templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamGidProjectTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['project_templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTeamsTeamGidProjectTemplatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamsTeamGidProjectTemplates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['project_templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['project_templates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['project_templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamGidProjectTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['project_templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamsTeamGidProjectTemplatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTeamsTeamGidProjectsQueryKey(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['projects']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams/{team_gid}/projects', params, keyArgs] as const
}

export function getTeamsTeamGidProjectsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['projects']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['projects']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsTeamGidProjectsQueryKey>
  >({
    queryKey: getTeamsTeamGidProjectsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .projects.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTeamsTeamGidProjects<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['projects']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamGidProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['projects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTeamsTeamGidProjectsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamsTeamGidProjects<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['projects']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamGidProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['projects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamsTeamGidProjectsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTeamsTeamGidProjectsMutationKey() {
  return ['teams', '/teams/{team_gid}/projects', 'POST'] as const
}

export function getPostTeamsTeamGidProjectsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['projects']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.teams>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['projects']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.teams>['projects']['post']>[0]
      options?: Parameters<ReturnType<typeof client.teams>['projects']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTeamsTeamGidProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teams(params).projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTeamsTeamGidProjects<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['projects']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['projects']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.teams>['projects']['post']>[0]
          options?: Parameters<ReturnType<typeof client.teams>['projects']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTeamsTeamGidProjectsMutationOptions<TError, TOnMutateResult>(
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

export function getPostTeamsTeamGidRemoveUserMutationKey() {
  return ['teams', '/teams/{team_gid}/removeUser', 'POST'] as const
}

export function getPostTeamsTeamGidRemoveUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['removeUser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.teams>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['removeUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.teams>['removeUser']['post']>[0]
      options?: Parameters<ReturnType<typeof client.teams>['removeUser']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTeamsTeamGidRemoveUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teams(params).removeUser.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTeamsTeamGidRemoveUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['removeUser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['removeUser']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.teams>['removeUser']['post']>[0]
          options?: Parameters<ReturnType<typeof client.teams>['removeUser']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTeamsTeamGidRemoveUserMutationOptions<TError, TOnMutateResult>(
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

export function getTeamsTeamGidTeamMembershipsQueryKey(params: Parameters<typeof client.teams>[0]) {
  return ['teams', '/teams/{team_gid}/team_memberships', params] as const
}

export function getTeamsTeamGidTeamMembershipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['team_memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['team_memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['team_memberships']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['team_memberships']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsTeamGidTeamMembershipsQueryKey>
  >({
    queryKey: getTeamsTeamGidTeamMembershipsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .team_memberships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTeamsTeamGidTeamMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['team_memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['team_memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['team_memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamGidTeamMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['team_memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTeamsTeamGidTeamMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamsTeamGidTeamMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['team_memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['team_memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['team_memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamGidTeamMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['team_memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamsTeamGidTeamMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTeamsTeamGidUsersQueryKey(params: Parameters<typeof client.teams>[0]) {
  return ['teams', '/teams/{team_gid}/users', params] as const
}

export function getTeamsTeamGidUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsTeamGidUsersQueryKey>
  >({
    queryKey: getTeamsTeamGidUsersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTeamsTeamGidUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamGidUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeamsTeamGidUsersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeamsTeamGidUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamGidUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeamsTeamGidUsersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTimePeriodsQueryKey(options: Parameters<typeof client.time_periods.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['time_periods', '/time_periods', keyArgs] as const
}

export function getTimePeriodsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.time_periods.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.time_periods.get>>['error'], null>,
>(options: Parameters<typeof client.time_periods.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.time_periods.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTimePeriodsQueryKey>
  >({
    queryKey: getTimePeriodsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.time_periods.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTimePeriods<
  TData = Extract<Awaited<ReturnType<typeof client.time_periods.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.time_periods.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.time_periods.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTimePeriodsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.time_periods.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTimePeriodsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTimePeriods<
  TData = Extract<Awaited<ReturnType<typeof client.time_periods.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.time_periods.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.time_periods.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTimePeriodsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.time_periods.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTimePeriodsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTimePeriodsTimePeriodGidQueryKey(
  params: Parameters<typeof client.time_periods>[0],
) {
  return ['time_periods', '/time_periods/{time_period_gid}', params] as const
}

export function getTimePeriodsTimePeriodGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.time_periods>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.time_periods>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.time_periods>[0],
  options?: Parameters<ReturnType<typeof client.time_periods>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.time_periods>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTimePeriodsTimePeriodGidQueryKey>
  >({
    queryKey: getTimePeriodsTimePeriodGidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .time_periods(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTimePeriodsTimePeriodGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.time_periods>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.time_periods>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.time_periods>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.time_periods>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTimePeriodsTimePeriodGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.time_periods>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTimePeriodsTimePeriodGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTimePeriodsTimePeriodGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.time_periods>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.time_periods>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.time_periods>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.time_periods>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTimePeriodsTimePeriodGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.time_periods>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTimePeriodsTimePeriodGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserTaskListsUserTaskListGidQueryKey(
  params: Parameters<typeof client.user_task_lists>[0],
) {
  return ['user_task_lists', '/user_task_lists/{user_task_list_gid}', params] as const
}

export function getUserTaskListsUserTaskListGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_task_lists>[0],
  options?: Parameters<ReturnType<typeof client.user_task_lists>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserTaskListsUserTaskListGidQueryKey>
  >({
    queryKey: getUserTaskListsUserTaskListGidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .user_task_lists(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserTaskListsUserTaskListGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_task_lists>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserTaskListsUserTaskListGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user_task_lists>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserTaskListsUserTaskListGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserTaskListsUserTaskListGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_task_lists>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserTaskListsUserTaskListGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user_task_lists>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserTaskListsUserTaskListGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserTaskListsUserTaskListGidTasksQueryKey(
  params: Parameters<typeof client.user_task_lists>[0],
) {
  return ['user_task_lists', '/user_task_lists/{user_task_list_gid}/tasks', params] as const
}

export function getUserTaskListsUserTaskListGidTasksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_task_lists>[0],
  options?: Parameters<ReturnType<typeof client.user_task_lists>['tasks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['tasks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserTaskListsUserTaskListGidTasksQueryKey>
  >({
    queryKey: getUserTaskListsUserTaskListGidTasksQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .user_task_lists(params)
        .tasks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserTaskListsUserTaskListGidTasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_task_lists>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['tasks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserTaskListsUserTaskListGidTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user_task_lists>['tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserTaskListsUserTaskListGidTasksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserTaskListsUserTaskListGidTasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_task_lists>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['tasks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserTaskListsUserTaskListGidTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user_task_lists>['tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserTaskListsUserTaskListGidTasksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersQueryKey() {
  return ['users', '/users'] as const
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
    queryKey: getUsersQueryKey(),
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

export function getUsersUserGidQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{user_gid}', params] as const
}

export function getUsersUserGidQueryOptions<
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
    ReturnType<typeof getUsersUserGidQueryKey>
  >({
    queryKey: getUsersUserGidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserGid<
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
        ReturnType<typeof getUsersUserGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersUserGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersUserGid<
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
        ReturnType<typeof getUsersUserGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersUserGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersUserGidFavoritesQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{user_gid}/favorites', params] as const
}

export function getUsersUserGidFavoritesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['favorites']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserGidFavoritesQueryKey>
  >({
    queryKey: getUsersUserGidFavoritesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .favorites.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserGidFavorites<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserGidFavoritesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['favorites']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersUserGidFavoritesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersUserGidFavorites<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserGidFavoritesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['favorites']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersUserGidFavoritesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersUserGidTeamMembershipsQueryKey(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['team_memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_gid}/team_memberships', params, keyArgs] as const
}

export function getUsersUserGidTeamMembershipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['team_memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['team_memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['team_memberships']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['team_memberships']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserGidTeamMembershipsQueryKey>
  >({
    queryKey: getUsersUserGidTeamMembershipsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .team_memberships.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserGidTeamMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['team_memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['team_memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['team_memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserGidTeamMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['team_memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getUsersUserGidTeamMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersUserGidTeamMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['team_memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['team_memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['team_memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserGidTeamMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['team_memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getUsersUserGidTeamMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersUserGidTeamsQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{user_gid}/teams', params] as const
}

export function getUsersUserGidTeamsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['teams']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['teams']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['teams']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserGidTeamsQueryKey>
  >({
    queryKey: getUsersUserGidTeamsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .teams.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserGidTeams<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['teams']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['teams']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserGidTeamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['teams']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersUserGidTeamsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersUserGidTeams<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['teams']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['teams']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserGidTeamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['teams']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersUserGidTeamsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersUserGidUserTaskListQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{user_gid}/user_task_list', params] as const
}

export function getUsersUserGidUserTaskListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['user_task_list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['user_task_list']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['user_task_list']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['user_task_list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserGidUserTaskListQueryKey>
  >({
    queryKey: getUsersUserGidUserTaskListQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .user_task_list.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserGidUserTaskList<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['user_task_list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['user_task_list']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['user_task_list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserGidUserTaskListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['user_task_list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersUserGidUserTaskListQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersUserGidUserTaskList<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['user_task_list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['user_task_list']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['user_task_list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserGidUserTaskListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['user_task_list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersUserGidUserTaskListQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersUserGidWorkspaceMembershipsQueryKey(
  params: Parameters<typeof client.users>[0],
) {
  return ['users', '/users/{user_gid}/workspace_memberships', params] as const
}

export function getUsersUserGidWorkspaceMembershipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['workspace_memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['workspace_memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['workspace_memberships']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['workspace_memberships']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserGidWorkspaceMembershipsQueryKey>
  >({
    queryKey: getUsersUserGidWorkspaceMembershipsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .workspace_memberships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserGidWorkspaceMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['workspace_memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['workspace_memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['workspace_memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserGidWorkspaceMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['workspace_memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersUserGidWorkspaceMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersUserGidWorkspaceMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['workspace_memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['workspace_memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['workspace_memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserGidWorkspaceMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['workspace_memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersUserGidWorkspaceMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWebhooksQueryKey(options: Parameters<typeof client.webhooks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks', '/webhooks', keyArgs] as const
}

export function getWebhooksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(options: Parameters<typeof client.webhooks.get>[0]) {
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
        fetch: { ...options.fetch, signal },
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getWebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWebhooks<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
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

export function getWebhooksWebhookGidQueryKey(params: Parameters<typeof client.webhooks>[0]) {
  return ['webhooks', '/webhooks/{webhook_gid}', params] as const
}

export function getWebhooksWebhookGidQueryOptions<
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
    ReturnType<typeof getWebhooksWebhookGidQueryKey>
  >({
    queryKey: getWebhooksWebhookGidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .webhooks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWebhooksWebhookGid<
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
        ReturnType<typeof getWebhooksWebhookGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWebhooksWebhookGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWebhooksWebhookGid<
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
        ReturnType<typeof getWebhooksWebhookGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWebhooksWebhookGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutWebhooksWebhookGidMutationKey() {
  return ['webhooks', '/webhooks/{webhook_gid}', 'PUT'] as const
}

export function getPutWebhooksWebhookGidMutationOptions<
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
    mutationKey: getPutWebhooksWebhookGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWebhooksWebhookGid<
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
  const mutationDefaults = getPutWebhooksWebhookGidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteWebhooksWebhookGidMutationKey() {
  return ['webhooks', '/webhooks/{webhook_gid}', 'DELETE'] as const
}

export function getDeleteWebhooksWebhookGidMutationOptions<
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
    mutationKey: getDeleteWebhooksWebhookGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebhooksWebhookGid<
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
  const mutationDefaults = getDeleteWebhooksWebhookGidMutationOptions<TError, TOnMutateResult>(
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

export function getWorkspaceMembershipsWorkspaceMembershipGidQueryKey(
  params: Parameters<typeof client.workspace_memberships>[0],
) {
  return [
    'workspace_memberships',
    '/workspace_memberships/{workspace_membership_gid}',
    params,
  ] as const
}

export function getWorkspaceMembershipsWorkspaceMembershipGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspace_memberships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspace_memberships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspace_memberships>[0],
  options?: Parameters<ReturnType<typeof client.workspace_memberships>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspace_memberships>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspaceMembershipsWorkspaceMembershipGidQueryKey>
  >({
    queryKey: getWorkspaceMembershipsWorkspaceMembershipGidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspace_memberships(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWorkspaceMembershipsWorkspaceMembershipGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspace_memberships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspace_memberships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspace_memberships>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspace_memberships>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspaceMembershipsWorkspaceMembershipGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspace_memberships>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWorkspaceMembershipsWorkspaceMembershipGidQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkspaceMembershipsWorkspaceMembershipGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspace_memberships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspace_memberships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspace_memberships>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspace_memberships>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspaceMembershipsWorkspaceMembershipGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspace_memberships>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkspaceMembershipsWorkspaceMembershipGidQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWorkspacesQueryKey() {
  return ['workspaces', '/workspaces'] as const
}

export function getWorkspacesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.workspaces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.workspaces.get>>['error'], null>,
>(options?: Parameters<typeof client.workspaces.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.workspaces.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesQueryKey>
  >({
    queryKey: getWorkspacesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.workspaces.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWorkspaces<
  TData = Extract<Awaited<ReturnType<typeof client.workspaces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.workspaces.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.workspaces.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.workspaces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWorkspacesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWorkspaces<
  TData = Extract<Awaited<ReturnType<typeof client.workspaces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.workspaces.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.workspaces.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.workspaces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWorkspacesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWorkspacesWorkspaceGidQueryKey(params: Parameters<typeof client.workspaces>[0]) {
  return ['workspaces', '/workspaces/{workspace_gid}', params] as const
}

export function getWorkspacesWorkspaceGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceGidQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceGidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWorkspacesWorkspaceGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWorkspacesWorkspaceGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkspacesWorkspaceGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkspacesWorkspaceGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutWorkspacesWorkspaceGidMutationKey() {
  return ['workspaces', '/workspaces/{workspace_gid}', 'PUT'] as const
}

export function getPutWorkspacesWorkspaceGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workspaces>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.workspaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.workspaces>['put']>[0]
      options?: Parameters<ReturnType<typeof client.workspaces>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWorkspacesWorkspaceGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workspaces(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWorkspacesWorkspaceGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workspaces>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.workspaces>['put']>[0]
          options?: Parameters<ReturnType<typeof client.workspaces>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWorkspacesWorkspaceGidMutationOptions<TError, TOnMutateResult>(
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

export function getPostWorkspacesWorkspaceGidAddUserMutationKey() {
  return ['workspaces', '/workspaces/{workspace_gid}/addUser', 'POST'] as const
}

export function getPostWorkspacesWorkspaceGidAddUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['addUser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.workspaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['addUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.workspaces>['addUser']['post']>[0]
      options?: Parameters<ReturnType<typeof client.workspaces>['addUser']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkspacesWorkspaceGidAddUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workspaces(params).addUser.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWorkspacesWorkspaceGidAddUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['addUser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['addUser']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.workspaces>['addUser']['post']>[0]
          options?: Parameters<ReturnType<typeof client.workspaces>['addUser']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWorkspacesWorkspaceGidAddUserMutationOptions<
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

export function getWorkspacesWorkspaceGidAuditLogEventsQueryKey(
  params: Parameters<typeof client.workspaces>[0],
) {
  return ['workspaces', '/workspaces/{workspace_gid}/audit_log_events', params] as const
}

export function getWorkspacesWorkspaceGidAuditLogEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['audit_log_events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['audit_log_events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['audit_log_events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['audit_log_events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceGidAuditLogEventsQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceGidAuditLogEventsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .audit_log_events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWorkspacesWorkspaceGidAuditLogEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['audit_log_events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['audit_log_events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['audit_log_events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidAuditLogEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['audit_log_events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWorkspacesWorkspaceGidAuditLogEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkspacesWorkspaceGidAuditLogEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['audit_log_events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['audit_log_events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['audit_log_events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidAuditLogEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['audit_log_events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkspacesWorkspaceGidAuditLogEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWorkspacesWorkspaceGidCustomFieldsQueryKey(
  params: Parameters<typeof client.workspaces>[0],
) {
  return ['workspaces', '/workspaces/{workspace_gid}/custom_fields', params] as const
}

export function getWorkspacesWorkspaceGidCustomFieldsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['custom_fields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['custom_fields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['custom_fields']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['custom_fields']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceGidCustomFieldsQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceGidCustomFieldsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .custom_fields.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWorkspacesWorkspaceGidCustomFields<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['custom_fields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['custom_fields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['custom_fields']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidCustomFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['custom_fields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWorkspacesWorkspaceGidCustomFieldsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkspacesWorkspaceGidCustomFields<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['custom_fields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['custom_fields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['custom_fields']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidCustomFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['custom_fields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkspacesWorkspaceGidCustomFieldsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWorkspacesWorkspaceGidProjectsQueryKey(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['projects']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workspaces', '/workspaces/{workspace_gid}/projects', params, keyArgs] as const
}

export function getWorkspacesWorkspaceGidProjectsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['projects']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceGidProjectsQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceGidProjectsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .projects.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWorkspacesWorkspaceGidProjects<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['projects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWorkspacesWorkspaceGidProjectsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkspacesWorkspaceGidProjects<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['projects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkspacesWorkspaceGidProjectsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostWorkspacesWorkspaceGidProjectsMutationKey() {
  return ['workspaces', '/workspaces/{workspace_gid}/projects', 'POST'] as const
}

export function getPostWorkspacesWorkspaceGidProjectsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.workspaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.workspaces>['projects']['post']>[0]
      options?: Parameters<ReturnType<typeof client.workspaces>['projects']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkspacesWorkspaceGidProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workspaces(params).projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWorkspacesWorkspaceGidProjects<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.workspaces>['projects']['post']>[0]
          options?: Parameters<ReturnType<typeof client.workspaces>['projects']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWorkspacesWorkspaceGidProjectsMutationOptions<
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

export function getPostWorkspacesWorkspaceGidRemoveUserMutationKey() {
  return ['workspaces', '/workspaces/{workspace_gid}/removeUser', 'POST'] as const
}

export function getPostWorkspacesWorkspaceGidRemoveUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['removeUser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.workspaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['removeUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.workspaces>['removeUser']['post']>[0]
      options?: Parameters<ReturnType<typeof client.workspaces>['removeUser']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkspacesWorkspaceGidRemoveUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workspaces(params).removeUser.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWorkspacesWorkspaceGidRemoveUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['removeUser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['removeUser']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.workspaces>['removeUser']['post']>[0]
          options?: Parameters<ReturnType<typeof client.workspaces>['removeUser']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWorkspacesWorkspaceGidRemoveUserMutationOptions<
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

export function getWorkspacesWorkspaceGidTagsQueryKey(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workspaces', '/workspaces/{workspace_gid}/tags', params, keyArgs] as const
}

export function getWorkspacesWorkspaceGidTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['tags']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceGidTagsQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceGidTagsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWorkspacesWorkspaceGidTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWorkspacesWorkspaceGidTagsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkspacesWorkspaceGidTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkspacesWorkspaceGidTagsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostWorkspacesWorkspaceGidTagsMutationKey() {
  return ['workspaces', '/workspaces/{workspace_gid}/tags', 'POST'] as const
}

export function getPostWorkspacesWorkspaceGidTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.workspaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['tags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.workspaces>['tags']['post']>[0]
      options?: Parameters<ReturnType<typeof client.workspaces>['tags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkspacesWorkspaceGidTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workspaces(params).tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWorkspacesWorkspaceGidTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['tags']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.workspaces>['tags']['post']>[0]
          options?: Parameters<ReturnType<typeof client.workspaces>['tags']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWorkspacesWorkspaceGidTagsMutationOptions<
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

export function getWorkspacesWorkspaceGidTasksSearchQueryKey(
  params: Parameters<typeof client.workspaces>[0],
) {
  return ['workspaces', '/workspaces/{workspace_gid}/tasks/search', params] as const
}

export function getWorkspacesWorkspaceGidTasksSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['tasks']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['tasks']['search']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['tasks']['search']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['tasks']['search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceGidTasksSearchQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceGidTasksSearchQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .tasks.search.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWorkspacesWorkspaceGidTasksSearch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['tasks']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['tasks']['search']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['tasks']['search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidTasksSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['tasks']['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWorkspacesWorkspaceGidTasksSearchQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkspacesWorkspaceGidTasksSearch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['tasks']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['tasks']['search']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['tasks']['search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidTasksSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['tasks']['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkspacesWorkspaceGidTasksSearchQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWorkspacesWorkspaceGidTeamsQueryKey(
  params: Parameters<typeof client.workspaces>[0],
) {
  return ['workspaces', '/workspaces/{workspace_gid}/teams', params] as const
}

export function getWorkspacesWorkspaceGidTeamsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['teams']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['teams']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['teams']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceGidTeamsQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceGidTeamsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .teams.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWorkspacesWorkspaceGidTeams<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['teams']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['teams']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidTeamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['teams']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWorkspacesWorkspaceGidTeamsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkspacesWorkspaceGidTeams<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['teams']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['teams']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidTeamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['teams']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkspacesWorkspaceGidTeamsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWorkspacesWorkspaceGidTypeaheadQueryKey(
  params: Parameters<typeof client.workspaces>[0],
) {
  return ['workspaces', '/workspaces/{workspace_gid}/typeahead', params] as const
}

export function getWorkspacesWorkspaceGidTypeaheadQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['typeahead']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['typeahead']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['typeahead']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['typeahead']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceGidTypeaheadQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceGidTypeaheadQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .typeahead.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWorkspacesWorkspaceGidTypeahead<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['typeahead']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['typeahead']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['typeahead']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidTypeaheadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['typeahead']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWorkspacesWorkspaceGidTypeaheadQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkspacesWorkspaceGidTypeahead<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['typeahead']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['typeahead']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['typeahead']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidTypeaheadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['typeahead']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkspacesWorkspaceGidTypeaheadQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWorkspacesWorkspaceGidUsersQueryKey(
  params: Parameters<typeof client.workspaces>[0],
) {
  return ['workspaces', '/workspaces/{workspace_gid}/users', params] as const
}

export function getWorkspacesWorkspaceGidUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceGidUsersQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceGidUsersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWorkspacesWorkspaceGidUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWorkspacesWorkspaceGidUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkspacesWorkspaceGidUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkspacesWorkspaceGidUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWorkspacesWorkspaceGidWorkspaceMembershipsQueryKey(
  params: Parameters<typeof client.workspaces>[0],
) {
  return ['workspaces', '/workspaces/{workspace_gid}/workspace_memberships', params] as const
}

export function getWorkspacesWorkspaceGidWorkspaceMembershipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['workspace_memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.workspaces>['workspace_memberships']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['workspace_memberships']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['workspace_memberships']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceGidWorkspaceMembershipsQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceGidWorkspaceMembershipsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .workspace_memberships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWorkspacesWorkspaceGidWorkspaceMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['workspace_memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.workspaces>['workspace_memberships']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['workspace_memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidWorkspaceMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['workspace_memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWorkspacesWorkspaceGidWorkspaceMembershipsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkspacesWorkspaceGidWorkspaceMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['workspace_memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.workspaces>['workspace_memberships']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['workspace_memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidWorkspaceMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['workspace_memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkspacesWorkspaceGidWorkspaceMembershipsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
