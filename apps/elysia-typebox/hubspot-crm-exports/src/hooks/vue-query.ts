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

export function getCrmKey() {
  return ['crm'] as const
}

export function getPostCrmExports202609ExportAsyncMutationKey() {
  return ['crm', '/crm/exports/2026-09/export/async', 'POST'] as const
}

export function getPostCrmExports202609ExportAsyncMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.exports)['2026-09']['export']['async']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm.exports)['2026-09']['export']['async']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.crm.exports)['2026-09']['export']['async']['post']>[0]
      options?: Parameters<(typeof client.crm.exports)['2026-09']['export']['async']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmExports202609ExportAsyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.exports['2026-09'].export.async.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmExports202609ExportAsync<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.exports)['2026-09']['export']['async']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.crm.exports)['2026-09']['export']['async']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.crm.exports)['2026-09']['export']['async']['post']>[0]
            options?: Parameters<
              (typeof client.crm.exports)['2026-09']['export']['async']['post']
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
  const mutationDefaults = getPostCrmExports202609ExportAsyncMutationOptions<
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

export function getCrmExports202609ExportAsyncTasksTaskIdStatusQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.crm.exports)['2026-09']['export']['async']['tasks']>[0]
  >,
) {
  return [
    'crm',
    '/crm/exports/2026-09/export/async/tasks/{taskId}/status',
    toValue(params),
  ] as const
}

export function getCrmExports202609ExportAsyncTasksTaskIdStatusQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.crm.exports)['2026-09']['export']['async']['tasks']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.crm.exports)['2026-09']['export']['async']['tasks']>['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getCrmExports202609ExportAsyncTasksTaskIdStatusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.exports['2026-09'].export.async
        .tasks(toValue(params))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCrmExports202609ExportAsyncTasksTaskIdStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.crm.exports)['2026-09']['export']['async']['tasks']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.crm.exports)['2026-09']['export']['async']['tasks']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.crm.exports)['2026-09']['export']['async']['tasks']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.crm.exports)['2026-09']['export']['async']['tasks']
                >['status']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.crm.exports)['2026-09']['export']['async']['tasks']
                >['status']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmExports202609ExportAsyncTasksTaskIdStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.crm.exports)['2026-09']['export']['async']['tasks']
      >['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCrmExports202609ExportAsyncTasksTaskIdStatusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.exports['2026-09'].export.async
          .tasks(toValue(params))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCrmExports202609ExportExportIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.exports)['2026-09']['export']>[0]>,
) {
  return ['crm', '/crm/exports/2026-09/export/{exportId}', toValue(params)] as const
}

export function getCrmExports202609ExportExportIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.exports)['2026-09']['export']>[0]>,
  options?: Parameters<ReturnType<(typeof client.crm.exports)['2026-09']['export']>['get']>[0],
) {
  return {
    queryKey: computed(() => getCrmExports202609ExportExportIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.exports['2026-09']
        .export(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCrmExports202609ExportExportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm.exports)['2026-09']['export']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.exports)['2026-09']['export']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.exports)['2026-09']['export']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.crm.exports)['2026-09']['export']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.crm.exports)['2026-09']['export']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmExports202609ExportExportIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.crm.exports)['2026-09']['export']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCrmExports202609ExportExportIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.exports['2026-09']
          .export(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
