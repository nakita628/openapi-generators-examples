import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createAutomateWorkflows<
  TData = Extract<
    Awaited<ReturnType<typeof client.automate_workflows.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.automate_workflows.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.automate_workflows.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAutomateWorkflowsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.automate_workflows.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAutomateWorkflowsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostAutomateWorkflowsWorkflowIdStart<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automate_workflows>['start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.automate_workflows>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAutomateWorkflowsWorkflowIdStartMutationOptions<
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

export function createPostNotesConvert<
  TError = Exclude<Awaited<ReturnType<typeof client.notes.convert.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.notes.convert.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.notes.convert.post>[0]
            options: Parameters<typeof client.notes.convert.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNotesConvertMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDocumentSplits<
  TData = Extract<Awaited<ReturnType<typeof client.document_splits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.document_splits.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.document_splits.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDocumentSplitsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.document_splits.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getDocumentSplitsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostDocumentSplits<
  TError = Exclude<Awaited<ReturnType<typeof client.document_splits.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.document_splits.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.document_splits.post>[0]
            options: Parameters<typeof client.document_splits.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDocumentSplitsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDocumentSplitsDocumentSplitId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.document_splits>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.document_splits>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.document_splits>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.document_splits>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDocumentSplitsDocumentSplitIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.document_splits>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getDocumentSplitsDocumentSplitIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostQuery<
  TError = Exclude<Awaited<ReturnType<typeof client.query.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.query.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.query.post>[0]
            options: Parameters<typeof client.query.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQueryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostQueryInsights<
  TError = Exclude<Awaited<ReturnType<typeof client.query_insights.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.query_insights.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.query_insights.post>[0]
            options: Parameters<typeof client.query_insights.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQueryInsightsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createShuttleSystems<
  TData = Extract<Awaited<ReturnType<typeof client.shuttle_systems.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_systems.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.shuttle_systems.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getShuttleSystemsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shuttle_systems.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getShuttleSystemsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostShuttleSystems<
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_systems.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.shuttle_systems.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.shuttle_systems.post>[0]
            options: Parameters<typeof client.shuttle_systems.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostShuttleSystemsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createShuttleSystemsShuttleSystemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_systems>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_systems>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.shuttle_systems>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shuttle_systems>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShuttleSystemsShuttleSystemIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.shuttle_systems>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getShuttleSystemsShuttleSystemIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutShuttleSystemsShuttleSystemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_systems>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.shuttle_systems>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutShuttleSystemsShuttleSystemIdMutationOptions<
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

export function createDeleteShuttleSystemsShuttleSystemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_systems>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.shuttle_systems>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteShuttleSystemsShuttleSystemIdMutationOptions<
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

export function createPostShuttleSystemsShuttleSystemIdIssueRegistrationToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.shuttle_systems>['issue_registration_token']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.shuttle_systems>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getPostShuttleSystemsShuttleSystemIdIssueRegistrationTokenMutationOptions<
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

export function createShuttleJobs<
  TData = Extract<Awaited<ReturnType<typeof client.shuttle_jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_jobs.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.shuttle_jobs.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getShuttleJobsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shuttle_jobs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getShuttleJobsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostShuttleJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_jobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.shuttle_jobs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.shuttle_jobs.post>[0]
            options: Parameters<typeof client.shuttle_jobs.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostShuttleJobsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createShuttleJobsShuttleJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.shuttle_jobs>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShuttleJobsShuttleJobIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.shuttle_jobs>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getShuttleJobsShuttleJobIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutShuttleJobsShuttleJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.shuttle_jobs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutShuttleJobsShuttleJobIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteShuttleJobsShuttleJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.shuttle_jobs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteShuttleJobsShuttleJobIdMutationOptions<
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

export function createPostShuttleJobsShuttleJobIdStart<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.shuttle_jobs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostShuttleJobsShuttleJobIdStartMutationOptions<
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

export function createPostShuttleJobsShuttleJobIdStop<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.shuttle_jobs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostShuttleJobsShuttleJobIdStopMutationOptions<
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

export function createPostShuttleJobsShuttleJobIdPrepareMigration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.shuttle_jobs>['prepare_migration']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.shuttle_jobs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostShuttleJobsShuttleJobIdPrepareMigrationMutationOptions<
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

export function createShuttleRuns<
  TData = Extract<Awaited<ReturnType<typeof client.shuttle_runs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_runs.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.shuttle_runs.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getShuttleRunsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shuttle_runs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getShuttleRunsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createShuttleRunsShuttleRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_runs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_runs>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.shuttle_runs>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shuttle_runs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShuttleRunsShuttleRunIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.shuttle_runs>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getShuttleRunsShuttleRunIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createShuttleJobSchedules<
  TData = Extract<
    Awaited<ReturnType<typeof client.shuttle_job_schedules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_job_schedules.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.shuttle_job_schedules.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShuttleJobSchedulesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shuttle_job_schedules.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getShuttleJobSchedulesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostShuttleJobSchedules<
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_job_schedules.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostShuttleJobSchedulesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createShuttleJobSchedulesShuttleJobScheduleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_job_schedules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_job_schedules>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.shuttle_job_schedules>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shuttle_job_schedules>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShuttleJobSchedulesShuttleJobScheduleIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.shuttle_job_schedules>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getShuttleJobSchedulesShuttleJobScheduleIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutShuttleJobSchedulesShuttleJobScheduleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_job_schedules>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.shuttle_job_schedules>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutShuttleJobSchedulesShuttleJobScheduleIdMutationOptions<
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

export function createDeleteShuttleJobSchedulesShuttleJobScheduleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_job_schedules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.shuttle_job_schedules>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteShuttleJobSchedulesShuttleJobScheduleIdMutationOptions<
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

export function createShuttlePathMappings<
  TData = Extract<
    Awaited<ReturnType<typeof client.shuttle_path_mappings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_path_mappings.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.shuttle_path_mappings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShuttlePathMappingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shuttle_path_mappings.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getShuttlePathMappingsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostShuttlePathMappings<
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_path_mappings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostShuttlePathMappingsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createShuttlePathMappingsShuttlePathMappingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_path_mappings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_path_mappings>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.shuttle_path_mappings>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shuttle_path_mappings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShuttlePathMappingsShuttlePathMappingIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.shuttle_path_mappings>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getShuttlePathMappingsShuttlePathMappingIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutShuttlePathMappingsShuttlePathMappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_path_mappings>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.shuttle_path_mappings>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutShuttlePathMappingsShuttlePathMappingIdMutationOptions<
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

export function createDeleteShuttlePathMappingsShuttlePathMappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_path_mappings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.shuttle_path_mappings>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteShuttlePathMappingsShuttlePathMappingIdMutationOptions<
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

export function createPostShuttlePathMappingImports<
  TError = Exclude<
    Awaited<ReturnType<typeof client.shuttle_path_mapping_imports.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostShuttlePathMappingImportsMutationOptions<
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

export function createPostShuttleSubjectMappingImports<
  TError = Exclude<
    Awaited<ReturnType<typeof client.shuttle_subject_mapping_imports.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostShuttleSubjectMappingImportsMutationOptions<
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

export function createShuttleSubjectMappings<
  TData = Extract<
    Awaited<ReturnType<typeof client.shuttle_subject_mappings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_subject_mappings.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.shuttle_subject_mappings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShuttleSubjectMappingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shuttle_subject_mappings.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getShuttleSubjectMappingsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostShuttleSubjectMappings<
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_subject_mappings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostShuttleSubjectMappingsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createShuttleSubjectMappingsShuttleSubjectMappingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_subject_mappings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_subject_mappings>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.shuttle_subject_mappings>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shuttle_subject_mappings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShuttleSubjectMappingsShuttleSubjectMappingIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.shuttle_subject_mappings>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getShuttleSubjectMappingsShuttleSubjectMappingIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutShuttleSubjectMappingsShuttleSubjectMappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_subject_mappings>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.shuttle_subject_mappings>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutShuttleSubjectMappingsShuttleSubjectMappingIdMutationOptions<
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

export function createDeleteShuttleSubjectMappingsShuttleSubjectMappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_subject_mappings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.shuttle_subject_mappings>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteShuttleSubjectMappingsShuttleSubjectMappingIdMutationOptions<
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

export function createShuttleDiscoveredSubjects<
  TData = Extract<
    Awaited<ReturnType<typeof client.shuttle_discovered_subjects.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.shuttle_discovered_subjects.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.shuttle_discovered_subjects.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShuttleDiscoveredSubjectsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shuttle_discovered_subjects.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getShuttleDiscoveredSubjectsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createShuttlePathEntries<
  TData = Extract<
    Awaited<ReturnType<typeof client.shuttle_path_entries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_path_entries.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.shuttle_path_entries.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShuttlePathEntriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shuttle_path_entries.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getShuttlePathEntriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createShuttleMappingErrors<
  TData = Extract<
    Awaited<ReturnType<typeof client.shuttle_mapping_errors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_mapping_errors.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.shuttle_mapping_errors.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShuttleMappingErrorsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shuttle_mapping_errors.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getShuttleMappingErrorsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createShuttleReports<
  TData = Extract<Awaited<ReturnType<typeof client.shuttle_reports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_reports.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.shuttle_reports.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getShuttleReportsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shuttle_reports.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getShuttleReportsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostShuttleReports<
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_reports.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.shuttle_reports.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.shuttle_reports.post>[0]
            options: Parameters<typeof client.shuttle_reports.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostShuttleReportsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createShuttleReportsShuttleReportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_reports>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.shuttle_reports>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shuttle_reports>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShuttleReportsShuttleReportIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.shuttle_reports>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getShuttleReportsShuttleReportIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAiSessions<
  TData = Extract<Awaited<ReturnType<typeof client.ai_sessions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ai_sessions.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ai_sessions.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAiSessionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ai_sessions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAiSessionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createDeleteAiSessionsAiSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai_sessions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ai_sessions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAiSessionsAiSessionIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
