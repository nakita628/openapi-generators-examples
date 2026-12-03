import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCmsKey() {
  return ['cms'] as const
}

export function getGetCmsUrlRedirects202609Key(
  options?: Parameters<(typeof client.cms)['url-redirects']['2026-09']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/url-redirects/2026-09', keyArgs] as const
}

export function useGetCmsUrlRedirects202609<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms)['url-redirects']['2026-09']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms)['url-redirects']['2026-09']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.cms)['url-redirects']['2026-09']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsUrlRedirects202609Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.cms)['url-redirects']['2026-09']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms['url-redirects']['2026-09'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsUrlRedirects202609<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms)['url-redirects']['2026-09']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms)['url-redirects']['2026-09']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.cms)['url-redirects']['2026-09']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsUrlRedirects202609Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.cms)['url-redirects']['2026-09']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms['url-redirects']['2026-09'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCmsUrlRedirects202609Key() {
  return ['cms', '/cms/url-redirects/2026-09', 'POST'] as const
}

export function usePostCmsUrlRedirects202609<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms)['url-redirects']['2026-09']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms)['url-redirects']['2026-09']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.cms)['url-redirects']['2026-09']['post']>[0]
      options?: Parameters<(typeof client.cms)['url-redirects']['2026-09']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsUrlRedirects202609Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.cms)['url-redirects']['2026-09']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.cms)['url-redirects']['2026-09']['post']>[0]
        options?: Parameters<(typeof client.cms)['url-redirects']['2026-09']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.cms)['url-redirects']['2026-09']['post']>[0]
            options?: Parameters<(typeof client.cms)['url-redirects']['2026-09']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.cms['url-redirects']['2026-09'].post(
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

export function getGetCmsUrlRedirects202609UrlMappingsKey() {
  return ['cms', '/cms/url-redirects/2026-09/url-mappings'] as const
}

export function useGetCmsUrlRedirects202609UrlMappings<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsUrlRedirects202609UrlMappingsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.cms['url-redirects']['2026-09']['url-mappings'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsUrlRedirects202609UrlMappings<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsUrlRedirects202609UrlMappingsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.cms['url-redirects']['2026-09']['url-mappings'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCmsUrlRedirects202609UrlMappingsKey() {
  return ['cms', '/cms/url-redirects/2026-09/url-mappings', 'POST'] as const
}

export function usePostCmsUrlRedirects202609UrlMappings<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']['post']>[0]
      options?: Parameters<
        (typeof client.cms)['url-redirects']['2026-09']['url-mappings']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsUrlRedirects202609UrlMappingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']['post']>[0]
        options?: Parameters<
          (typeof client.cms)['url-redirects']['2026-09']['url-mappings']['post']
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
              (typeof client.cms)['url-redirects']['2026-09']['url-mappings']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms)['url-redirects']['2026-09']['url-mappings']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms['url-redirects']['2026-09']['url-mappings'].post(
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

export function getGetCmsUrlRedirects202609UrlMappingsIdKey(
  params: Parameters<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>[0],
) {
  return ['cms', '/cms/url-redirects/2026-09/url-mappings/{id}', params] as const
}

export function useGetCmsUrlRedirects202609UrlMappingsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsUrlRedirects202609UrlMappingsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms['url-redirects']['2026-09']
          ['url-mappings'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsUrlRedirects202609UrlMappingsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsUrlRedirects202609UrlMappingsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms['url-redirects']['2026-09']
          ['url-mappings'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCmsUrlRedirects202609UrlMappingsIdKey() {
  return ['cms', '/cms/url-redirects/2026-09/url-mappings/{id}', 'DELETE'] as const
}

export function useDeleteCmsUrlRedirects202609UrlMappingsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCmsUrlRedirects202609UrlMappingsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>['delete']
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
              ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms['url-redirects']['2026-09']
          ['url-mappings'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCmsUrlRedirects202609UrlRedirectIdKey(
  params: Parameters<(typeof client.cms)['url-redirects']['2026-09']>[0],
) {
  return ['cms', '/cms/url-redirects/2026-09/{urlRedirectId}', params] as const
}

export function useGetCmsUrlRedirects202609UrlRedirectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms)['url-redirects']['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsUrlRedirects202609UrlRedirectIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms['url-redirects']
          ['2026-09'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsUrlRedirects202609UrlRedirectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms)['url-redirects']['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsUrlRedirects202609UrlRedirectIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms['url-redirects']
          ['2026-09'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCmsUrlRedirects202609UrlRedirectIdKey() {
  return ['cms', '/cms/url-redirects/2026-09/{urlRedirectId}', 'DELETE'] as const
}

export function useDeleteCmsUrlRedirects202609UrlRedirectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms)['url-redirects']['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCmsUrlRedirects202609UrlRedirectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['delete']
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
              ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms['url-redirects']
          ['2026-09'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCmsUrlRedirects202609UrlRedirectIdKey() {
  return ['cms', '/cms/url-redirects/2026-09/{urlRedirectId}', 'PATCH'] as const
}

export function usePatchCmsUrlRedirects202609UrlRedirectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms)['url-redirects']['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['patch']>[0]
        options?: Parameters<
          ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCmsUrlRedirects202609UrlRedirectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['patch']>[0]
        options?: Parameters<
          ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['patch']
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
              ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms['url-redirects']
          ['2026-09'](params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
