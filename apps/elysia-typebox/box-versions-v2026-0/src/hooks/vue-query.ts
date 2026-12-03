import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getAutomateWorkflowsQueryOptions(
  options: Parameters<typeof client.automate_workflows.get>[0],
) {
  return {
    queryKey: getAutomateWorkflowsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.automate_workflows.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.automate_workflows.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.automate_workflows.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAutomateWorkflowsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.automate_workflows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAutomateWorkflowsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.automate_workflows.get({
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

export function getPostAutomateWorkflowsWorkflowIdStartMutationKey() {
  return ['automate_workflows', '/automate_workflows/{workflow_id}/start', 'POST'] as const
}

export function getPostAutomateWorkflowsWorkflowIdStartMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automate_workflows>['start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.automate_workflows>[0]>) {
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
      const { data, error } = await client
        .automate_workflows(toValue(params))
        .start.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.automate_workflows>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.notes.convert.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.notes.convert.post>[0]
            options: Parameters<typeof client.notes.convert.post>[1]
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

export function getDocumentSplitsQueryOptions(
  options: Parameters<typeof client.document_splits.get>[0],
) {
  return {
    queryKey: getDocumentSplitsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.document_splits.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDocumentSplits<
  TData = Extract<Awaited<ReturnType<typeof client.document_splits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.document_splits.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.document_splits.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.document_splits.get>>, { error: null }>['data'],
          ReturnType<typeof getDocumentSplitsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.document_splits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDocumentSplitsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.document_splits.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.document_splits.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.document_splits.post>[0]
            options: Parameters<typeof client.document_splits.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.document_splits>[0]>,
) {
  return ['document_splits', '/document_splits/{document_split_id}', toValue(params)] as const
}

export function getDocumentSplitsDocumentSplitIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.document_splits>[0]>,
  options: Parameters<ReturnType<typeof client.document_splits>['get']>[0],
) {
  return {
    queryKey: computed(() => getDocumentSplitsDocumentSplitIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .document_splits(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.document_splits>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.document_splits>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.document_splits>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDocumentSplitsDocumentSplitIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDocumentSplitsDocumentSplitIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .document_splits(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.query.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.query.post>[0]
            options: Parameters<typeof client.query.post>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.query_insights.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.query_insights.post>[0]
            options: Parameters<typeof client.query_insights.post>[1]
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

export function getShuttleSystemsQueryOptions(
  options: Parameters<typeof client.shuttle_systems.get>[0],
) {
  return {
    queryKey: getShuttleSystemsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shuttle_systems.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useShuttleSystems<
  TData = Extract<Awaited<ReturnType<typeof client.shuttle_systems.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_systems.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.shuttle_systems.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.shuttle_systems.get>>, { error: null }>['data'],
          ReturnType<typeof getShuttleSystemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shuttle_systems.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getShuttleSystemsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shuttle_systems.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.shuttle_systems.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.shuttle_systems.post>[0]
            options: Parameters<typeof client.shuttle_systems.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.shuttle_systems>[0]>,
) {
  return ['shuttle_systems', '/shuttle_systems/{shuttle_system_id}', toValue(params)] as const
}

export function getShuttleSystemsShuttleSystemIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shuttle_systems>[0]>,
  options: Parameters<ReturnType<typeof client.shuttle_systems>['get']>[0],
) {
  return {
    queryKey: computed(() => getShuttleSystemsShuttleSystemIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shuttle_systems(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shuttle_systems>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shuttle_systems>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shuttle_systems>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShuttleSystemsShuttleSystemIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getShuttleSystemsShuttleSystemIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shuttle_systems(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.shuttle_systems>[0]>) {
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
      const { data, error } = await client.shuttle_systems(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.shuttle_systems>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.shuttle_systems>[0]>) {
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
      const { data, error } = await client.shuttle_systems(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.shuttle_systems>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.shuttle_systems>[0]>) {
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
        .shuttle_systems(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.shuttle_systems>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getShuttleJobsQueryOptions(options: Parameters<typeof client.shuttle_jobs.get>[0]) {
  return {
    queryKey: getShuttleJobsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shuttle_jobs.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useShuttleJobs<
  TData = Extract<Awaited<ReturnType<typeof client.shuttle_jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_jobs.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.shuttle_jobs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.shuttle_jobs.get>>, { error: null }>['data'],
          ReturnType<typeof getShuttleJobsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shuttle_jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getShuttleJobsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shuttle_jobs.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.shuttle_jobs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.shuttle_jobs.post>[0]
            options: Parameters<typeof client.shuttle_jobs.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.shuttle_jobs>[0]>,
) {
  return ['shuttle_jobs', '/shuttle_jobs/{shuttle_job_id}', toValue(params)] as const
}

export function getShuttleJobsShuttleJobIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shuttle_jobs>[0]>,
  options: Parameters<ReturnType<typeof client.shuttle_jobs>['get']>[0],
) {
  return {
    queryKey: computed(() => getShuttleJobsShuttleJobIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shuttle_jobs(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shuttle_jobs>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShuttleJobsShuttleJobIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getShuttleJobsShuttleJobIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shuttle_jobs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.shuttle_jobs>[0]>) {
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
      const { data, error } = await client.shuttle_jobs(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.shuttle_jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.shuttle_jobs>[0]>) {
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
      const { data, error } = await client.shuttle_jobs(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.shuttle_jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.shuttle_jobs>[0]>) {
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
      const { data, error } = await client.shuttle_jobs(toValue(params)).start.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.shuttle_jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.shuttle_jobs>[0]>) {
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
      const { data, error } = await client.shuttle_jobs(toValue(params)).stop.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.shuttle_jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.shuttle_jobs>[0]>) {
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
        .shuttle_jobs(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.shuttle_jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.shuttle_jobs>['prepare_migration']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.shuttle_jobs>['prepare_migration']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.shuttle_jobs>['prepare_migration']['post']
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

export function getShuttleRunsQueryOptions(options: Parameters<typeof client.shuttle_runs.get>[0]) {
  return {
    queryKey: getShuttleRunsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shuttle_runs.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useShuttleRuns<
  TData = Extract<Awaited<ReturnType<typeof client.shuttle_runs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_runs.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.shuttle_runs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.shuttle_runs.get>>, { error: null }>['data'],
          ReturnType<typeof getShuttleRunsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shuttle_runs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getShuttleRunsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shuttle_runs.get({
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

export function getShuttleRunsShuttleRunIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shuttle_runs>[0]>,
) {
  return ['shuttle_runs', '/shuttle_runs/{shuttle_run_id}', toValue(params)] as const
}

export function getShuttleRunsShuttleRunIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shuttle_runs>[0]>,
  options: Parameters<ReturnType<typeof client.shuttle_runs>['get']>[0],
) {
  return {
    queryKey: computed(() => getShuttleRunsShuttleRunIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shuttle_runs(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shuttle_runs>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shuttle_runs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shuttle_runs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShuttleRunsShuttleRunIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getShuttleRunsShuttleRunIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shuttle_runs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getShuttleJobSchedulesQueryOptions(
  options: Parameters<typeof client.shuttle_job_schedules.get>[0],
) {
  return {
    queryKey: getShuttleJobSchedulesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shuttle_job_schedules.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.shuttle_job_schedules.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.shuttle_job_schedules.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShuttleJobSchedulesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shuttle_job_schedules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getShuttleJobSchedulesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shuttle_job_schedules.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shuttle_job_schedules>[0]>,
) {
  return [
    'shuttle_job_schedules',
    '/shuttle_job_schedules/{shuttle_job_schedule_id}',
    toValue(params),
  ] as const
}

export function getShuttleJobSchedulesShuttleJobScheduleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shuttle_job_schedules>[0]>,
  options: Parameters<ReturnType<typeof client.shuttle_job_schedules>['get']>[0],
) {
  return {
    queryKey: computed(() => getShuttleJobSchedulesShuttleJobScheduleIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shuttle_job_schedules(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shuttle_job_schedules>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shuttle_job_schedules>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shuttle_job_schedules>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShuttleJobSchedulesShuttleJobScheduleIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getShuttleJobSchedulesShuttleJobScheduleIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shuttle_job_schedules(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.shuttle_job_schedules>[0]>) {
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
      const { data, error } = await client.shuttle_job_schedules(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.shuttle_job_schedules>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.shuttle_job_schedules>[0]>) {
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
      const { data, error } = await client
        .shuttle_job_schedules(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.shuttle_job_schedules>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getShuttlePathMappingsQueryOptions(
  options: Parameters<typeof client.shuttle_path_mappings.get>[0],
) {
  return {
    queryKey: getShuttlePathMappingsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shuttle_path_mappings.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.shuttle_path_mappings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.shuttle_path_mappings.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShuttlePathMappingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shuttle_path_mappings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getShuttlePathMappingsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shuttle_path_mappings.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shuttle_path_mappings>[0]>,
) {
  return [
    'shuttle_path_mappings',
    '/shuttle_path_mappings/{shuttle_path_mapping_id}',
    toValue(params),
  ] as const
}

export function getShuttlePathMappingsShuttlePathMappingIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shuttle_path_mappings>[0]>,
  options: Parameters<ReturnType<typeof client.shuttle_path_mappings>['get']>[0],
) {
  return {
    queryKey: computed(() => getShuttlePathMappingsShuttlePathMappingIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shuttle_path_mappings(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shuttle_path_mappings>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shuttle_path_mappings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shuttle_path_mappings>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShuttlePathMappingsShuttlePathMappingIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getShuttlePathMappingsShuttlePathMappingIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shuttle_path_mappings(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.shuttle_path_mappings>[0]>) {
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
      const { data, error } = await client.shuttle_path_mappings(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.shuttle_path_mappings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.shuttle_path_mappings>[0]>) {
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
      const { data, error } = await client
        .shuttle_path_mappings(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.shuttle_path_mappings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getShuttleSubjectMappingsQueryOptions(
  options: Parameters<typeof client.shuttle_subject_mappings.get>[0],
) {
  return {
    queryKey: getShuttleSubjectMappingsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shuttle_subject_mappings.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.shuttle_subject_mappings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.shuttle_subject_mappings.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShuttleSubjectMappingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shuttle_subject_mappings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getShuttleSubjectMappingsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shuttle_subject_mappings.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shuttle_subject_mappings>[0]>,
) {
  return [
    'shuttle_subject_mappings',
    '/shuttle_subject_mappings/{shuttle_subject_mapping_id}',
    toValue(params),
  ] as const
}

export function getShuttleSubjectMappingsShuttleSubjectMappingIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shuttle_subject_mappings>[0]>,
  options: Parameters<ReturnType<typeof client.shuttle_subject_mappings>['get']>[0],
) {
  return {
    queryKey: computed(() => getShuttleSubjectMappingsShuttleSubjectMappingIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shuttle_subject_mappings(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shuttle_subject_mappings>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shuttle_subject_mappings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shuttle_subject_mappings>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShuttleSubjectMappingsShuttleSubjectMappingIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getShuttleSubjectMappingsShuttleSubjectMappingIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shuttle_subject_mappings(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.shuttle_subject_mappings>[0]>) {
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
      const { data, error } = await client
        .shuttle_subject_mappings(toValue(params))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.shuttle_subject_mappings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.shuttle_subject_mappings>[0]>) {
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
      const { data, error } = await client
        .shuttle_subject_mappings(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.shuttle_subject_mappings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getShuttleDiscoveredSubjectsQueryOptions(
  options: Parameters<typeof client.shuttle_discovered_subjects.get>[0],
) {
  return {
    queryKey: getShuttleDiscoveredSubjectsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shuttle_discovered_subjects.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.shuttle_discovered_subjects.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.shuttle_discovered_subjects.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShuttleDiscoveredSubjectsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shuttle_discovered_subjects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getShuttleDiscoveredSubjectsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shuttle_discovered_subjects.get({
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

export function getShuttlePathEntriesQueryKey(
  options: Parameters<typeof client.shuttle_path_entries.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shuttle_path_entries', '/shuttle_path_entries', keyArgs] as const
}

export function getShuttlePathEntriesQueryOptions(
  options: Parameters<typeof client.shuttle_path_entries.get>[0],
) {
  return {
    queryKey: getShuttlePathEntriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shuttle_path_entries.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.shuttle_path_entries.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.shuttle_path_entries.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShuttlePathEntriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shuttle_path_entries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getShuttlePathEntriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shuttle_path_entries.get({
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

export function getShuttleMappingErrorsQueryKey(
  options: Parameters<typeof client.shuttle_mapping_errors.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shuttle_mapping_errors', '/shuttle_mapping_errors', keyArgs] as const
}

export function getShuttleMappingErrorsQueryOptions(
  options: Parameters<typeof client.shuttle_mapping_errors.get>[0],
) {
  return {
    queryKey: getShuttleMappingErrorsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shuttle_mapping_errors.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.shuttle_mapping_errors.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.shuttle_mapping_errors.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShuttleMappingErrorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shuttle_mapping_errors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getShuttleMappingErrorsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shuttle_mapping_errors.get({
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

export function getShuttleReportsQueryKey(
  options: Parameters<typeof client.shuttle_reports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shuttle_reports', '/shuttle_reports', keyArgs] as const
}

export function getShuttleReportsQueryOptions(
  options: Parameters<typeof client.shuttle_reports.get>[0],
) {
  return {
    queryKey: getShuttleReportsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shuttle_reports.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useShuttleReports<
  TData = Extract<Awaited<ReturnType<typeof client.shuttle_reports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_reports.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.shuttle_reports.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.shuttle_reports.get>>, { error: null }>['data'],
          ReturnType<typeof getShuttleReportsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shuttle_reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getShuttleReportsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shuttle_reports.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.shuttle_reports.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.shuttle_reports.post>[0]
            options: Parameters<typeof client.shuttle_reports.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.shuttle_reports>[0]>,
) {
  return ['shuttle_reports', '/shuttle_reports/{shuttle_report_id}', toValue(params)] as const
}

export function getShuttleReportsShuttleReportIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shuttle_reports>[0]>,
  options: Parameters<ReturnType<typeof client.shuttle_reports>['get']>[0],
) {
  return {
    queryKey: computed(() => getShuttleReportsShuttleReportIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shuttle_reports(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shuttle_reports>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shuttle_reports>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shuttle_reports>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShuttleReportsShuttleReportIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getShuttleReportsShuttleReportIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shuttle_reports(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAiSessionsQueryKey(options: Parameters<typeof client.ai_sessions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ai_sessions', '/ai_sessions', keyArgs] as const
}

export function getAiSessionsQueryOptions(options: Parameters<typeof client.ai_sessions.get>[0]) {
  return {
    queryKey: getAiSessionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ai_sessions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAiSessions<
  TData = Extract<Awaited<ReturnType<typeof client.ai_sessions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ai_sessions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ai_sessions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ai_sessions.get>>, { error: null }>['data'],
          ReturnType<typeof getAiSessionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ai_sessions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAiSessionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ai_sessions.get({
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

export function getDeleteAiSessionsAiSessionIdMutationKey() {
  return ['ai_sessions', '/ai_sessions/{ai_session_id}', 'DELETE'] as const
}

export function getDeleteAiSessionsAiSessionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai_sessions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.ai_sessions>[0]>) {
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
      const { data, error } = await client.ai_sessions(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ai_sessions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
