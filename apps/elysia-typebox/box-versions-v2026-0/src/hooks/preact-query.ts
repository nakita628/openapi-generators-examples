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

export function getAiSessionsKey() {
  return ['ai_sessions'] as const
}

export function getAutomateWorkflowsKey() {
  return ['automate_workflows'] as const
}

export function getDocumentSplitsKey() {
  return ['document_splits'] as const
}

export function getNotesKey() {
  return ['notes'] as const
}

export function getQueryKey() {
  return ['query'] as const
}

export function getQueryInsightsKey() {
  return ['query_insights'] as const
}

export function getShuttleDiscoveredSubjectsKey() {
  return ['shuttle_discovered_subjects'] as const
}

export function getShuttleJobSchedulesKey() {
  return ['shuttle_job_schedules'] as const
}

export function getShuttleJobsKey() {
  return ['shuttle_jobs'] as const
}

export function getShuttleMappingErrorsKey() {
  return ['shuttle_mapping_errors'] as const
}

export function getShuttlePathEntriesKey() {
  return ['shuttle_path_entries'] as const
}

export function getShuttlePathMappingImportsKey() {
  return ['shuttle_path_mapping_imports'] as const
}

export function getShuttlePathMappingsKey() {
  return ['shuttle_path_mappings'] as const
}

export function getShuttleReportsKey() {
  return ['shuttle_reports'] as const
}

export function getShuttleRunsKey() {
  return ['shuttle_runs'] as const
}

export function getShuttleSubjectMappingImportsKey() {
  return ['shuttle_subject_mapping_imports'] as const
}

export function getShuttleSubjectMappingsKey() {
  return ['shuttle_subject_mappings'] as const
}

export function getShuttleSystemsKey() {
  return ['shuttle_systems'] as const
}

export function getAutomateWorkflowsQueryKey(
  options: Parameters<typeof client.automate_workflows.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['automate_workflows', '/automate_workflows', keyArgs] as const
}

export function getAutomateWorkflowsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.automate_workflows.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.automate_workflows.get>>['error'], null>,
>(options: Parameters<typeof client.automate_workflows.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.automate_workflows.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAutomateWorkflowsQueryKey>
  >({
    queryKey: getAutomateWorkflowsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.automate_workflows.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAutomateWorkflows<
  TData = Extract<
    Awaited<ReturnType<typeof client.automate_workflows.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.automate_workflows.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.automate_workflows.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAutomateWorkflowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.automate_workflows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAutomateWorkflowsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAutomateWorkflows<
  TData = Extract<
    Awaited<ReturnType<typeof client.automate_workflows.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.automate_workflows.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.automate_workflows.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAutomateWorkflowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.automate_workflows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAutomateWorkflowsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAutomateWorkflowsWorkflowIdStartMutationKey() {
  return ['automate_workflows', '/automate_workflows/{workflow_id}/start', 'POST'] as const
}

export function getPostAutomateWorkflowsWorkflowIdStartMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automate_workflows>['start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.automate_workflows>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.automate_workflows>['start']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.automate_workflows>['start']['post']>[0]
      options: Parameters<ReturnType<typeof client.automate_workflows>['start']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAutomateWorkflowsWorkflowIdStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automate_workflows(params).start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAutomateWorkflowsWorkflowIdStart<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automate_workflows>['start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.automate_workflows>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.automate_workflows>['start']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.automate_workflows>['start']['post']>[0]
          options: Parameters<ReturnType<typeof client.automate_workflows>['start']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAutomateWorkflowsWorkflowIdStartMutationOptions<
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

export function getPostNotesConvertMutationKey() {
  return ['notes', '/notes/convert', 'POST'] as const
}

export function getPostNotesConvertMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.notes.convert.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.notes.convert.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.notes.convert.post>[0]
      options: Parameters<typeof client.notes.convert.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNotesConvertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notes.convert.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNotesConvert<
  TError = Exclude<Awaited<ReturnType<typeof client.notes.convert.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.notes.convert.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.notes.convert.post>[0]
          options: Parameters<typeof client.notes.convert.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNotesConvertMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDocumentSplitsQueryKey(
  options: Parameters<typeof client.document_splits.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['document_splits', '/document_splits', keyArgs] as const
}

export function getDocumentSplitsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.document_splits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.document_splits.get>>['error'], null>,
>(options: Parameters<typeof client.document_splits.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.document_splits.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDocumentSplitsQueryKey>
  >({
    queryKey: getDocumentSplitsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.document_splits.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDocumentSplits<
  TData = Extract<Awaited<ReturnType<typeof client.document_splits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.document_splits.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.document_splits.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentSplitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.document_splits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getDocumentSplitsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDocumentSplits<
  TData = Extract<Awaited<ReturnType<typeof client.document_splits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.document_splits.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.document_splits.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentSplitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.document_splits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getDocumentSplitsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDocumentSplitsMutationKey() {
  return ['document_splits', '/document_splits', 'POST'] as const
}

export function getPostDocumentSplitsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.document_splits.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.document_splits.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.document_splits.post>[0]
      options: Parameters<typeof client.document_splits.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentSplitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.document_splits.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDocumentSplits<
  TError = Exclude<Awaited<ReturnType<typeof client.document_splits.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.document_splits.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.document_splits.post>[0]
          options: Parameters<typeof client.document_splits.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDocumentSplitsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDocumentSplitsDocumentSplitIdQueryKey(
  params: Parameters<typeof client.document_splits>[0],
) {
  return ['document_splits', '/document_splits/{document_split_id}', params] as const
}

export function getDocumentSplitsDocumentSplitIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.document_splits>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.document_splits>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.document_splits>[0],
  options: Parameters<ReturnType<typeof client.document_splits>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.document_splits>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDocumentSplitsDocumentSplitIdQueryKey>
  >({
    queryKey: getDocumentSplitsDocumentSplitIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .document_splits(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDocumentSplitsDocumentSplitId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.document_splits>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.document_splits>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.document_splits>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.document_splits>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentSplitsDocumentSplitIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.document_splits>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getDocumentSplitsDocumentSplitIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDocumentSplitsDocumentSplitId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.document_splits>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.document_splits>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.document_splits>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.document_splits>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentSplitsDocumentSplitIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.document_splits>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getDocumentSplitsDocumentSplitIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostQueryMutationKey() {
  return ['query', '/query', 'POST'] as const
}

export function getPostQueryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.query.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.query.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.query.post>[0]
      options: Parameters<typeof client.query.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQuery<
  TError = Exclude<Awaited<ReturnType<typeof client.query.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.query.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.query.post>[0]
          options: Parameters<typeof client.query.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQueryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostQueryInsightsMutationKey() {
  return ['query_insights', '/query_insights', 'POST'] as const
}

export function getPostQueryInsightsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.query_insights.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.query_insights.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.query_insights.post>[0]
      options: Parameters<typeof client.query_insights.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQueryInsightsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.query_insights.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQueryInsights<
  TError = Exclude<Awaited<ReturnType<typeof client.query_insights.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.query_insights.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.query_insights.post>[0]
          options: Parameters<typeof client.query_insights.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQueryInsightsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getShuttleSystemsQueryKey(
  options: Parameters<typeof client.shuttle_systems.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shuttle_systems', '/shuttle_systems', keyArgs] as const
}

export function getShuttleSystemsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.shuttle_systems.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_systems.get>>['error'], null>,
>(options: Parameters<typeof client.shuttle_systems.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.shuttle_systems.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getShuttleSystemsQueryKey>
  >({
    queryKey: getShuttleSystemsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.shuttle_systems.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useShuttleSystems<
  TData = Extract<Awaited<ReturnType<typeof client.shuttle_systems.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_systems.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.shuttle_systems.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getShuttleSystemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shuttle_systems.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getShuttleSystemsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShuttleSystems<
  TData = Extract<Awaited<ReturnType<typeof client.shuttle_systems.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_systems.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.shuttle_systems.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getShuttleSystemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shuttle_systems.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getShuttleSystemsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostShuttleSystemsMutationKey() {
  return ['shuttle_systems', '/shuttle_systems', 'POST'] as const
}

export function getPostShuttleSystemsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_systems.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.shuttle_systems.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.shuttle_systems.post>[0]
      options: Parameters<typeof client.shuttle_systems.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostShuttleSystemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shuttle_systems.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostShuttleSystems<
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_systems.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.shuttle_systems.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.shuttle_systems.post>[0]
          options: Parameters<typeof client.shuttle_systems.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostShuttleSystemsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getShuttleSystemsShuttleSystemIdQueryKey(
  params: Parameters<typeof client.shuttle_systems>[0],
) {
  return ['shuttle_systems', '/shuttle_systems/{shuttle_system_id}', params] as const
}

export function getShuttleSystemsShuttleSystemIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_systems>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_systems>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_systems>[0],
  options: Parameters<ReturnType<typeof client.shuttle_systems>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shuttle_systems>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShuttleSystemsShuttleSystemIdQueryKey>
  >({
    queryKey: getShuttleSystemsShuttleSystemIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shuttle_systems(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShuttleSystemsShuttleSystemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_systems>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_systems>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_systems>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shuttle_systems>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShuttleSystemsShuttleSystemIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.shuttle_systems>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getShuttleSystemsShuttleSystemIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShuttleSystemsShuttleSystemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_systems>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_systems>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_systems>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shuttle_systems>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShuttleSystemsShuttleSystemIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.shuttle_systems>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getShuttleSystemsShuttleSystemIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutShuttleSystemsShuttleSystemIdMutationKey() {
  return ['shuttle_systems', '/shuttle_systems/{shuttle_system_id}', 'PUT'] as const
}

export function getPutShuttleSystemsShuttleSystemIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_systems>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.shuttle_systems>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shuttle_systems>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.shuttle_systems>['put']>[0]
      options: Parameters<ReturnType<typeof client.shuttle_systems>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutShuttleSystemsShuttleSystemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shuttle_systems(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutShuttleSystemsShuttleSystemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_systems>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.shuttle_systems>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shuttle_systems>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.shuttle_systems>['put']>[0]
          options: Parameters<ReturnType<typeof client.shuttle_systems>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutShuttleSystemsShuttleSystemIdMutationOptions<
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

export function getDeleteShuttleSystemsShuttleSystemIdMutationKey() {
  return ['shuttle_systems', '/shuttle_systems/{shuttle_system_id}', 'DELETE'] as const
}

export function getDeleteShuttleSystemsShuttleSystemIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_systems>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.shuttle_systems>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shuttle_systems>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.shuttle_systems>['delete']>[0]
      options: Parameters<ReturnType<typeof client.shuttle_systems>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteShuttleSystemsShuttleSystemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shuttle_systems(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteShuttleSystemsShuttleSystemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_systems>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.shuttle_systems>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shuttle_systems>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.shuttle_systems>['delete']>[0]
          options: Parameters<ReturnType<typeof client.shuttle_systems>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteShuttleSystemsShuttleSystemIdMutationOptions<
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

export function getPostShuttleSystemsShuttleSystemIdIssueRegistrationTokenMutationKey() {
  return [
    'shuttle_systems',
    '/shuttle_systems/{shuttle_system_id}/issue_registration_token',
    'POST',
  ] as const
}

export function getPostShuttleSystemsShuttleSystemIdIssueRegistrationTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.shuttle_systems>['issue_registration_token']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.shuttle_systems>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.shuttle_systems>['issue_registration_token']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.shuttle_systems>['issue_registration_token']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.shuttle_systems>['issue_registration_token']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostShuttleSystemsShuttleSystemIdIssueRegistrationTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .shuttle_systems(params)
        .issue_registration_token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostShuttleSystemsShuttleSystemIdIssueRegistrationToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.shuttle_systems>['issue_registration_token']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.shuttle_systems>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.shuttle_systems>['issue_registration_token']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.shuttle_systems>['issue_registration_token']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.shuttle_systems>['issue_registration_token']['post']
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
    getPostShuttleSystemsShuttleSystemIdIssueRegistrationTokenMutationOptions<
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

export function getShuttleJobsQueryKey(options: Parameters<typeof client.shuttle_jobs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shuttle_jobs', '/shuttle_jobs', keyArgs] as const
}

export function getShuttleJobsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.shuttle_jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_jobs.get>>['error'], null>,
>(options: Parameters<typeof client.shuttle_jobs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.shuttle_jobs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getShuttleJobsQueryKey>
  >({
    queryKey: getShuttleJobsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.shuttle_jobs.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useShuttleJobs<
  TData = Extract<Awaited<ReturnType<typeof client.shuttle_jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_jobs.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.shuttle_jobs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getShuttleJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shuttle_jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getShuttleJobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShuttleJobs<
  TData = Extract<Awaited<ReturnType<typeof client.shuttle_jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_jobs.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.shuttle_jobs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getShuttleJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shuttle_jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getShuttleJobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostShuttleJobsMutationKey() {
  return ['shuttle_jobs', '/shuttle_jobs', 'POST'] as const
}

export function getPostShuttleJobsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_jobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.shuttle_jobs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.shuttle_jobs.post>[0]
      options: Parameters<typeof client.shuttle_jobs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostShuttleJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shuttle_jobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostShuttleJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_jobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.shuttle_jobs.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.shuttle_jobs.post>[0]
          options: Parameters<typeof client.shuttle_jobs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostShuttleJobsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getShuttleJobsShuttleJobIdQueryKey(
  params: Parameters<typeof client.shuttle_jobs>[0],
) {
  return ['shuttle_jobs', '/shuttle_jobs/{shuttle_job_id}', params] as const
}

export function getShuttleJobsShuttleJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_jobs>[0],
  options: Parameters<ReturnType<typeof client.shuttle_jobs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShuttleJobsShuttleJobIdQueryKey>
  >({
    queryKey: getShuttleJobsShuttleJobIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shuttle_jobs(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShuttleJobsShuttleJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_jobs>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShuttleJobsShuttleJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.shuttle_jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getShuttleJobsShuttleJobIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShuttleJobsShuttleJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_jobs>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShuttleJobsShuttleJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.shuttle_jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getShuttleJobsShuttleJobIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutShuttleJobsShuttleJobIdMutationKey() {
  return ['shuttle_jobs', '/shuttle_jobs/{shuttle_job_id}', 'PUT'] as const
}

export function getPutShuttleJobsShuttleJobIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.shuttle_jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.shuttle_jobs>['put']>[0]
      options: Parameters<ReturnType<typeof client.shuttle_jobs>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutShuttleJobsShuttleJobIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shuttle_jobs(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutShuttleJobsShuttleJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.shuttle_jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.shuttle_jobs>['put']>[0]
          options: Parameters<ReturnType<typeof client.shuttle_jobs>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutShuttleJobsShuttleJobIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteShuttleJobsShuttleJobIdMutationKey() {
  return ['shuttle_jobs', '/shuttle_jobs/{shuttle_job_id}', 'DELETE'] as const
}

export function getDeleteShuttleJobsShuttleJobIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.shuttle_jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.shuttle_jobs>['delete']>[0]
      options: Parameters<ReturnType<typeof client.shuttle_jobs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteShuttleJobsShuttleJobIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shuttle_jobs(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteShuttleJobsShuttleJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.shuttle_jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.shuttle_jobs>['delete']>[0]
          options: Parameters<ReturnType<typeof client.shuttle_jobs>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteShuttleJobsShuttleJobIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostShuttleJobsShuttleJobIdStartMutationKey() {
  return ['shuttle_jobs', '/shuttle_jobs/{shuttle_job_id}/start', 'POST'] as const
}

export function getPostShuttleJobsShuttleJobIdStartMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.shuttle_jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['start']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.shuttle_jobs>['start']['post']>[0]
      options: Parameters<ReturnType<typeof client.shuttle_jobs>['start']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostShuttleJobsShuttleJobIdStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shuttle_jobs(params).start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostShuttleJobsShuttleJobIdStart<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.shuttle_jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['start']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.shuttle_jobs>['start']['post']>[0]
          options: Parameters<ReturnType<typeof client.shuttle_jobs>['start']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostShuttleJobsShuttleJobIdStartMutationOptions<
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

export function getPostShuttleJobsShuttleJobIdStopMutationKey() {
  return ['shuttle_jobs', '/shuttle_jobs/{shuttle_job_id}/stop', 'POST'] as const
}

export function getPostShuttleJobsShuttleJobIdStopMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.shuttle_jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['stop']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.shuttle_jobs>['stop']['post']>[0]
      options: Parameters<ReturnType<typeof client.shuttle_jobs>['stop']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostShuttleJobsShuttleJobIdStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shuttle_jobs(params).stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostShuttleJobsShuttleJobIdStop<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.shuttle_jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['stop']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.shuttle_jobs>['stop']['post']>[0]
          options: Parameters<ReturnType<typeof client.shuttle_jobs>['stop']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostShuttleJobsShuttleJobIdStopMutationOptions<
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

export function getPostShuttleJobsShuttleJobIdPrepareMigrationMutationKey() {
  return ['shuttle_jobs', '/shuttle_jobs/{shuttle_job_id}/prepare_migration', 'POST'] as const
}

export function getPostShuttleJobsShuttleJobIdPrepareMigrationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.shuttle_jobs>['prepare_migration']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.shuttle_jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['prepare_migration']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.shuttle_jobs>['prepare_migration']['post']>[0]
      options: Parameters<ReturnType<typeof client.shuttle_jobs>['prepare_migration']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostShuttleJobsShuttleJobIdPrepareMigrationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .shuttle_jobs(params)
        .prepare_migration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostShuttleJobsShuttleJobIdPrepareMigration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.shuttle_jobs>['prepare_migration']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.shuttle_jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['prepare_migration']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.shuttle_jobs>['prepare_migration']['post']>[0]
          options: Parameters<
            ReturnType<typeof client.shuttle_jobs>['prepare_migration']['post']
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
  const mutationDefaults = getPostShuttleJobsShuttleJobIdPrepareMigrationMutationOptions<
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

export function getShuttleRunsQueryKey(options: Parameters<typeof client.shuttle_runs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shuttle_runs', '/shuttle_runs', keyArgs] as const
}

export function getShuttleRunsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.shuttle_runs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_runs.get>>['error'], null>,
>(options: Parameters<typeof client.shuttle_runs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.shuttle_runs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getShuttleRunsQueryKey>
  >({
    queryKey: getShuttleRunsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.shuttle_runs.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useShuttleRuns<
  TData = Extract<Awaited<ReturnType<typeof client.shuttle_runs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_runs.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.shuttle_runs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getShuttleRunsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shuttle_runs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getShuttleRunsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShuttleRuns<
  TData = Extract<Awaited<ReturnType<typeof client.shuttle_runs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_runs.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.shuttle_runs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getShuttleRunsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shuttle_runs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getShuttleRunsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getShuttleRunsShuttleRunIdQueryKey(
  params: Parameters<typeof client.shuttle_runs>[0],
) {
  return ['shuttle_runs', '/shuttle_runs/{shuttle_run_id}', params] as const
}

export function getShuttleRunsShuttleRunIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_runs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_runs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_runs>[0],
  options: Parameters<ReturnType<typeof client.shuttle_runs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shuttle_runs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShuttleRunsShuttleRunIdQueryKey>
  >({
    queryKey: getShuttleRunsShuttleRunIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shuttle_runs(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShuttleRunsShuttleRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_runs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_runs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_runs>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shuttle_runs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShuttleRunsShuttleRunIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.shuttle_runs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getShuttleRunsShuttleRunIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShuttleRunsShuttleRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_runs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_runs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_runs>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shuttle_runs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShuttleRunsShuttleRunIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.shuttle_runs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getShuttleRunsShuttleRunIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getShuttleJobSchedulesQueryKey(
  options: Parameters<typeof client.shuttle_job_schedules.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shuttle_job_schedules', '/shuttle_job_schedules', keyArgs] as const
}

export function getShuttleJobSchedulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.shuttle_job_schedules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_job_schedules.get>>['error'], null>,
>(options: Parameters<typeof client.shuttle_job_schedules.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.shuttle_job_schedules.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getShuttleJobSchedulesQueryKey>
  >({
    queryKey: getShuttleJobSchedulesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.shuttle_job_schedules.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useShuttleJobSchedules<
  TData = Extract<
    Awaited<ReturnType<typeof client.shuttle_job_schedules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_job_schedules.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.shuttle_job_schedules.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShuttleJobSchedulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shuttle_job_schedules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getShuttleJobSchedulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShuttleJobSchedules<
  TData = Extract<
    Awaited<ReturnType<typeof client.shuttle_job_schedules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_job_schedules.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.shuttle_job_schedules.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShuttleJobSchedulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shuttle_job_schedules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getShuttleJobSchedulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostShuttleJobSchedulesMutationKey() {
  return ['shuttle_job_schedules', '/shuttle_job_schedules', 'POST'] as const
}

export function getPostShuttleJobSchedulesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_job_schedules.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.shuttle_job_schedules.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.shuttle_job_schedules.post>[0]
      options: Parameters<typeof client.shuttle_job_schedules.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostShuttleJobSchedulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shuttle_job_schedules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostShuttleJobSchedules<
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_job_schedules.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.shuttle_job_schedules.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.shuttle_job_schedules.post>[0]
          options: Parameters<typeof client.shuttle_job_schedules.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostShuttleJobSchedulesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getShuttleJobSchedulesShuttleJobScheduleIdQueryKey(
  params: Parameters<typeof client.shuttle_job_schedules>[0],
) {
  return [
    'shuttle_job_schedules',
    '/shuttle_job_schedules/{shuttle_job_schedule_id}',
    params,
  ] as const
}

export function getShuttleJobSchedulesShuttleJobScheduleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_job_schedules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_job_schedules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_job_schedules>[0],
  options: Parameters<ReturnType<typeof client.shuttle_job_schedules>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shuttle_job_schedules>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShuttleJobSchedulesShuttleJobScheduleIdQueryKey>
  >({
    queryKey: getShuttleJobSchedulesShuttleJobScheduleIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shuttle_job_schedules(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShuttleJobSchedulesShuttleJobScheduleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_job_schedules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_job_schedules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_job_schedules>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shuttle_job_schedules>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShuttleJobSchedulesShuttleJobScheduleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.shuttle_job_schedules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getShuttleJobSchedulesShuttleJobScheduleIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShuttleJobSchedulesShuttleJobScheduleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_job_schedules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_job_schedules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_job_schedules>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shuttle_job_schedules>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShuttleJobSchedulesShuttleJobScheduleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.shuttle_job_schedules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getShuttleJobSchedulesShuttleJobScheduleIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutShuttleJobSchedulesShuttleJobScheduleIdMutationKey() {
  return [
    'shuttle_job_schedules',
    '/shuttle_job_schedules/{shuttle_job_schedule_id}',
    'PUT',
  ] as const
}

export function getPutShuttleJobSchedulesShuttleJobScheduleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_job_schedules>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.shuttle_job_schedules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shuttle_job_schedules>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.shuttle_job_schedules>['put']>[0]
      options: Parameters<ReturnType<typeof client.shuttle_job_schedules>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutShuttleJobSchedulesShuttleJobScheduleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shuttle_job_schedules(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutShuttleJobSchedulesShuttleJobScheduleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_job_schedules>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.shuttle_job_schedules>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shuttle_job_schedules>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.shuttle_job_schedules>['put']>[0]
          options: Parameters<ReturnType<typeof client.shuttle_job_schedules>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutShuttleJobSchedulesShuttleJobScheduleIdMutationOptions<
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

export function getDeleteShuttleJobSchedulesShuttleJobScheduleIdMutationKey() {
  return [
    'shuttle_job_schedules',
    '/shuttle_job_schedules/{shuttle_job_schedule_id}',
    'DELETE',
  ] as const
}

export function getDeleteShuttleJobSchedulesShuttleJobScheduleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_job_schedules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.shuttle_job_schedules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shuttle_job_schedules>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.shuttle_job_schedules>['delete']>[0]
      options: Parameters<ReturnType<typeof client.shuttle_job_schedules>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteShuttleJobSchedulesShuttleJobScheduleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shuttle_job_schedules(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteShuttleJobSchedulesShuttleJobScheduleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_job_schedules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.shuttle_job_schedules>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shuttle_job_schedules>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.shuttle_job_schedules>['delete']>[0]
          options: Parameters<ReturnType<typeof client.shuttle_job_schedules>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteShuttleJobSchedulesShuttleJobScheduleIdMutationOptions<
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

export function getShuttlePathMappingsQueryKey(
  options: Parameters<typeof client.shuttle_path_mappings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shuttle_path_mappings', '/shuttle_path_mappings', keyArgs] as const
}

export function getShuttlePathMappingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.shuttle_path_mappings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_path_mappings.get>>['error'], null>,
>(options: Parameters<typeof client.shuttle_path_mappings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.shuttle_path_mappings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getShuttlePathMappingsQueryKey>
  >({
    queryKey: getShuttlePathMappingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.shuttle_path_mappings.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useShuttlePathMappings<
  TData = Extract<
    Awaited<ReturnType<typeof client.shuttle_path_mappings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_path_mappings.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.shuttle_path_mappings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShuttlePathMappingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shuttle_path_mappings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getShuttlePathMappingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShuttlePathMappings<
  TData = Extract<
    Awaited<ReturnType<typeof client.shuttle_path_mappings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_path_mappings.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.shuttle_path_mappings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShuttlePathMappingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shuttle_path_mappings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getShuttlePathMappingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostShuttlePathMappingsMutationKey() {
  return ['shuttle_path_mappings', '/shuttle_path_mappings', 'POST'] as const
}

export function getPostShuttlePathMappingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_path_mappings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.shuttle_path_mappings.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.shuttle_path_mappings.post>[0]
      options: Parameters<typeof client.shuttle_path_mappings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostShuttlePathMappingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shuttle_path_mappings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostShuttlePathMappings<
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_path_mappings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.shuttle_path_mappings.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.shuttle_path_mappings.post>[0]
          options: Parameters<typeof client.shuttle_path_mappings.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostShuttlePathMappingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getShuttlePathMappingsShuttlePathMappingIdQueryKey(
  params: Parameters<typeof client.shuttle_path_mappings>[0],
) {
  return [
    'shuttle_path_mappings',
    '/shuttle_path_mappings/{shuttle_path_mapping_id}',
    params,
  ] as const
}

export function getShuttlePathMappingsShuttlePathMappingIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_path_mappings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_path_mappings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_path_mappings>[0],
  options: Parameters<ReturnType<typeof client.shuttle_path_mappings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shuttle_path_mappings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShuttlePathMappingsShuttlePathMappingIdQueryKey>
  >({
    queryKey: getShuttlePathMappingsShuttlePathMappingIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shuttle_path_mappings(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShuttlePathMappingsShuttlePathMappingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_path_mappings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_path_mappings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_path_mappings>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shuttle_path_mappings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShuttlePathMappingsShuttlePathMappingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.shuttle_path_mappings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getShuttlePathMappingsShuttlePathMappingIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShuttlePathMappingsShuttlePathMappingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_path_mappings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_path_mappings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_path_mappings>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shuttle_path_mappings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShuttlePathMappingsShuttlePathMappingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.shuttle_path_mappings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getShuttlePathMappingsShuttlePathMappingIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutShuttlePathMappingsShuttlePathMappingIdMutationKey() {
  return [
    'shuttle_path_mappings',
    '/shuttle_path_mappings/{shuttle_path_mapping_id}',
    'PUT',
  ] as const
}

export function getPutShuttlePathMappingsShuttlePathMappingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_path_mappings>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.shuttle_path_mappings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shuttle_path_mappings>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.shuttle_path_mappings>['put']>[0]
      options: Parameters<ReturnType<typeof client.shuttle_path_mappings>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutShuttlePathMappingsShuttlePathMappingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shuttle_path_mappings(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutShuttlePathMappingsShuttlePathMappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_path_mappings>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.shuttle_path_mappings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shuttle_path_mappings>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.shuttle_path_mappings>['put']>[0]
          options: Parameters<ReturnType<typeof client.shuttle_path_mappings>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutShuttlePathMappingsShuttlePathMappingIdMutationOptions<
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

export function getDeleteShuttlePathMappingsShuttlePathMappingIdMutationKey() {
  return [
    'shuttle_path_mappings',
    '/shuttle_path_mappings/{shuttle_path_mapping_id}',
    'DELETE',
  ] as const
}

export function getDeleteShuttlePathMappingsShuttlePathMappingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_path_mappings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.shuttle_path_mappings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shuttle_path_mappings>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.shuttle_path_mappings>['delete']>[0]
      options: Parameters<ReturnType<typeof client.shuttle_path_mappings>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteShuttlePathMappingsShuttlePathMappingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shuttle_path_mappings(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteShuttlePathMappingsShuttlePathMappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_path_mappings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.shuttle_path_mappings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shuttle_path_mappings>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.shuttle_path_mappings>['delete']>[0]
          options: Parameters<ReturnType<typeof client.shuttle_path_mappings>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteShuttlePathMappingsShuttlePathMappingIdMutationOptions<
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

export function getPostShuttlePathMappingImportsMutationKey() {
  return ['shuttle_path_mapping_imports', '/shuttle_path_mapping_imports', 'POST'] as const
}

export function getPostShuttlePathMappingImportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.shuttle_path_mapping_imports.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.shuttle_path_mapping_imports.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.shuttle_path_mapping_imports.post>[0]
      options: Parameters<typeof client.shuttle_path_mapping_imports.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostShuttlePathMappingImportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shuttle_path_mapping_imports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostShuttlePathMappingImports<
  TError = Exclude<
    Awaited<ReturnType<typeof client.shuttle_path_mapping_imports.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.shuttle_path_mapping_imports.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.shuttle_path_mapping_imports.post>[0]
          options: Parameters<typeof client.shuttle_path_mapping_imports.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostShuttlePathMappingImportsMutationOptions<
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

export function getPostShuttleSubjectMappingImportsMutationKey() {
  return ['shuttle_subject_mapping_imports', '/shuttle_subject_mapping_imports', 'POST'] as const
}

export function getPostShuttleSubjectMappingImportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.shuttle_subject_mapping_imports.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.shuttle_subject_mapping_imports.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.shuttle_subject_mapping_imports.post>[0]
      options: Parameters<typeof client.shuttle_subject_mapping_imports.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostShuttleSubjectMappingImportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shuttle_subject_mapping_imports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostShuttleSubjectMappingImports<
  TError = Exclude<
    Awaited<ReturnType<typeof client.shuttle_subject_mapping_imports.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.shuttle_subject_mapping_imports.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.shuttle_subject_mapping_imports.post>[0]
          options: Parameters<typeof client.shuttle_subject_mapping_imports.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostShuttleSubjectMappingImportsMutationOptions<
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

export function getShuttleSubjectMappingsQueryKey(
  options: Parameters<typeof client.shuttle_subject_mappings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shuttle_subject_mappings', '/shuttle_subject_mappings', keyArgs] as const
}

export function getShuttleSubjectMappingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.shuttle_subject_mappings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_subject_mappings.get>>['error'], null>,
>(options: Parameters<typeof client.shuttle_subject_mappings.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.shuttle_subject_mappings.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShuttleSubjectMappingsQueryKey>
  >({
    queryKey: getShuttleSubjectMappingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.shuttle_subject_mappings.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useShuttleSubjectMappings<
  TData = Extract<
    Awaited<ReturnType<typeof client.shuttle_subject_mappings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_subject_mappings.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.shuttle_subject_mappings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShuttleSubjectMappingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shuttle_subject_mappings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getShuttleSubjectMappingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShuttleSubjectMappings<
  TData = Extract<
    Awaited<ReturnType<typeof client.shuttle_subject_mappings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_subject_mappings.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.shuttle_subject_mappings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShuttleSubjectMappingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shuttle_subject_mappings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getShuttleSubjectMappingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostShuttleSubjectMappingsMutationKey() {
  return ['shuttle_subject_mappings', '/shuttle_subject_mappings', 'POST'] as const
}

export function getPostShuttleSubjectMappingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_subject_mappings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.shuttle_subject_mappings.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.shuttle_subject_mappings.post>[0]
      options: Parameters<typeof client.shuttle_subject_mappings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostShuttleSubjectMappingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shuttle_subject_mappings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostShuttleSubjectMappings<
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_subject_mappings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.shuttle_subject_mappings.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.shuttle_subject_mappings.post>[0]
          options: Parameters<typeof client.shuttle_subject_mappings.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostShuttleSubjectMappingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getShuttleSubjectMappingsShuttleSubjectMappingIdQueryKey(
  params: Parameters<typeof client.shuttle_subject_mappings>[0],
) {
  return [
    'shuttle_subject_mappings',
    '/shuttle_subject_mappings/{shuttle_subject_mapping_id}',
    params,
  ] as const
}

export function getShuttleSubjectMappingsShuttleSubjectMappingIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_subject_mappings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_subject_mappings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_subject_mappings>[0],
  options: Parameters<ReturnType<typeof client.shuttle_subject_mappings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shuttle_subject_mappings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShuttleSubjectMappingsShuttleSubjectMappingIdQueryKey>
  >({
    queryKey: getShuttleSubjectMappingsShuttleSubjectMappingIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shuttle_subject_mappings(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShuttleSubjectMappingsShuttleSubjectMappingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_subject_mappings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_subject_mappings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_subject_mappings>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shuttle_subject_mappings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShuttleSubjectMappingsShuttleSubjectMappingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.shuttle_subject_mappings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getShuttleSubjectMappingsShuttleSubjectMappingIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShuttleSubjectMappingsShuttleSubjectMappingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_subject_mappings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_subject_mappings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_subject_mappings>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shuttle_subject_mappings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShuttleSubjectMappingsShuttleSubjectMappingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.shuttle_subject_mappings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getShuttleSubjectMappingsShuttleSubjectMappingIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutShuttleSubjectMappingsShuttleSubjectMappingIdMutationKey() {
  return [
    'shuttle_subject_mappings',
    '/shuttle_subject_mappings/{shuttle_subject_mapping_id}',
    'PUT',
  ] as const
}

export function getPutShuttleSubjectMappingsShuttleSubjectMappingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_subject_mappings>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.shuttle_subject_mappings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shuttle_subject_mappings>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.shuttle_subject_mappings>['put']>[0]
      options: Parameters<ReturnType<typeof client.shuttle_subject_mappings>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutShuttleSubjectMappingsShuttleSubjectMappingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shuttle_subject_mappings(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutShuttleSubjectMappingsShuttleSubjectMappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_subject_mappings>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.shuttle_subject_mappings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shuttle_subject_mappings>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.shuttle_subject_mappings>['put']>[0]
          options: Parameters<ReturnType<typeof client.shuttle_subject_mappings>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutShuttleSubjectMappingsShuttleSubjectMappingIdMutationOptions<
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

export function getDeleteShuttleSubjectMappingsShuttleSubjectMappingIdMutationKey() {
  return [
    'shuttle_subject_mappings',
    '/shuttle_subject_mappings/{shuttle_subject_mapping_id}',
    'DELETE',
  ] as const
}

export function getDeleteShuttleSubjectMappingsShuttleSubjectMappingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_subject_mappings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.shuttle_subject_mappings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shuttle_subject_mappings>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.shuttle_subject_mappings>['delete']>[0]
      options: Parameters<ReturnType<typeof client.shuttle_subject_mappings>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteShuttleSubjectMappingsShuttleSubjectMappingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shuttle_subject_mappings(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteShuttleSubjectMappingsShuttleSubjectMappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_subject_mappings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.shuttle_subject_mappings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shuttle_subject_mappings>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.shuttle_subject_mappings>['delete']>[0]
          options: Parameters<ReturnType<typeof client.shuttle_subject_mappings>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteShuttleSubjectMappingsShuttleSubjectMappingIdMutationOptions<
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

export function getShuttleDiscoveredSubjectsQueryKey(
  options: Parameters<typeof client.shuttle_discovered_subjects.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shuttle_discovered_subjects', '/shuttle_discovered_subjects', keyArgs] as const
}

export function getShuttleDiscoveredSubjectsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.shuttle_discovered_subjects.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.shuttle_discovered_subjects.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.shuttle_discovered_subjects.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.shuttle_discovered_subjects.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShuttleDiscoveredSubjectsQueryKey>
  >({
    queryKey: getShuttleDiscoveredSubjectsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.shuttle_discovered_subjects.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useShuttleDiscoveredSubjects<
  TData = Extract<
    Awaited<ReturnType<typeof client.shuttle_discovered_subjects.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.shuttle_discovered_subjects.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.shuttle_discovered_subjects.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShuttleDiscoveredSubjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shuttle_discovered_subjects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getShuttleDiscoveredSubjectsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShuttleDiscoveredSubjects<
  TData = Extract<
    Awaited<ReturnType<typeof client.shuttle_discovered_subjects.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.shuttle_discovered_subjects.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.shuttle_discovered_subjects.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShuttleDiscoveredSubjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shuttle_discovered_subjects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getShuttleDiscoveredSubjectsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getShuttlePathEntriesQueryKey(
  options: Parameters<typeof client.shuttle_path_entries.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shuttle_path_entries', '/shuttle_path_entries', keyArgs] as const
}

export function getShuttlePathEntriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.shuttle_path_entries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_path_entries.get>>['error'], null>,
>(options: Parameters<typeof client.shuttle_path_entries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.shuttle_path_entries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getShuttlePathEntriesQueryKey>
  >({
    queryKey: getShuttlePathEntriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.shuttle_path_entries.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useShuttlePathEntries<
  TData = Extract<
    Awaited<ReturnType<typeof client.shuttle_path_entries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_path_entries.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.shuttle_path_entries.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShuttlePathEntriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shuttle_path_entries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getShuttlePathEntriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShuttlePathEntries<
  TData = Extract<
    Awaited<ReturnType<typeof client.shuttle_path_entries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_path_entries.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.shuttle_path_entries.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShuttlePathEntriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shuttle_path_entries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getShuttlePathEntriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getShuttleMappingErrorsQueryKey(
  options: Parameters<typeof client.shuttle_mapping_errors.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shuttle_mapping_errors', '/shuttle_mapping_errors', keyArgs] as const
}

export function getShuttleMappingErrorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.shuttle_mapping_errors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_mapping_errors.get>>['error'], null>,
>(options: Parameters<typeof client.shuttle_mapping_errors.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.shuttle_mapping_errors.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getShuttleMappingErrorsQueryKey>
  >({
    queryKey: getShuttleMappingErrorsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.shuttle_mapping_errors.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useShuttleMappingErrors<
  TData = Extract<
    Awaited<ReturnType<typeof client.shuttle_mapping_errors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_mapping_errors.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.shuttle_mapping_errors.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShuttleMappingErrorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shuttle_mapping_errors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getShuttleMappingErrorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShuttleMappingErrors<
  TData = Extract<
    Awaited<ReturnType<typeof client.shuttle_mapping_errors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_mapping_errors.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.shuttle_mapping_errors.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShuttleMappingErrorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shuttle_mapping_errors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getShuttleMappingErrorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getShuttleReportsQueryKey(
  options: Parameters<typeof client.shuttle_reports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shuttle_reports', '/shuttle_reports', keyArgs] as const
}

export function getShuttleReportsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.shuttle_reports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_reports.get>>['error'], null>,
>(options: Parameters<typeof client.shuttle_reports.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.shuttle_reports.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getShuttleReportsQueryKey>
  >({
    queryKey: getShuttleReportsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.shuttle_reports.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useShuttleReports<
  TData = Extract<Awaited<ReturnType<typeof client.shuttle_reports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_reports.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.shuttle_reports.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getShuttleReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shuttle_reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getShuttleReportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShuttleReports<
  TData = Extract<Awaited<ReturnType<typeof client.shuttle_reports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_reports.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.shuttle_reports.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getShuttleReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shuttle_reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getShuttleReportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostShuttleReportsMutationKey() {
  return ['shuttle_reports', '/shuttle_reports', 'POST'] as const
}

export function getPostShuttleReportsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_reports.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.shuttle_reports.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.shuttle_reports.post>[0]
      options: Parameters<typeof client.shuttle_reports.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostShuttleReportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shuttle_reports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostShuttleReports<
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_reports.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.shuttle_reports.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.shuttle_reports.post>[0]
          options: Parameters<typeof client.shuttle_reports.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostShuttleReportsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getShuttleReportsShuttleReportIdQueryKey(
  params: Parameters<typeof client.shuttle_reports>[0],
) {
  return ['shuttle_reports', '/shuttle_reports/{shuttle_report_id}', params] as const
}

export function getShuttleReportsShuttleReportIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_reports>[0],
  options: Parameters<ReturnType<typeof client.shuttle_reports>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shuttle_reports>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShuttleReportsShuttleReportIdQueryKey>
  >({
    queryKey: getShuttleReportsShuttleReportIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shuttle_reports(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShuttleReportsShuttleReportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_reports>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shuttle_reports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShuttleReportsShuttleReportIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.shuttle_reports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getShuttleReportsShuttleReportIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShuttleReportsShuttleReportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_reports>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shuttle_reports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShuttleReportsShuttleReportIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.shuttle_reports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getShuttleReportsShuttleReportIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAiSessionsQueryKey(options: Parameters<typeof client.ai_sessions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ai_sessions', '/ai_sessions', keyArgs] as const
}

export function getAiSessionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ai_sessions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ai_sessions.get>>['error'], null>,
>(options: Parameters<typeof client.ai_sessions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ai_sessions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAiSessionsQueryKey>
  >({
    queryKey: getAiSessionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ai_sessions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAiSessions<
  TData = Extract<Awaited<ReturnType<typeof client.ai_sessions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ai_sessions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ai_sessions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAiSessionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ai_sessions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAiSessionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAiSessions<
  TData = Extract<Awaited<ReturnType<typeof client.ai_sessions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ai_sessions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ai_sessions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAiSessionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ai_sessions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAiSessionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteAiSessionsAiSessionIdMutationKey() {
  return ['ai_sessions', '/ai_sessions/{ai_session_id}', 'DELETE'] as const
}

export function getDeleteAiSessionsAiSessionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai_sessions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ai_sessions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ai_sessions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ai_sessions>['delete']>[0]
      options: Parameters<ReturnType<typeof client.ai_sessions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAiSessionsAiSessionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ai_sessions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAiSessionsAiSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai_sessions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ai_sessions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ai_sessions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.ai_sessions>['delete']>[0]
          options: Parameters<ReturnType<typeof client.ai_sessions>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAiSessionsAiSessionIdMutationOptions<TError, TOnMutateResult>(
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
