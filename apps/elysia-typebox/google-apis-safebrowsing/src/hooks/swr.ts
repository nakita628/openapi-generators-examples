import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV4Key() {
  return ['v4'] as const
}

export function getGetV4EncodedFullHashesEncodedRequestKey(
  params: Parameters<typeof client.v4.encodedFullHashes>[0],
  options?: Parameters<ReturnType<typeof client.v4.encodedFullHashes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/encodedFullHashes/{encodedRequest}', params, keyArgs] as const
}

export function useGetV4EncodedFullHashesEncodedRequest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.encodedFullHashes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.encodedFullHashes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.encodedFullHashes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.encodedFullHashes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4EncodedFullHashesEncodedRequestKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.encodedFullHashes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.encodedFullHashes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4EncodedFullHashesEncodedRequest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.encodedFullHashes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.encodedFullHashes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.encodedFullHashes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.encodedFullHashes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4EncodedFullHashesEncodedRequestKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.encodedFullHashes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.encodedFullHashes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4EncodedUpdatesEncodedRequestKey(
  params: Parameters<typeof client.v4.encodedUpdates>[0],
  options?: Parameters<ReturnType<typeof client.v4.encodedUpdates>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/encodedUpdates/{encodedRequest}', params, keyArgs] as const
}

export function useGetV4EncodedUpdatesEncodedRequest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.encodedUpdates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.encodedUpdates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.encodedUpdates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.encodedUpdates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4EncodedUpdatesEncodedRequestKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.encodedUpdates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.encodedUpdates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4EncodedUpdatesEncodedRequest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.encodedUpdates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.encodedUpdates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.encodedUpdates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.encodedUpdates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4EncodedUpdatesEncodedRequestKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.encodedUpdates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.encodedUpdates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV4FullHashesFindKey() {
  return ['v4', '/v4/fullHashes:find', 'POST'] as const
}

export function usePostV4FullHashesFind<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v4)['fullHashes:find']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v4)['fullHashes:find']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v4)['fullHashes:find']['post']>[0]
      options?: Parameters<(typeof client.v4)['fullHashes:find']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4FullHashesFindKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v4)['fullHashes:find']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v4)['fullHashes:find']['post']>[0]
        options?: Parameters<(typeof client.v4)['fullHashes:find']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v4)['fullHashes:find']['post']>[0]
            options?: Parameters<(typeof client.v4)['fullHashes:find']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4['fullHashes:find'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV4ThreatHitsKey() {
  return ['v4', '/v4/threatHits', 'POST'] as const
}

export function usePostV4ThreatHits<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.threatHits.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.threatHits.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.threatHits.post>[0]
      options?: Parameters<typeof client.v4.threatHits.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4ThreatHitsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v4.threatHits.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.threatHits.post>[0]
        options?: Parameters<typeof client.v4.threatHits.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.threatHits.post>[0]
            options?: Parameters<typeof client.v4.threatHits.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.threatHits.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV4ThreatListUpdatesFetchKey() {
  return ['v4', '/v4/threatListUpdates:fetch', 'POST'] as const
}

export function usePostV4ThreatListUpdatesFetch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v4)['threatListUpdates:fetch']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v4)['threatListUpdates:fetch']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v4)['threatListUpdates:fetch']['post']>[0]
      options?: Parameters<(typeof client.v4)['threatListUpdates:fetch']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4ThreatListUpdatesFetchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v4)['threatListUpdates:fetch']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v4)['threatListUpdates:fetch']['post']>[0]
        options?: Parameters<(typeof client.v4)['threatListUpdates:fetch']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v4)['threatListUpdates:fetch']['post']>[0]
            options?: Parameters<(typeof client.v4)['threatListUpdates:fetch']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4['threatListUpdates:fetch'].post(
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

export function getGetV4ThreatListsKey() {
  return ['v4', '/v4/threatLists'] as const
}

export function useGetV4ThreatLists<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.threatLists.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.threatLists.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.threatLists.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV4ThreatListsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v4.threatLists.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.threatLists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4ThreatLists<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.threatLists.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.threatLists.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.threatLists.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV4ThreatListsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v4.threatLists.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.threatLists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV4ThreatMatchesFindKey() {
  return ['v4', '/v4/threatMatches:find', 'POST'] as const
}

export function usePostV4ThreatMatchesFind<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v4)['threatMatches:find']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v4)['threatMatches:find']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v4)['threatMatches:find']['post']>[0]
      options?: Parameters<(typeof client.v4)['threatMatches:find']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4ThreatMatchesFindKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v4)['threatMatches:find']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v4)['threatMatches:find']['post']>[0]
        options?: Parameters<(typeof client.v4)['threatMatches:find']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v4)['threatMatches:find']['post']>[0]
            options?: Parameters<(typeof client.v4)['threatMatches:find']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4['threatMatches:find'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
