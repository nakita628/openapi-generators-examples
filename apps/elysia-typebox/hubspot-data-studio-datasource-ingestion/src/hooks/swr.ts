import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getDataStudioKey() {
  return ['data-studio'] as const
}

export function getPostDataStudioDataSource202609Key() {
  return ['data-studio', '/data-studio/data-source/2026-09', 'POST'] as const
}

export function usePostDataStudioDataSource202609<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-studio']['data-source']['2026-09']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['data-studio']['data-source']['2026-09']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['data-studio']['data-source']['2026-09']['post']>[0]
      options?: Parameters<(typeof client)['data-studio']['data-source']['2026-09']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDataStudioDataSource202609Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['data-studio']['data-source']['2026-09']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['data-studio']['data-source']['2026-09']['post']>[0]
        options?: Parameters<(typeof client)['data-studio']['data-source']['2026-09']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['data-studio']['data-source']['2026-09']['post']>[0]
            options?: Parameters<
              (typeof client)['data-studio']['data-source']['2026-09']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-studio']['data-source']['2026-09'].post(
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

export function getGetDataStudioDataSource202609DatasourceIdKey(
  params: Parameters<(typeof client)['data-studio']['data-source']['2026-09']>[0],
) {
  return ['data-studio', '/data-studio/data-source/2026-09/{datasourceId}', params] as const
}

export function useGetDataStudioDataSource202609DatasourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-studio']['data-source']['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataStudioDataSource202609DatasourceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-studio']['data-source']
          ['2026-09'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataStudioDataSource202609DatasourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-studio']['data-source']['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataStudioDataSource202609DatasourceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-studio']['data-source']
          ['2026-09'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDataStudioDataSource202609DatasourceIdKey() {
  return ['data-studio', '/data-studio/data-source/2026-09/{datasourceId}', 'PUT'] as const
}

export function usePutDataStudioDataSource202609DatasourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-studio']['data-source']['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDataStudioDataSource202609DatasourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['put']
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
            body: Parameters<
              ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-studio']['data-source']
          ['2026-09'](params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDataStudioDataSource202609DatasourceIdKey() {
  return ['data-studio', '/data-studio/data-source/2026-09/{datasourceId}', 'DELETE'] as const
}

export function useDeleteDataStudioDataSource202609DatasourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-studio']['data-source']['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDataStudioDataSource202609DatasourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['delete']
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
              ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-studio']['data-source']
          ['2026-09'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
