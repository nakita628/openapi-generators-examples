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

export function createPostCrmTaskSeries202609<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm)['task-series']['2026-09']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCrmTaskSeries202609MutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createCrmTaskSeries202609TaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm)['task-series']['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm)['task-series']['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.crm)['task-series']['2026-09']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.crm)['task-series']['2026-09']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCrmTaskSeries202609TaskIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.crm)['task-series']['2026-09']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCrmTaskSeries202609TaskIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDeleteCrmTaskSeries202609TaskId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm)['task-series']['2026-09']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.crm)['task-series']['2026-09']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.crm)['task-series']['2026-09']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.crm)['task-series']['2026-09']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.crm)['task-series']['2026-09']>['delete']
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
    const mutationDefaults = getDeleteCrmTaskSeries202609TaskIdMutationOptions<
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

export function createPatchCrmTaskSeries202609TaskId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm)['task-series']['2026-09']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.crm)['task-series']['2026-09']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchCrmTaskSeries202609TaskIdMutationOptions<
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
