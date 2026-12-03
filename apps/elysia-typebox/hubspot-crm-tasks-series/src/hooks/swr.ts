import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCrmKey() {
  return ['crm'] as const
}

export function getPostCrmTaskSeries202609Key() {
  return ['crm', '/crm/task-series/2026-09', 'POST'] as const
}

export function usePostCrmTaskSeries202609<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm)['task-series']['2026-09']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crm)['task-series']['2026-09']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.crm)['task-series']['2026-09']['post']>[0]
      options?: Parameters<(typeof client.crm)['task-series']['2026-09']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmTaskSeries202609Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.crm)['task-series']['2026-09']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.crm)['task-series']['2026-09']['post']>[0]
        options?: Parameters<(typeof client.crm)['task-series']['2026-09']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.crm)['task-series']['2026-09']['post']>[0]
            options?: Parameters<(typeof client.crm)['task-series']['2026-09']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm['task-series']['2026-09'].post(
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

export function getGetCrmTaskSeries202609TaskIdKey(
  params: Parameters<(typeof client.crm)['task-series']['2026-09']>[0],
  options?: Parameters<ReturnType<(typeof client.crm)['task-series']['2026-09']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/task-series/2026-09/{taskId}', params, keyArgs] as const
}

export function useGetCrmTaskSeries202609TaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm)['task-series']['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['task-series']['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm)['task-series']['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.crm)['task-series']['2026-09']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmTaskSeries202609TaskIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm)['task-series']['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm['task-series']
          ['2026-09'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmTaskSeries202609TaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm)['task-series']['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['task-series']['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm)['task-series']['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.crm)['task-series']['2026-09']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmTaskSeries202609TaskIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm)['task-series']['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm['task-series']
          ['2026-09'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCrmTaskSeries202609TaskIdKey() {
  return ['crm', '/crm/task-series/2026-09/{taskId}', 'DELETE'] as const
}

export function useDeleteCrmTaskSeries202609TaskId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm)['task-series']['2026-09']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['task-series']['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm)['task-series']['2026-09']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.crm)['task-series']['2026-09']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.crm)['task-series']['2026-09']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCrmTaskSeries202609TaskIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm)['task-series']['2026-09']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.crm)['task-series']['2026-09']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.crm)['task-series']['2026-09']>['delete']>[1]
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
              ReturnType<(typeof client.crm)['task-series']['2026-09']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.crm)['task-series']['2026-09']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm['task-series']
          ['2026-09'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCrmTaskSeries202609TaskIdKey() {
  return ['crm', '/crm/task-series/2026-09/{taskId}', 'PATCH'] as const
}

export function usePatchCrmTaskSeries202609TaskId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm)['task-series']['2026-09']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['task-series']['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm)['task-series']['2026-09']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.crm)['task-series']['2026-09']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.crm)['task-series']['2026-09']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCrmTaskSeries202609TaskIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm)['task-series']['2026-09']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.crm)['task-series']['2026-09']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.crm)['task-series']['2026-09']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.crm)['task-series']['2026-09']>['patch']>[0]
            options?: Parameters<
              ReturnType<(typeof client.crm)['task-series']['2026-09']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm['task-series']
          ['2026-09'](params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
