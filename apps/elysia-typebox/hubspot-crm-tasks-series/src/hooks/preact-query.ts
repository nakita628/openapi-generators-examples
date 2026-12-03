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

export function getCrmKey() {
  return ['crm'] as const
}

export function getPostCrmTaskSeries202609MutationKey() {
  return ['crm', '/crm/task-series/2026-09', 'POST'] as const
}

export function getPostCrmTaskSeries202609MutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm)['task-series']['2026-09']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm)['task-series']['2026-09']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.crm)['task-series']['2026-09']['post']>[0]
      options?: Parameters<(typeof client.crm)['task-series']['2026-09']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmTaskSeries202609MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm['task-series']['2026-09'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmTaskSeries202609<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm)['task-series']['2026-09']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.crm)['task-series']['2026-09']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.crm)['task-series']['2026-09']['post']>[0]
          options?: Parameters<(typeof client.crm)['task-series']['2026-09']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCrmTaskSeries202609MutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCrmTaskSeries202609TaskIdQueryKey(
  params: Parameters<(typeof client.crm)['task-series']['2026-09']>[0],
  options?: Parameters<ReturnType<(typeof client.crm)['task-series']['2026-09']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/task-series/2026-09/{taskId}', params, keyArgs] as const
}

export function getCrmTaskSeries202609TaskIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm)['task-series']['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm)['task-series']['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['task-series']['2026-09']>[0],
  options?: Parameters<ReturnType<(typeof client.crm)['task-series']['2026-09']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.crm)['task-series']['2026-09']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmTaskSeries202609TaskIdQueryKey>
  >({
    queryKey: getCrmTaskSeries202609TaskIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm['task-series']
        ['2026-09'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCrmTaskSeries202609TaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm)['task-series']['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm)['task-series']['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['task-series']['2026-09']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.crm)['task-series']['2026-09']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmTaskSeries202609TaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.crm)['task-series']['2026-09']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCrmTaskSeries202609TaskIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCrmTaskSeries202609TaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm)['task-series']['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm)['task-series']['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['task-series']['2026-09']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.crm)['task-series']['2026-09']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmTaskSeries202609TaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.crm)['task-series']['2026-09']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCrmTaskSeries202609TaskIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteCrmTaskSeries202609TaskIdMutationKey() {
  return ['crm', '/crm/task-series/2026-09/{taskId}', 'DELETE'] as const
}

export function getDeleteCrmTaskSeries202609TaskIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm)['task-series']['2026-09']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.crm)['task-series']['2026-09']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.crm)['task-series']['2026-09']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.crm)['task-series']['2026-09']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.crm)['task-series']['2026-09']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCrmTaskSeries202609TaskIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm['task-series']
        ['2026-09'](params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCrmTaskSeries202609TaskId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm)['task-series']['2026-09']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm)['task-series']['2026-09']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.crm)['task-series']['2026-09']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.crm)['task-series']['2026-09']>['delete']>[0]
          options?: Parameters<
            ReturnType<(typeof client.crm)['task-series']['2026-09']>['delete']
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
  const mutationDefaults = getDeleteCrmTaskSeries202609TaskIdMutationOptions<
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

export function getPatchCrmTaskSeries202609TaskIdMutationKey() {
  return ['crm', '/crm/task-series/2026-09/{taskId}', 'PATCH'] as const
}

export function getPatchCrmTaskSeries202609TaskIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm)['task-series']['2026-09']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.crm)['task-series']['2026-09']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.crm)['task-series']['2026-09']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.crm)['task-series']['2026-09']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.crm)['task-series']['2026-09']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCrmTaskSeries202609TaskIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm['task-series']
        ['2026-09'](params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCrmTaskSeries202609TaskId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm)['task-series']['2026-09']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm)['task-series']['2026-09']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.crm)['task-series']['2026-09']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.crm)['task-series']['2026-09']>['patch']>[0]
          options?: Parameters<
            ReturnType<(typeof client.crm)['task-series']['2026-09']>['patch']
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
  const mutationDefaults = getPatchCrmTaskSeries202609TaskIdMutationOptions<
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
