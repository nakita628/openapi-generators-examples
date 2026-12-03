import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getUrlMappingsKey() {
  return ['url-mappings'] as const
}

export function getGetUrlMappings202609UrlMappingsKey() {
  return ['url-mappings', '/url-mappings/2026-09/url-mappings'] as const
}

export function useGetUrlMappings202609UrlMappings<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['url-mappings']['2026-09']['url-mappings']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUrlMappings202609UrlMappingsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['url-mappings']['2026-09']['url-mappings'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUrlMappings202609UrlMappings<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['url-mappings']['2026-09']['url-mappings']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUrlMappings202609UrlMappingsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['url-mappings']['2026-09']['url-mappings'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUrlMappings202609UrlMappingsKey() {
  return ['url-mappings', '/url-mappings/2026-09/url-mappings', 'POST'] as const
}

export function usePostUrlMappings202609UrlMappings<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['url-mappings']['2026-09']['url-mappings']['post']>[0]
      options?: Parameters<(typeof client)['url-mappings']['2026-09']['url-mappings']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUrlMappings202609UrlMappingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['url-mappings']['2026-09']['url-mappings']['post']>[0]
        options?: Parameters<(typeof client)['url-mappings']['2026-09']['url-mappings']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['url-mappings']['2026-09']['url-mappings']['post']>[0]
            options?: Parameters<
              (typeof client)['url-mappings']['2026-09']['url-mappings']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['url-mappings']['2026-09']['url-mappings'].post(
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

export function getGetUrlMappings202609UrlMappingsIdKey(
  params: Parameters<(typeof client)['url-mappings']['2026-09']['url-mappings']>[0],
) {
  return ['url-mappings', '/url-mappings/2026-09/url-mappings/{id}', params] as const
}

export function useGetUrlMappings202609UrlMappingsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['url-mappings']['2026-09']['url-mappings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUrlMappings202609UrlMappingsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['url-mappings']['2026-09']
          ['url-mappings'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUrlMappings202609UrlMappingsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['url-mappings']['2026-09']['url-mappings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUrlMappings202609UrlMappingsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['url-mappings']['2026-09']
          ['url-mappings'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteUrlMappings202609UrlMappingsIdKey() {
  return ['url-mappings', '/url-mappings/2026-09/url-mappings/{id}', 'DELETE'] as const
}

export function useDeleteUrlMappings202609UrlMappingsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['url-mappings']['2026-09']['url-mappings']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUrlMappings202609UrlMappingsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']>['delete']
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
              ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['url-mappings']['2026-09']
          ['url-mappings'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
