import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getGetAutomateWorkflowsKey(
  options: Parameters<typeof client.automate_workflows.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['automate_workflows', '/automate_workflows', keyArgs] as const
}

export function useGetAutomateWorkflows<
  TError = Exclude<Awaited<ReturnType<typeof client.automate_workflows.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.automate_workflows.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.automate_workflows.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomateWorkflowsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.automate_workflows.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automate_workflows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAutomateWorkflows<
  TError = Exclude<Awaited<ReturnType<typeof client.automate_workflows.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.automate_workflows.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.automate_workflows.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomateWorkflowsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.automate_workflows.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automate_workflows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAutomateWorkflowsWorkflowIdStartKey() {
  return ['automate_workflows', '/automate_workflows/{workflow_id}/start', 'POST'] as const
}

export function usePostAutomateWorkflowsWorkflowIdStart<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automate_workflows>['start']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automate_workflows>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automate_workflows>['start']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.automate_workflows>['start']['post']>[0]
        options: Parameters<ReturnType<typeof client.automate_workflows>['start']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAutomateWorkflowsWorkflowIdStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automate_workflows>['start']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.automate_workflows>['start']['post']>[0]
        options: Parameters<ReturnType<typeof client.automate_workflows>['start']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.automate_workflows>['start']['post']>[0]
            options: Parameters<ReturnType<typeof client.automate_workflows>['start']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .automate_workflows(params)
          .start.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNotesConvertKey() {
  return ['notes', '/notes/convert', 'POST'] as const
}

export function usePostNotesConvert<
  TError = Exclude<Awaited<ReturnType<typeof client.notes.convert.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.notes.convert.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.notes.convert.post>[0]
      options: Parameters<typeof client.notes.convert.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNotesConvertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.notes.convert.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.notes.convert.post>[0]
        options: Parameters<typeof client.notes.convert.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.notes.convert.post>[0]
            options: Parameters<typeof client.notes.convert.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.notes.convert.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDocumentSplitsKey(options: Parameters<typeof client.document_splits.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['document_splits', '/document_splits', keyArgs] as const
}

export function useGetDocumentSplits<
  TError = Exclude<Awaited<ReturnType<typeof client.document_splits.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.document_splits.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.document_splits.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocumentSplitsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.document_splits.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.document_splits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDocumentSplits<
  TError = Exclude<Awaited<ReturnType<typeof client.document_splits.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.document_splits.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.document_splits.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocumentSplitsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.document_splits.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.document_splits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDocumentSplitsKey() {
  return ['document_splits', '/document_splits', 'POST'] as const
}

export function usePostDocumentSplits<
  TError = Exclude<Awaited<ReturnType<typeof client.document_splits.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.document_splits.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.document_splits.post>[0]
      options: Parameters<typeof client.document_splits.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDocumentSplitsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.document_splits.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.document_splits.post>[0]
        options: Parameters<typeof client.document_splits.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.document_splits.post>[0]
            options: Parameters<typeof client.document_splits.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.document_splits.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDocumentSplitsDocumentSplitIdKey(
  params: Parameters<typeof client.document_splits>[0],
) {
  return ['document_splits', '/document_splits/{document_split_id}', params] as const
}

export function useGetDocumentSplitsDocumentSplitId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.document_splits>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.document_splits>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.document_splits>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.document_splits>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocumentSplitsDocumentSplitIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.document_splits>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.document_splits(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDocumentSplitsDocumentSplitId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.document_splits>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.document_splits>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.document_splits>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.document_splits>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocumentSplitsDocumentSplitIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.document_splits>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.document_splits(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostQueryKey() {
  return ['query', '/query', 'POST'] as const
}

export function usePostQuery<
  TError = Exclude<Awaited<ReturnType<typeof client.query.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.query.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.query.post>[0]
      options: Parameters<typeof client.query.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.query.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.query.post>[0]
        options: Parameters<typeof client.query.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.query.post>[0]
            options: Parameters<typeof client.query.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.query.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQueryInsightsKey() {
  return ['query_insights', '/query_insights', 'POST'] as const
}

export function usePostQueryInsights<
  TError = Exclude<Awaited<ReturnType<typeof client.query_insights.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.query_insights.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.query_insights.post>[0]
      options: Parameters<typeof client.query_insights.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQueryInsightsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.query_insights.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.query_insights.post>[0]
        options: Parameters<typeof client.query_insights.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.query_insights.post>[0]
            options: Parameters<typeof client.query_insights.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.query_insights.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetShuttleSystemsKey(options: Parameters<typeof client.shuttle_systems.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shuttle_systems', '/shuttle_systems', keyArgs] as const
}

export function useGetShuttleSystems<
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_systems.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.shuttle_systems.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.shuttle_systems.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShuttleSystemsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.shuttle_systems.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shuttle_systems.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShuttleSystems<
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_systems.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.shuttle_systems.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.shuttle_systems.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShuttleSystemsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.shuttle_systems.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shuttle_systems.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostShuttleSystemsKey() {
  return ['shuttle_systems', '/shuttle_systems', 'POST'] as const
}

export function usePostShuttleSystems<
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_systems.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.shuttle_systems.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.shuttle_systems.post>[0]
      options: Parameters<typeof client.shuttle_systems.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostShuttleSystemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.shuttle_systems.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.shuttle_systems.post>[0]
        options: Parameters<typeof client.shuttle_systems.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.shuttle_systems.post>[0]
            options: Parameters<typeof client.shuttle_systems.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.shuttle_systems.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetShuttleSystemsShuttleSystemIdKey(
  params: Parameters<typeof client.shuttle_systems>[0],
) {
  return ['shuttle_systems', '/shuttle_systems/{shuttle_system_id}', params] as const
}

export function useGetShuttleSystemsShuttleSystemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_systems>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_systems>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_systems>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.shuttle_systems>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShuttleSystemsShuttleSystemIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_systems>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shuttle_systems(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShuttleSystemsShuttleSystemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_systems>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_systems>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_systems>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.shuttle_systems>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShuttleSystemsShuttleSystemIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_systems>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shuttle_systems(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutShuttleSystemsShuttleSystemIdKey() {
  return ['shuttle_systems', '/shuttle_systems/{shuttle_system_id}', 'PUT'] as const
}

export function usePutShuttleSystemsShuttleSystemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_systems>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_systems>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_systems>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.shuttle_systems>['put']>[0]
        options: Parameters<ReturnType<typeof client.shuttle_systems>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutShuttleSystemsShuttleSystemIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_systems>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.shuttle_systems>['put']>[0]
        options: Parameters<ReturnType<typeof client.shuttle_systems>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.shuttle_systems>['put']>[0]
            options: Parameters<ReturnType<typeof client.shuttle_systems>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.shuttle_systems(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteShuttleSystemsShuttleSystemIdKey() {
  return ['shuttle_systems', '/shuttle_systems/{shuttle_system_id}', 'DELETE'] as const
}

export function useDeleteShuttleSystemsShuttleSystemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_systems>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_systems>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_systems>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.shuttle_systems>['delete']>[0]
        options: Parameters<ReturnType<typeof client.shuttle_systems>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteShuttleSystemsShuttleSystemIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_systems>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.shuttle_systems>['delete']>[0]
        options: Parameters<ReturnType<typeof client.shuttle_systems>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.shuttle_systems>['delete']>[0]
            options: Parameters<ReturnType<typeof client.shuttle_systems>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.shuttle_systems(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostShuttleSystemsShuttleSystemIdIssueRegistrationTokenKey() {
  return [
    'shuttle_systems',
    '/shuttle_systems/{shuttle_system_id}/issue_registration_token',
    'POST',
  ] as const
}

export function usePostShuttleSystemsShuttleSystemIdIssueRegistrationToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.shuttle_systems>['issue_registration_token']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_systems>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.shuttle_systems>['issue_registration_token']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.shuttle_systems>['issue_registration_token']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.shuttle_systems>['issue_registration_token']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostShuttleSystemsShuttleSystemIdIssueRegistrationTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.shuttle_systems>['issue_registration_token']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.shuttle_systems>['issue_registration_token']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.shuttle_systems>['issue_registration_token']['post']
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
              ReturnType<typeof client.shuttle_systems>['issue_registration_token']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.shuttle_systems>['issue_registration_token']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .shuttle_systems(params)
          .issue_registration_token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetShuttleJobsKey(options: Parameters<typeof client.shuttle_jobs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shuttle_jobs', '/shuttle_jobs', keyArgs] as const
}

export function useGetShuttleJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_jobs.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.shuttle_jobs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.shuttle_jobs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShuttleJobsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.shuttle_jobs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shuttle_jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShuttleJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_jobs.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.shuttle_jobs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.shuttle_jobs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShuttleJobsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.shuttle_jobs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shuttle_jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostShuttleJobsKey() {
  return ['shuttle_jobs', '/shuttle_jobs', 'POST'] as const
}

export function usePostShuttleJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_jobs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.shuttle_jobs.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.shuttle_jobs.post>[0]
      options: Parameters<typeof client.shuttle_jobs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostShuttleJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.shuttle_jobs.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.shuttle_jobs.post>[0]
        options: Parameters<typeof client.shuttle_jobs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.shuttle_jobs.post>[0]
            options: Parameters<typeof client.shuttle_jobs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.shuttle_jobs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetShuttleJobsShuttleJobIdKey(
  params: Parameters<typeof client.shuttle_jobs>[0],
) {
  return ['shuttle_jobs', '/shuttle_jobs/{shuttle_job_id}', params] as const
}

export function useGetShuttleJobsShuttleJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_jobs>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.shuttle_jobs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShuttleJobsShuttleJobIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shuttle_jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShuttleJobsShuttleJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_jobs>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.shuttle_jobs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShuttleJobsShuttleJobIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shuttle_jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutShuttleJobsShuttleJobIdKey() {
  return ['shuttle_jobs', '/shuttle_jobs/{shuttle_job_id}', 'PUT'] as const
}

export function usePutShuttleJobsShuttleJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.shuttle_jobs>['put']>[0]
        options: Parameters<ReturnType<typeof client.shuttle_jobs>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutShuttleJobsShuttleJobIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.shuttle_jobs>['put']>[0]
        options: Parameters<ReturnType<typeof client.shuttle_jobs>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.shuttle_jobs>['put']>[0]
            options: Parameters<ReturnType<typeof client.shuttle_jobs>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.shuttle_jobs(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteShuttleJobsShuttleJobIdKey() {
  return ['shuttle_jobs', '/shuttle_jobs/{shuttle_job_id}', 'DELETE'] as const
}

export function useDeleteShuttleJobsShuttleJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.shuttle_jobs>['delete']>[0]
        options: Parameters<ReturnType<typeof client.shuttle_jobs>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteShuttleJobsShuttleJobIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.shuttle_jobs>['delete']>[0]
        options: Parameters<ReturnType<typeof client.shuttle_jobs>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.shuttle_jobs>['delete']>[0]
            options: Parameters<ReturnType<typeof client.shuttle_jobs>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.shuttle_jobs(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostShuttleJobsShuttleJobIdStartKey() {
  return ['shuttle_jobs', '/shuttle_jobs/{shuttle_job_id}/start', 'POST'] as const
}

export function usePostShuttleJobsShuttleJobIdStart<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['start']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['start']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.shuttle_jobs>['start']['post']>[0]
        options: Parameters<ReturnType<typeof client.shuttle_jobs>['start']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostShuttleJobsShuttleJobIdStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['start']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.shuttle_jobs>['start']['post']>[0]
        options: Parameters<ReturnType<typeof client.shuttle_jobs>['start']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.shuttle_jobs>['start']['post']>[0]
            options: Parameters<ReturnType<typeof client.shuttle_jobs>['start']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.shuttle_jobs(params).start.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostShuttleJobsShuttleJobIdStopKey() {
  return ['shuttle_jobs', '/shuttle_jobs/{shuttle_job_id}/stop', 'POST'] as const
}

export function usePostShuttleJobsShuttleJobIdStop<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['stop']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['stop']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.shuttle_jobs>['stop']['post']>[0]
        options: Parameters<ReturnType<typeof client.shuttle_jobs>['stop']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostShuttleJobsShuttleJobIdStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['stop']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.shuttle_jobs>['stop']['post']>[0]
        options: Parameters<ReturnType<typeof client.shuttle_jobs>['stop']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.shuttle_jobs>['stop']['post']>[0]
            options: Parameters<ReturnType<typeof client.shuttle_jobs>['stop']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.shuttle_jobs(params).stop.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostShuttleJobsShuttleJobIdPrepareMigrationKey() {
  return ['shuttle_jobs', '/shuttle_jobs/{shuttle_job_id}/prepare_migration', 'POST'] as const
}

export function usePostShuttleJobsShuttleJobIdPrepareMigration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.shuttle_jobs>['prepare_migration']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['prepare_migration']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.shuttle_jobs>['prepare_migration']['post']>[0]
        options: Parameters<ReturnType<typeof client.shuttle_jobs>['prepare_migration']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostShuttleJobsShuttleJobIdPrepareMigrationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_jobs>['prepare_migration']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.shuttle_jobs>['prepare_migration']['post']>[0]
        options: Parameters<ReturnType<typeof client.shuttle_jobs>['prepare_migration']['post']>[1]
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
              ReturnType<typeof client.shuttle_jobs>['prepare_migration']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.shuttle_jobs>['prepare_migration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .shuttle_jobs(params)
          .prepare_migration.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetShuttleRunsKey(options: Parameters<typeof client.shuttle_runs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shuttle_runs', '/shuttle_runs', keyArgs] as const
}

export function useGetShuttleRuns<
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_runs.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.shuttle_runs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.shuttle_runs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShuttleRunsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.shuttle_runs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shuttle_runs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShuttleRuns<
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_runs.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.shuttle_runs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.shuttle_runs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShuttleRunsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.shuttle_runs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shuttle_runs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShuttleRunsShuttleRunIdKey(
  params: Parameters<typeof client.shuttle_runs>[0],
) {
  return ['shuttle_runs', '/shuttle_runs/{shuttle_run_id}', params] as const
}

export function useGetShuttleRunsShuttleRunId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_runs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_runs>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_runs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.shuttle_runs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShuttleRunsShuttleRunIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_runs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shuttle_runs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShuttleRunsShuttleRunId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_runs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_runs>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_runs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.shuttle_runs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShuttleRunsShuttleRunIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_runs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shuttle_runs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShuttleJobSchedulesKey(
  options: Parameters<typeof client.shuttle_job_schedules.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shuttle_job_schedules', '/shuttle_job_schedules', keyArgs] as const
}

export function useGetShuttleJobSchedules<
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_job_schedules.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.shuttle_job_schedules.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.shuttle_job_schedules.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShuttleJobSchedulesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.shuttle_job_schedules.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shuttle_job_schedules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShuttleJobSchedules<
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_job_schedules.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.shuttle_job_schedules.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.shuttle_job_schedules.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShuttleJobSchedulesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.shuttle_job_schedules.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shuttle_job_schedules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostShuttleJobSchedulesKey() {
  return ['shuttle_job_schedules', '/shuttle_job_schedules', 'POST'] as const
}

export function usePostShuttleJobSchedules<
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_job_schedules.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.shuttle_job_schedules.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.shuttle_job_schedules.post>[0]
      options: Parameters<typeof client.shuttle_job_schedules.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostShuttleJobSchedulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.shuttle_job_schedules.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.shuttle_job_schedules.post>[0]
        options: Parameters<typeof client.shuttle_job_schedules.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.shuttle_job_schedules.post>[0]
            options: Parameters<typeof client.shuttle_job_schedules.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.shuttle_job_schedules.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetShuttleJobSchedulesShuttleJobScheduleIdKey(
  params: Parameters<typeof client.shuttle_job_schedules>[0],
) {
  return [
    'shuttle_job_schedules',
    '/shuttle_job_schedules/{shuttle_job_schedule_id}',
    params,
  ] as const
}

export function useGetShuttleJobSchedulesShuttleJobScheduleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_job_schedules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_job_schedules>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_job_schedules>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.shuttle_job_schedules>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShuttleJobSchedulesShuttleJobScheduleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_job_schedules>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shuttle_job_schedules(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShuttleJobSchedulesShuttleJobScheduleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_job_schedules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_job_schedules>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_job_schedules>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.shuttle_job_schedules>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShuttleJobSchedulesShuttleJobScheduleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_job_schedules>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shuttle_job_schedules(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutShuttleJobSchedulesShuttleJobScheduleIdKey() {
  return [
    'shuttle_job_schedules',
    '/shuttle_job_schedules/{shuttle_job_schedule_id}',
    'PUT',
  ] as const
}

export function usePutShuttleJobSchedulesShuttleJobScheduleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_job_schedules>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_job_schedules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_job_schedules>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.shuttle_job_schedules>['put']>[0]
        options: Parameters<ReturnType<typeof client.shuttle_job_schedules>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutShuttleJobSchedulesShuttleJobScheduleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_job_schedules>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.shuttle_job_schedules>['put']>[0]
        options: Parameters<ReturnType<typeof client.shuttle_job_schedules>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.shuttle_job_schedules>['put']>[0]
            options: Parameters<ReturnType<typeof client.shuttle_job_schedules>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .shuttle_job_schedules(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteShuttleJobSchedulesShuttleJobScheduleIdKey() {
  return [
    'shuttle_job_schedules',
    '/shuttle_job_schedules/{shuttle_job_schedule_id}',
    'DELETE',
  ] as const
}

export function useDeleteShuttleJobSchedulesShuttleJobScheduleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_job_schedules>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_job_schedules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_job_schedules>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.shuttle_job_schedules>['delete']>[0]
        options: Parameters<ReturnType<typeof client.shuttle_job_schedules>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteShuttleJobSchedulesShuttleJobScheduleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_job_schedules>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.shuttle_job_schedules>['delete']>[0]
        options: Parameters<ReturnType<typeof client.shuttle_job_schedules>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.shuttle_job_schedules>['delete']>[0]
            options: Parameters<ReturnType<typeof client.shuttle_job_schedules>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .shuttle_job_schedules(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetShuttlePathMappingsKey(
  options: Parameters<typeof client.shuttle_path_mappings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shuttle_path_mappings', '/shuttle_path_mappings', keyArgs] as const
}

export function useGetShuttlePathMappings<
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_path_mappings.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.shuttle_path_mappings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.shuttle_path_mappings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShuttlePathMappingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.shuttle_path_mappings.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shuttle_path_mappings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShuttlePathMappings<
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_path_mappings.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.shuttle_path_mappings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.shuttle_path_mappings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShuttlePathMappingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.shuttle_path_mappings.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shuttle_path_mappings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostShuttlePathMappingsKey() {
  return ['shuttle_path_mappings', '/shuttle_path_mappings', 'POST'] as const
}

export function usePostShuttlePathMappings<
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_path_mappings.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.shuttle_path_mappings.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.shuttle_path_mappings.post>[0]
      options: Parameters<typeof client.shuttle_path_mappings.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostShuttlePathMappingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.shuttle_path_mappings.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.shuttle_path_mappings.post>[0]
        options: Parameters<typeof client.shuttle_path_mappings.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.shuttle_path_mappings.post>[0]
            options: Parameters<typeof client.shuttle_path_mappings.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.shuttle_path_mappings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetShuttlePathMappingsShuttlePathMappingIdKey(
  params: Parameters<typeof client.shuttle_path_mappings>[0],
) {
  return [
    'shuttle_path_mappings',
    '/shuttle_path_mappings/{shuttle_path_mapping_id}',
    params,
  ] as const
}

export function useGetShuttlePathMappingsShuttlePathMappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_path_mappings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_path_mappings>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_path_mappings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.shuttle_path_mappings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShuttlePathMappingsShuttlePathMappingIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_path_mappings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shuttle_path_mappings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShuttlePathMappingsShuttlePathMappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_path_mappings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_path_mappings>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_path_mappings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.shuttle_path_mappings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShuttlePathMappingsShuttlePathMappingIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_path_mappings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shuttle_path_mappings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutShuttlePathMappingsShuttlePathMappingIdKey() {
  return [
    'shuttle_path_mappings',
    '/shuttle_path_mappings/{shuttle_path_mapping_id}',
    'PUT',
  ] as const
}

export function usePutShuttlePathMappingsShuttlePathMappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_path_mappings>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_path_mappings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_path_mappings>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.shuttle_path_mappings>['put']>[0]
        options: Parameters<ReturnType<typeof client.shuttle_path_mappings>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutShuttlePathMappingsShuttlePathMappingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_path_mappings>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.shuttle_path_mappings>['put']>[0]
        options: Parameters<ReturnType<typeof client.shuttle_path_mappings>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.shuttle_path_mappings>['put']>[0]
            options: Parameters<ReturnType<typeof client.shuttle_path_mappings>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .shuttle_path_mappings(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteShuttlePathMappingsShuttlePathMappingIdKey() {
  return [
    'shuttle_path_mappings',
    '/shuttle_path_mappings/{shuttle_path_mapping_id}',
    'DELETE',
  ] as const
}

export function useDeleteShuttlePathMappingsShuttlePathMappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_path_mappings>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_path_mappings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_path_mappings>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.shuttle_path_mappings>['delete']>[0]
        options: Parameters<ReturnType<typeof client.shuttle_path_mappings>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteShuttlePathMappingsShuttlePathMappingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_path_mappings>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.shuttle_path_mappings>['delete']>[0]
        options: Parameters<ReturnType<typeof client.shuttle_path_mappings>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.shuttle_path_mappings>['delete']>[0]
            options: Parameters<ReturnType<typeof client.shuttle_path_mappings>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .shuttle_path_mappings(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostShuttlePathMappingImportsKey() {
  return ['shuttle_path_mapping_imports', '/shuttle_path_mapping_imports', 'POST'] as const
}

export function usePostShuttlePathMappingImports<
  TError = Exclude<
    Awaited<ReturnType<typeof client.shuttle_path_mapping_imports.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.shuttle_path_mapping_imports.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.shuttle_path_mapping_imports.post>[0]
      options: Parameters<typeof client.shuttle_path_mapping_imports.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostShuttlePathMappingImportsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.shuttle_path_mapping_imports.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.shuttle_path_mapping_imports.post>[0]
        options: Parameters<typeof client.shuttle_path_mapping_imports.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.shuttle_path_mapping_imports.post>[0]
            options: Parameters<typeof client.shuttle_path_mapping_imports.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.shuttle_path_mapping_imports.post(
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

export function getPostShuttleSubjectMappingImportsKey() {
  return ['shuttle_subject_mapping_imports', '/shuttle_subject_mapping_imports', 'POST'] as const
}

export function usePostShuttleSubjectMappingImports<
  TError = Exclude<
    Awaited<ReturnType<typeof client.shuttle_subject_mapping_imports.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.shuttle_subject_mapping_imports.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.shuttle_subject_mapping_imports.post>[0]
      options: Parameters<typeof client.shuttle_subject_mapping_imports.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostShuttleSubjectMappingImportsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.shuttle_subject_mapping_imports.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.shuttle_subject_mapping_imports.post>[0]
        options: Parameters<typeof client.shuttle_subject_mapping_imports.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.shuttle_subject_mapping_imports.post>[0]
            options: Parameters<typeof client.shuttle_subject_mapping_imports.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.shuttle_subject_mapping_imports.post(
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

export function getGetShuttleSubjectMappingsKey(
  options: Parameters<typeof client.shuttle_subject_mappings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shuttle_subject_mappings', '/shuttle_subject_mappings', keyArgs] as const
}

export function useGetShuttleSubjectMappings<
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_subject_mappings.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.shuttle_subject_mappings.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.shuttle_subject_mappings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShuttleSubjectMappingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.shuttle_subject_mappings.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shuttle_subject_mappings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShuttleSubjectMappings<
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_subject_mappings.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.shuttle_subject_mappings.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.shuttle_subject_mappings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShuttleSubjectMappingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.shuttle_subject_mappings.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shuttle_subject_mappings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostShuttleSubjectMappingsKey() {
  return ['shuttle_subject_mappings', '/shuttle_subject_mappings', 'POST'] as const
}

export function usePostShuttleSubjectMappings<
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_subject_mappings.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.shuttle_subject_mappings.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.shuttle_subject_mappings.post>[0]
      options: Parameters<typeof client.shuttle_subject_mappings.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostShuttleSubjectMappingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.shuttle_subject_mappings.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.shuttle_subject_mappings.post>[0]
        options: Parameters<typeof client.shuttle_subject_mappings.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.shuttle_subject_mappings.post>[0]
            options: Parameters<typeof client.shuttle_subject_mappings.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.shuttle_subject_mappings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetShuttleSubjectMappingsShuttleSubjectMappingIdKey(
  params: Parameters<typeof client.shuttle_subject_mappings>[0],
) {
  return [
    'shuttle_subject_mappings',
    '/shuttle_subject_mappings/{shuttle_subject_mapping_id}',
    params,
  ] as const
}

export function useGetShuttleSubjectMappingsShuttleSubjectMappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_subject_mappings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_subject_mappings>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_subject_mappings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.shuttle_subject_mappings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShuttleSubjectMappingsShuttleSubjectMappingIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_subject_mappings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shuttle_subject_mappings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShuttleSubjectMappingsShuttleSubjectMappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_subject_mappings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_subject_mappings>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_subject_mappings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.shuttle_subject_mappings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShuttleSubjectMappingsShuttleSubjectMappingIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_subject_mappings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shuttle_subject_mappings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutShuttleSubjectMappingsShuttleSubjectMappingIdKey() {
  return [
    'shuttle_subject_mappings',
    '/shuttle_subject_mappings/{shuttle_subject_mapping_id}',
    'PUT',
  ] as const
}

export function usePutShuttleSubjectMappingsShuttleSubjectMappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_subject_mappings>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_subject_mappings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_subject_mappings>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.shuttle_subject_mappings>['put']>[0]
        options: Parameters<ReturnType<typeof client.shuttle_subject_mappings>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutShuttleSubjectMappingsShuttleSubjectMappingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_subject_mappings>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.shuttle_subject_mappings>['put']>[0]
        options: Parameters<ReturnType<typeof client.shuttle_subject_mappings>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.shuttle_subject_mappings>['put']>[0]
            options: Parameters<ReturnType<typeof client.shuttle_subject_mappings>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .shuttle_subject_mappings(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteShuttleSubjectMappingsShuttleSubjectMappingIdKey() {
  return [
    'shuttle_subject_mappings',
    '/shuttle_subject_mappings/{shuttle_subject_mapping_id}',
    'DELETE',
  ] as const
}

export function useDeleteShuttleSubjectMappingsShuttleSubjectMappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_subject_mappings>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_subject_mappings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_subject_mappings>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.shuttle_subject_mappings>['delete']>[0]
        options: Parameters<ReturnType<typeof client.shuttle_subject_mappings>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteShuttleSubjectMappingsShuttleSubjectMappingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_subject_mappings>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.shuttle_subject_mappings>['delete']>[0]
        options: Parameters<ReturnType<typeof client.shuttle_subject_mappings>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.shuttle_subject_mappings>['delete']>[0]
            options: Parameters<ReturnType<typeof client.shuttle_subject_mappings>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .shuttle_subject_mappings(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetShuttleDiscoveredSubjectsKey(
  options: Parameters<typeof client.shuttle_discovered_subjects.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shuttle_discovered_subjects', '/shuttle_discovered_subjects', keyArgs] as const
}

export function useGetShuttleDiscoveredSubjects<
  TError = Exclude<
    Awaited<ReturnType<typeof client.shuttle_discovered_subjects.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.shuttle_discovered_subjects.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.shuttle_discovered_subjects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShuttleDiscoveredSubjectsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.shuttle_discovered_subjects.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shuttle_discovered_subjects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShuttleDiscoveredSubjects<
  TError = Exclude<
    Awaited<ReturnType<typeof client.shuttle_discovered_subjects.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.shuttle_discovered_subjects.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.shuttle_discovered_subjects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShuttleDiscoveredSubjectsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.shuttle_discovered_subjects.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shuttle_discovered_subjects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShuttlePathEntriesKey(
  options: Parameters<typeof client.shuttle_path_entries.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shuttle_path_entries', '/shuttle_path_entries', keyArgs] as const
}

export function useGetShuttlePathEntries<
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_path_entries.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.shuttle_path_entries.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.shuttle_path_entries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShuttlePathEntriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.shuttle_path_entries.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shuttle_path_entries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShuttlePathEntries<
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_path_entries.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.shuttle_path_entries.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.shuttle_path_entries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShuttlePathEntriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.shuttle_path_entries.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shuttle_path_entries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShuttleMappingErrorsKey(
  options: Parameters<typeof client.shuttle_mapping_errors.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shuttle_mapping_errors', '/shuttle_mapping_errors', keyArgs] as const
}

export function useGetShuttleMappingErrors<
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_mapping_errors.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.shuttle_mapping_errors.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.shuttle_mapping_errors.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShuttleMappingErrorsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.shuttle_mapping_errors.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shuttle_mapping_errors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShuttleMappingErrors<
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_mapping_errors.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.shuttle_mapping_errors.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.shuttle_mapping_errors.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShuttleMappingErrorsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.shuttle_mapping_errors.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shuttle_mapping_errors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShuttleReportsKey(options: Parameters<typeof client.shuttle_reports.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shuttle_reports', '/shuttle_reports', keyArgs] as const
}

export function useGetShuttleReports<
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_reports.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.shuttle_reports.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.shuttle_reports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShuttleReportsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.shuttle_reports.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shuttle_reports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShuttleReports<
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_reports.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.shuttle_reports.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.shuttle_reports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShuttleReportsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.shuttle_reports.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shuttle_reports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostShuttleReportsKey() {
  return ['shuttle_reports', '/shuttle_reports', 'POST'] as const
}

export function usePostShuttleReports<
  TError = Exclude<Awaited<ReturnType<typeof client.shuttle_reports.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.shuttle_reports.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.shuttle_reports.post>[0]
      options: Parameters<typeof client.shuttle_reports.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostShuttleReportsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.shuttle_reports.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.shuttle_reports.post>[0]
        options: Parameters<typeof client.shuttle_reports.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.shuttle_reports.post>[0]
            options: Parameters<typeof client.shuttle_reports.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.shuttle_reports.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetShuttleReportsShuttleReportIdKey(
  params: Parameters<typeof client.shuttle_reports>[0],
) {
  return ['shuttle_reports', '/shuttle_reports/{shuttle_report_id}', params] as const
}

export function useGetShuttleReportsShuttleReportId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_reports>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_reports>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.shuttle_reports>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShuttleReportsShuttleReportIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_reports>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shuttle_reports(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShuttleReportsShuttleReportId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shuttle_reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shuttle_reports>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_reports>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.shuttle_reports>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShuttleReportsShuttleReportIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shuttle_reports>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shuttle_reports(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAiSessionsKey(options: Parameters<typeof client.ai_sessions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ai_sessions', '/ai_sessions', keyArgs] as const
}

export function useGetAiSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.ai_sessions.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ai_sessions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.ai_sessions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAiSessionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ai_sessions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ai_sessions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAiSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.ai_sessions.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ai_sessions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.ai_sessions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAiSessionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ai_sessions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ai_sessions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAiSessionsAiSessionIdKey() {
  return ['ai_sessions', '/ai_sessions/{ai_session_id}', 'DELETE'] as const
}

export function useDeleteAiSessionsAiSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai_sessions>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ai_sessions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ai_sessions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ai_sessions>['delete']>[0]
        options: Parameters<ReturnType<typeof client.ai_sessions>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAiSessionsAiSessionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ai_sessions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ai_sessions>['delete']>[0]
        options: Parameters<ReturnType<typeof client.ai_sessions>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.ai_sessions>['delete']>[0]
            options: Parameters<ReturnType<typeof client.ai_sessions>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ai_sessions(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
