import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createPostCrmExports202609ExportAsync<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.exports)['2026-09']['export']['async']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCrmExports202609ExportAsyncMutationOptions<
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

export function getCrmExports202609ExportAsyncTasksTaskIdStatusQueryKey(
  params: Parameters<(typeof client.crm.exports)['2026-09']['export']['async']['tasks']>[0],
) {
  return ['crm', '/crm/exports/2026-09/export/async/tasks/{taskId}/status', params] as const
}

export function getCrmExports202609ExportAsyncTasksTaskIdStatusQueryOptions<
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
  params: Parameters<(typeof client.crm.exports)['2026-09']['export']['async']['tasks']>[0],
  options?: Parameters<
    ReturnType<(typeof client.crm.exports)['2026-09']['export']['async']['tasks']>['status']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getCrmExports202609ExportAsyncTasksTaskIdStatusQueryKey>
  >({
    queryKey: getCrmExports202609ExportAsyncTasksTaskIdStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.exports['2026-09'].export.async
        .tasks(params)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCrmExports202609ExportAsyncTasksTaskIdStatus<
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
  params: () => Parameters<(typeof client.crm.exports)['2026-09']['export']['async']['tasks']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getCrmExports202609ExportAsyncTasksTaskIdStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.crm.exports)['2026-09']['export']['async']['tasks']
      >['status']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCrmExports202609ExportAsyncTasksTaskIdStatusQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCrmExports202609ExportExportIdQueryKey(
  params: Parameters<(typeof client.crm.exports)['2026-09']['export']>[0],
) {
  return ['crm', '/crm/exports/2026-09/export/{exportId}', params] as const
}

export function getCrmExports202609ExportExportIdQueryOptions<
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
  params: Parameters<(typeof client.crm.exports)['2026-09']['export']>[0],
  options?: Parameters<ReturnType<(typeof client.crm.exports)['2026-09']['export']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.crm.exports)['2026-09']['export']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmExports202609ExportExportIdQueryKey>
  >({
    queryKey: getCrmExports202609ExportExportIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.exports['2026-09']
        .export(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCrmExports202609ExportExportId<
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
  params: () => Parameters<(typeof client.crm.exports)['2026-09']['export']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.crm.exports)['2026-09']['export']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCrmExports202609ExportExportIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.crm.exports)['2026-09']['export']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCrmExports202609ExportExportIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
