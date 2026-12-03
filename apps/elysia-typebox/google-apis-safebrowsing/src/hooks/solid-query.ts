import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getV4Key() {
  return ['v4'] as const
}

export function getV4EncodedFullHashesEncodedRequestQueryKey(
  params: Parameters<typeof client.v4.encodedFullHashes>[0],
  options?: Parameters<ReturnType<typeof client.v4.encodedFullHashes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/encodedFullHashes/{encodedRequest}', params, keyArgs] as const
}

export function getV4EncodedFullHashesEncodedRequestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.encodedFullHashes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.encodedFullHashes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.encodedFullHashes>[0],
  options?: Parameters<ReturnType<typeof client.v4.encodedFullHashes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.encodedFullHashes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4EncodedFullHashesEncodedRequestQueryKey>
  >({
    queryKey: getV4EncodedFullHashesEncodedRequestQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4
        .encodedFullHashes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV4EncodedFullHashesEncodedRequest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.encodedFullHashes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.encodedFullHashes>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v4.encodedFullHashes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v4.encodedFullHashes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV4EncodedFullHashesEncodedRequestQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.encodedFullHashes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV4EncodedFullHashesEncodedRequestQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV4EncodedUpdatesEncodedRequestQueryKey(
  params: Parameters<typeof client.v4.encodedUpdates>[0],
  options?: Parameters<ReturnType<typeof client.v4.encodedUpdates>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/encodedUpdates/{encodedRequest}', params, keyArgs] as const
}

export function getV4EncodedUpdatesEncodedRequestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.encodedUpdates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.encodedUpdates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.encodedUpdates>[0],
  options?: Parameters<ReturnType<typeof client.v4.encodedUpdates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.encodedUpdates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4EncodedUpdatesEncodedRequestQueryKey>
  >({
    queryKey: getV4EncodedUpdatesEncodedRequestQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4
        .encodedUpdates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV4EncodedUpdatesEncodedRequest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.encodedUpdates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.encodedUpdates>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v4.encodedUpdates>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v4.encodedUpdates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV4EncodedUpdatesEncodedRequestQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.encodedUpdates>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV4EncodedUpdatesEncodedRequestQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostV4FullHashesFindMutationKey() {
  return ['v4', '/v4/fullHashes:find', 'POST'] as const
}

export function getPostV4FullHashesFindMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v4)['fullHashes:find']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v4)['fullHashes:find']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v4)['fullHashes:find']['post']>[0]
      options?: Parameters<(typeof client.v4)['fullHashes:find']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4FullHashesFindMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4['fullHashes:find'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV4FullHashesFind<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v4)['fullHashes:find']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v4)['fullHashes:find']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v4)['fullHashes:find']['post']>[0]
            options?: Parameters<(typeof client.v4)['fullHashes:find']['post']>[1]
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
    const mutationDefaults = getPostV4FullHashesFindMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV4ThreatHitsMutationKey() {
  return ['v4', '/v4/threatHits', 'POST'] as const
}

export function getPostV4ThreatHitsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.threatHits.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v4.threatHits.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v4.threatHits.post>[0]
      options?: Parameters<typeof client.v4.threatHits.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4ThreatHitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.threatHits.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV4ThreatHits<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.threatHits.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v4.threatHits.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v4.threatHits.post>[0]
            options?: Parameters<typeof client.v4.threatHits.post>[1]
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
    const mutationDefaults = getPostV4ThreatHitsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV4ThreatListUpdatesFetchMutationKey() {
  return ['v4', '/v4/threatListUpdates:fetch', 'POST'] as const
}

export function getPostV4ThreatListUpdatesFetchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v4)['threatListUpdates:fetch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v4)['threatListUpdates:fetch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v4)['threatListUpdates:fetch']['post']>[0]
      options?: Parameters<(typeof client.v4)['threatListUpdates:fetch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4ThreatListUpdatesFetchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4['threatListUpdates:fetch'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV4ThreatListUpdatesFetch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v4)['threatListUpdates:fetch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v4)['threatListUpdates:fetch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v4)['threatListUpdates:fetch']['post']>[0]
            options?: Parameters<(typeof client.v4)['threatListUpdates:fetch']['post']>[1]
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
    const mutationDefaults = getPostV4ThreatListUpdatesFetchMutationOptions<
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

export function getV4ThreatListsQueryKey() {
  return ['v4', '/v4/threatLists'] as const
}

export function getV4ThreatListsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v4.threatLists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.threatLists.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.threatLists.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v4.threatLists.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV4ThreatListsQueryKey>
  >({
    queryKey: getV4ThreatListsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.threatLists.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV4ThreatLists<
  TData = Extract<Awaited<ReturnType<typeof client.v4.threatLists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.threatLists.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v4.threatLists.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV4ThreatListsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.threatLists.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV4ThreatListsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostV4ThreatMatchesFindMutationKey() {
  return ['v4', '/v4/threatMatches:find', 'POST'] as const
}

export function getPostV4ThreatMatchesFindMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v4)['threatMatches:find']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v4)['threatMatches:find']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v4)['threatMatches:find']['post']>[0]
      options?: Parameters<(typeof client.v4)['threatMatches:find']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4ThreatMatchesFindMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4['threatMatches:find'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV4ThreatMatchesFind<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v4)['threatMatches:find']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v4)['threatMatches:find']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v4)['threatMatches:find']['post']>[0]
            options?: Parameters<(typeof client.v4)['threatMatches:find']['post']>[1]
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
    const mutationDefaults = getPostV4ThreatMatchesFindMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
