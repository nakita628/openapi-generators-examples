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

export function getV2Key() {
  return ['v2'] as const
}

export function getV2KeysLookupKeyQueryKey(
  options?: Parameters<(typeof client.v2)['keys:lookupKey']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/keys:lookupKey', keyArgs] as const
}

export function getV2KeysLookupKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['keys:lookupKey']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['keys:lookupKey']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.v2)['keys:lookupKey']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['keys:lookupKey']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2KeysLookupKeyQueryKey>
  >({
    queryKey: getV2KeysLookupKeyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['keys:lookupKey'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2KeysLookupKey<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['keys:lookupKey']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['keys:lookupKey']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['keys:lookupKey']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2KeysLookupKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['keys:lookupKey']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2KeysLookupKeyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2KeysLookupKey<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['keys:lookupKey']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['keys:lookupKey']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['keys:lookupKey']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2KeysLookupKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['keys:lookupKey']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2KeysLookupKeyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2NameQueryKey(params: Parameters<typeof client.v2>[0]) {
  return ['v2', '/v2/{name}', params] as const
}

export function getV2NameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2NameQueryKey>
  >({
    queryKey: getV2NameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV2NameMutationKey() {
  return ['v2', '/v2/{name}', 'DELETE'] as const
}

export function getDeleteV2NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV2NameMutationKey() {
  return ['v2', '/v2/{name}', 'PATCH'] as const
}

export function getPatchV2NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v2>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v2>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV2NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2NameKeyStringQueryKey(params: Parameters<typeof client.v2>[0]) {
  return ['v2', '/v2/{name}/keyString', params] as const
}

export function getV2NameKeyStringQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['keyString']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['keyString']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['keyString']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['keyString']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2NameKeyStringQueryKey>
  >({
    queryKey: getV2NameKeyStringQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2(params)
        .keyString.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2NameKeyString<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['keyString']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['keyString']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['keyString']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2NameKeyStringQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['keyString']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2NameKeyStringQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2NameKeyString<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['keyString']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['keyString']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['keyString']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2NameKeyStringQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['keyString']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2NameKeyStringQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2ParentKeysQueryKey(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['keys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/{parent}/keys', params, keyArgs] as const
}

export function getV2ParentKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['keys']['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['keys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['keys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ParentKeysQueryKey>
  >({
    queryKey: getV2ParentKeysQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2(params)
        .keys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ParentKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['keys']['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ParentKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ParentKeysQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2ParentKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['keys']['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ParentKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ParentKeysQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2ParentKeysMutationKey() {
  return ['v2', '/v2/{parent}/keys', 'POST'] as const
}

export function getPostV2ParentKeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['keys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2>['keys']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2>['keys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ParentKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2(params).keys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ParentKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['keys']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2>['keys']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2>['keys']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ParentKeysMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
