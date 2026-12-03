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

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1AllowlistPrivateMutationKey() {
  return ['v1', '/v1/allowlist/private', 'POST'] as const
}

export function getPostV1AllowlistPrivateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.allowlist.private.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.allowlist.private.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.allowlist.private.post>[0]
      options?: Parameters<typeof client.v1.allowlist.private.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AllowlistPrivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.allowlist.private.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AllowlistPrivate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.allowlist.private.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.allowlist.private.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.allowlist.private.post>[0]
          options?: Parameters<typeof client.v1.allowlist.private.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AllowlistPrivateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AllowlistPrivateAllQueryKey() {
  return ['v1', '/v1/allowlist/private/all'] as const
}

export function getV1AllowlistPrivateAllQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.allowlist.private.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.allowlist.private.all.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.allowlist.private.all.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.allowlist.private.all.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AllowlistPrivateAllQueryKey>
  >({
    queryKey: getV1AllowlistPrivateAllQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.allowlist.private.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AllowlistPrivateAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.allowlist.private.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.allowlist.private.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.allowlist.private.all.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AllowlistPrivateAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.allowlist.private.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AllowlistPrivateAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AllowlistPrivateAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.allowlist.private.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.allowlist.private.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.allowlist.private.all.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AllowlistPrivateAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.allowlist.private.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AllowlistPrivateAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1AllowlistPrivateAllResourceTypeQueryKey(
  params: Parameters<typeof client.v1.allowlist.private.all>[0],
) {
  return ['v1', '/v1/allowlist/private/all/{resource_type}', params] as const
}

export function getV1AllowlistPrivateAllResourceTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private.all>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private.all>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.allowlist.private.all>[0],
  options?: Parameters<ReturnType<typeof client.v1.allowlist.private.all>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private.all>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AllowlistPrivateAllResourceTypeQueryKey>
  >({
    queryKey: getV1AllowlistPrivateAllResourceTypeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.allowlist.private
        .all(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AllowlistPrivateAllResourceType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private.all>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private.all>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.allowlist.private.all>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private.all>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AllowlistPrivateAllResourceTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.allowlist.private.all>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AllowlistPrivateAllResourceTypeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AllowlistPrivateAllResourceType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private.all>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private.all>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.allowlist.private.all>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private.all>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AllowlistPrivateAllResourceTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.allowlist.private.all>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AllowlistPrivateAllResourceTypeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AllowlistPrivateIpAddressQueryKey(
  params: Parameters<typeof client.v1.allowlist.private.ip>[0],
) {
  return ['v1', '/v1/allowlist/private/ip/{address}', params] as const
}

export function getV1AllowlistPrivateIpAddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private.ip>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.allowlist.private.ip>[0],
  options?: Parameters<ReturnType<typeof client.v1.allowlist.private.ip>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private.ip>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AllowlistPrivateIpAddressQueryKey>
  >({
    queryKey: getV1AllowlistPrivateIpAddressQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.allowlist.private
        .ip(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AllowlistPrivateIpAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private.ip>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.allowlist.private.ip>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private.ip>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AllowlistPrivateIpAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.allowlist.private.ip>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AllowlistPrivateIpAddressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AllowlistPrivateIpAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private.ip>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.allowlist.private.ip>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private.ip>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AllowlistPrivateIpAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.allowlist.private.ip>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AllowlistPrivateIpAddressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AllowlistPrivateAllowlistIdQueryKey(
  params: Parameters<typeof client.v1.allowlist.private>[0],
) {
  return ['v1', '/v1/allowlist/private/{allowlist_id}', params] as const
}

export function getV1AllowlistPrivateAllowlistIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.allowlist.private>[0],
  options?: Parameters<ReturnType<typeof client.v1.allowlist.private>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AllowlistPrivateAllowlistIdQueryKey>
  >({
    queryKey: getV1AllowlistPrivateAllowlistIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.allowlist
        .private(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AllowlistPrivateAllowlistId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.allowlist.private>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AllowlistPrivateAllowlistIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.allowlist.private>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AllowlistPrivateAllowlistIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AllowlistPrivateAllowlistId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.allowlist.private>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AllowlistPrivateAllowlistIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.allowlist.private>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AllowlistPrivateAllowlistIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1AllowlistPrivateAllowlistIdMutationKey() {
  return ['v1', '/v1/allowlist/private/{allowlist_id}', 'PUT'] as const
}

export function getPutV1AllowlistPrivateAllowlistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.allowlist.private>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.allowlist.private>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.allowlist.private>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AllowlistPrivateAllowlistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.allowlist.private(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1AllowlistPrivateAllowlistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.allowlist.private>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.allowlist.private>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.allowlist.private>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1AllowlistPrivateAllowlistIdMutationOptions<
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

export function getDeleteV1AllowlistPrivateAllowlistIdMutationKey() {
  return ['v1', '/v1/allowlist/private/{allowlist_id}', 'DELETE'] as const
}

export function getDeleteV1AllowlistPrivateAllowlistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.allowlist.private>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.allowlist.private>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.allowlist.private>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AllowlistPrivateAllowlistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.allowlist.private(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AllowlistPrivateAllowlistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.allowlist.private>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.allowlist.private>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.allowlist.private>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1AllowlistPrivateAllowlistIdMutationOptions<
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

export function getV1AllowlistPrivateAllowlistIdContentQueryKey(
  params: Parameters<typeof client.v1.allowlist.private>[0],
) {
  return ['v1', '/v1/allowlist/private/{allowlist_id}/content', params] as const
}

export function getV1AllowlistPrivateAllowlistIdContentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.allowlist.private>[0],
  options?: Parameters<ReturnType<typeof client.v1.allowlist.private>['content']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['content']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AllowlistPrivateAllowlistIdContentQueryKey>
  >({
    queryKey: getV1AllowlistPrivateAllowlistIdContentQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.allowlist
        .private(params)
        .content.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AllowlistPrivateAllowlistIdContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.allowlist.private>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['content']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AllowlistPrivateAllowlistIdContentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.allowlist.private>['content']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AllowlistPrivateAllowlistIdContentQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AllowlistPrivateAllowlistIdContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.allowlist.private>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['content']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AllowlistPrivateAllowlistIdContentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.allowlist.private>['content']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AllowlistPrivateAllowlistIdContentQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1AllowlistPrivateAllowlistIdContentMutationKey() {
  return ['v1', '/v1/allowlist/private/{allowlist_id}/content', 'PUT'] as const
}

export function getPutV1AllowlistPrivateAllowlistIdContentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['content']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.allowlist.private>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['content']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.allowlist.private>['content']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.allowlist.private>['content']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AllowlistPrivateAllowlistIdContentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.allowlist.private(params).content.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1AllowlistPrivateAllowlistIdContent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['content']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.allowlist.private>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['content']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.allowlist.private>['content']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.allowlist.private>['content']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1AllowlistPrivateAllowlistIdContentMutationOptions<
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

export function getDeleteV1AllowlistPrivateAllowlistIdContentMutationKey() {
  return ['v1', '/v1/allowlist/private/{allowlist_id}/content', 'DELETE'] as const
}

export function getDeleteV1AllowlistPrivateAllowlistIdContentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.allowlist.private>['content']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.allowlist.private>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['content']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.allowlist.private>['content']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.allowlist.private>['content']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AllowlistPrivateAllowlistIdContentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.allowlist
        .private(params)
        .content.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AllowlistPrivateAllowlistIdContent<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.allowlist.private>['content']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.allowlist.private>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['content']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.allowlist.private>['content']['delete']>[0]
          options?: Parameters<
            ReturnType<typeof client.v1.allowlist.private>['content']['delete']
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
  const mutationDefaults = getDeleteV1AllowlistPrivateAllowlistIdContentMutationOptions<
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

export function getPutV1AllowlistPrivateAllowlistIdOriginMutationKey() {
  return ['v1', '/v1/allowlist/private/{allowlist_id}/origin', 'PUT'] as const
}

export function getPutV1AllowlistPrivateAllowlistIdOriginMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['origin']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.allowlist.private>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['origin']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.allowlist.private>['origin']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.allowlist.private>['origin']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AllowlistPrivateAllowlistIdOriginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.allowlist.private(params).origin.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1AllowlistPrivateAllowlistIdOrigin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['origin']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.allowlist.private>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['origin']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.allowlist.private>['origin']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.allowlist.private>['origin']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1AllowlistPrivateAllowlistIdOriginMutationOptions<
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

export function getV1AllowlistPublicAllQueryKey() {
  return ['v1', '/v1/allowlist/public/all'] as const
}

export function getV1AllowlistPublicAllQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.allowlist.public.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.allowlist.public.all.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.allowlist.public.all.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.allowlist.public.all.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AllowlistPublicAllQueryKey>
  >({
    queryKey: getV1AllowlistPublicAllQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.allowlist.public.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AllowlistPublicAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.allowlist.public.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.allowlist.public.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.allowlist.public.all.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AllowlistPublicAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.allowlist.public.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AllowlistPublicAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AllowlistPublicAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.allowlist.public.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.allowlist.public.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.allowlist.public.all.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AllowlistPublicAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.allowlist.public.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AllowlistPublicAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1AllowlistPublicAllResourceTypeQueryKey(
  params: Parameters<typeof client.v1.allowlist.public.all>[0],
) {
  return ['v1', '/v1/allowlist/public/all/{resource_type}', params] as const
}

export function getV1AllowlistPublicAllResourceTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public.all>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public.all>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.allowlist.public.all>[0],
  options?: Parameters<ReturnType<typeof client.v1.allowlist.public.all>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public.all>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AllowlistPublicAllResourceTypeQueryKey>
  >({
    queryKey: getV1AllowlistPublicAllResourceTypeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.allowlist.public
        .all(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AllowlistPublicAllResourceType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public.all>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public.all>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.allowlist.public.all>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public.all>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AllowlistPublicAllResourceTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.allowlist.public.all>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AllowlistPublicAllResourceTypeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AllowlistPublicAllResourceType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public.all>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public.all>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.allowlist.public.all>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public.all>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AllowlistPublicAllResourceTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.allowlist.public.all>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AllowlistPublicAllResourceTypeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AllowlistPublicIpAddressQueryKey(
  params: Parameters<typeof client.v1.allowlist.public.ip>[0],
) {
  return ['v1', '/v1/allowlist/public/ip/{address}', params] as const
}

export function getV1AllowlistPublicIpAddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public.ip>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.allowlist.public.ip>[0],
  options?: Parameters<ReturnType<typeof client.v1.allowlist.public.ip>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public.ip>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AllowlistPublicIpAddressQueryKey>
  >({
    queryKey: getV1AllowlistPublicIpAddressQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.allowlist.public
        .ip(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AllowlistPublicIpAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public.ip>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.allowlist.public.ip>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public.ip>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AllowlistPublicIpAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.allowlist.public.ip>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AllowlistPublicIpAddressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AllowlistPublicIpAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public.ip>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.allowlist.public.ip>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public.ip>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AllowlistPublicIpAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.allowlist.public.ip>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AllowlistPublicIpAddressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AllowlistPublicOwnedQueryKey() {
  return ['v1', '/v1/allowlist/public/owned'] as const
}

export function getV1AllowlistPublicOwnedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.allowlist.public.owned.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.allowlist.public.owned.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.allowlist.public.owned.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.allowlist.public.owned.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AllowlistPublicOwnedQueryKey>
  >({
    queryKey: getV1AllowlistPublicOwnedQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.allowlist.public.owned.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AllowlistPublicOwned<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.allowlist.public.owned.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.allowlist.public.owned.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.allowlist.public.owned.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AllowlistPublicOwnedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.allowlist.public.owned.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AllowlistPublicOwnedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AllowlistPublicOwned<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.allowlist.public.owned.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.allowlist.public.owned.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.allowlist.public.owned.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AllowlistPublicOwnedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.allowlist.public.owned.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AllowlistPublicOwnedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1AllowlistPublicOwnedResourceTypeQueryKey(
  params: Parameters<typeof client.v1.allowlist.public.owned>[0],
) {
  return ['v1', '/v1/allowlist/public/owned/{resource_type}', params] as const
}

export function getV1AllowlistPublicOwnedResourceTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public.owned>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public.owned>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.allowlist.public.owned>[0],
  options?: Parameters<ReturnType<typeof client.v1.allowlist.public.owned>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public.owned>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AllowlistPublicOwnedResourceTypeQueryKey>
  >({
    queryKey: getV1AllowlistPublicOwnedResourceTypeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.allowlist.public
        .owned(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AllowlistPublicOwnedResourceType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public.owned>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public.owned>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.allowlist.public.owned>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public.owned>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AllowlistPublicOwnedResourceTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.allowlist.public.owned>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AllowlistPublicOwnedResourceTypeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AllowlistPublicOwnedResourceType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public.owned>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public.owned>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.allowlist.public.owned>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public.owned>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AllowlistPublicOwnedResourceTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.allowlist.public.owned>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AllowlistPublicOwnedResourceTypeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AllowlistPublicAllowlistIdQueryKey(
  params: Parameters<typeof client.v1.allowlist.public>[0],
) {
  return ['v1', '/v1/allowlist/public/{allowlist_id}', params] as const
}

export function getV1AllowlistPublicAllowlistIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.allowlist.public>[0],
  options?: Parameters<ReturnType<typeof client.v1.allowlist.public>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AllowlistPublicAllowlistIdQueryKey>
  >({
    queryKey: getV1AllowlistPublicAllowlistIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.allowlist
        .public(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AllowlistPublicAllowlistId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.allowlist.public>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AllowlistPublicAllowlistIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.allowlist.public>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AllowlistPublicAllowlistIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AllowlistPublicAllowlistId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.allowlist.public>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AllowlistPublicAllowlistIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.allowlist.public>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AllowlistPublicAllowlistIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1AllowlistPublicAllowlistIdMutationKey() {
  return ['v1', '/v1/allowlist/public/{allowlist_id}', 'PUT'] as const
}

export function getPutV1AllowlistPublicAllowlistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.allowlist.public>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.allowlist.public>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.allowlist.public>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AllowlistPublicAllowlistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.allowlist.public(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1AllowlistPublicAllowlistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.allowlist.public>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.allowlist.public>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.allowlist.public>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1AllowlistPublicAllowlistIdMutationOptions<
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

export function getDeleteV1AllowlistPublicAllowlistIdMutationKey() {
  return ['v1', '/v1/allowlist/public/{allowlist_id}', 'DELETE'] as const
}

export function getDeleteV1AllowlistPublicAllowlistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.allowlist.public>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.allowlist.public>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.allowlist.public>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AllowlistPublicAllowlistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.allowlist.public(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AllowlistPublicAllowlistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.allowlist.public>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.allowlist.public>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.allowlist.public>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1AllowlistPublicAllowlistIdMutationOptions<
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

export function getPutV1AllowlistPublicAllowlistIdOriginMutationKey() {
  return ['v1', '/v1/allowlist/public/{allowlist_id}/origin', 'PUT'] as const
}

export function getPutV1AllowlistPublicAllowlistIdOriginMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public>['origin']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.allowlist.public>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public>['origin']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.allowlist.public>['origin']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.allowlist.public>['origin']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AllowlistPublicAllowlistIdOriginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.allowlist.public(params).origin.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1AllowlistPublicAllowlistIdOrigin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public>['origin']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.allowlist.public>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public>['origin']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.allowlist.public>['origin']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.allowlist.public>['origin']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1AllowlistPublicAllowlistIdOriginMutationOptions<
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

export function getV1AsnIpIpAddressQueryKey(params: Parameters<typeof client.v1.asn.ip>[0]) {
  return ['v1', '/v1/asn/ip/{ip_address}', params] as const
}

export function getV1AsnIpIpAddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.asn.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.asn.ip>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.asn.ip>[0],
  options?: Parameters<ReturnType<typeof client.v1.asn.ip>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.asn.ip>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AsnIpIpAddressQueryKey>
  >({
    queryKey: getV1AsnIpIpAddressQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.asn
        .ip(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AsnIpIpAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.asn.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.asn.ip>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.asn.ip>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.asn.ip>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AsnIpIpAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.asn.ip>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AsnIpIpAddressQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AsnIpIpAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.asn.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.asn.ip>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.asn.ip>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.asn.ip>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AsnIpIpAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.asn.ip>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AsnIpIpAddressQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1AsnPrefixMutationKey() {
  return ['v1', '/v1/asn/prefix', 'POST'] as const
}

export function getPostV1AsnPrefixMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.asn.prefix.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.asn.prefix.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.asn.prefix.post>[0]
      options?: Parameters<typeof client.v1.asn.prefix.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AsnPrefixMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.asn.prefix.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AsnPrefix<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.asn.prefix.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.asn.prefix.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.asn.prefix.post>[0]
          options?: Parameters<typeof client.v1.asn.prefix.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AsnPrefixMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AsnRegistryAllQueryKey() {
  return ['v1', '/v1/asn/registry/all'] as const
}

export function getV1AsnRegistryAllQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.asn.registry.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.asn.registry.all.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.asn.registry.all.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.asn.registry.all.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1AsnRegistryAllQueryKey>
  >({
    queryKey: getV1AsnRegistryAllQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.asn.registry.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AsnRegistryAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.asn.registry.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.asn.registry.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.asn.registry.all.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AsnRegistryAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.asn.registry.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AsnRegistryAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AsnRegistryAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.asn.registry.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.asn.registry.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.asn.registry.all.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AsnRegistryAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.asn.registry.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AsnRegistryAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1AsnRegistryCodeQueryKey(params: Parameters<typeof client.v1.asn.registry>[0]) {
  return ['v1', '/v1/asn/registry/{code}', params] as const
}

export function getV1AsnRegistryCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.asn.registry>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.asn.registry>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.asn.registry>[0],
  options?: Parameters<ReturnType<typeof client.v1.asn.registry>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.asn.registry>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AsnRegistryCodeQueryKey>
  >({
    queryKey: getV1AsnRegistryCodeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.asn
        .registry(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AsnRegistryCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.asn.registry>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.asn.registry>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.asn.registry>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.asn.registry>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AsnRegistryCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.asn.registry>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AsnRegistryCodeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AsnRegistryCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.asn.registry>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.asn.registry>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.asn.registry>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.asn.registry>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AsnRegistryCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.asn.registry>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AsnRegistryCodeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1AsnStatusAllQueryKey() {
  return ['v1', '/v1/asn/status/all'] as const
}

export function getV1AsnStatusAllQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.asn.status.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.asn.status.all.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.asn.status.all.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.asn.status.all.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1AsnStatusAllQueryKey>
  >({
    queryKey: getV1AsnStatusAllQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.asn.status.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AsnStatusAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.asn.status.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.asn.status.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.asn.status.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AsnStatusAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.asn.status.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AsnStatusAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AsnStatusAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.asn.status.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.asn.status.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.asn.status.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AsnStatusAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.asn.status.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AsnStatusAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1AsnStatusCodeQueryKey(params: Parameters<typeof client.v1.asn.status>[0]) {
  return ['v1', '/v1/asn/status/{code}', params] as const
}

export function getV1AsnStatusCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.asn.status>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.asn.status>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.asn.status>[0],
  options?: Parameters<ReturnType<typeof client.v1.asn.status>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.asn.status>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AsnStatusCodeQueryKey>
  >({
    queryKey: getV1AsnStatusCodeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.asn
        .status(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AsnStatusCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.asn.status>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.asn.status>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.asn.status>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.asn.status>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AsnStatusCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.asn.status>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AsnStatusCodeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AsnStatusCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.asn.status>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.asn.status>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.asn.status>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.asn.status>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AsnStatusCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.asn.status>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AsnStatusCodeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1AsnNumberQueryKey(params: Parameters<typeof client.v1.asn>[0]) {
  return ['v1', '/v1/asn/{number}', params] as const
}

export function getV1AsnNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.asn>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.asn>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.asn>[0],
  options?: Parameters<ReturnType<typeof client.v1.asn>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1.asn>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1AsnNumberQueryKey>
  >({
    queryKey: getV1AsnNumberQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .asn(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AsnNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.asn>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.asn>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.asn>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.asn>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AsnNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.asn>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AsnNumberQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AsnNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.asn>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.asn>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.asn>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.asn>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AsnNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.asn>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AsnNumberQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1AsnNumberPrefixesQueryKey(params: Parameters<typeof client.v1.asn>[0]) {
  return ['v1', '/v1/asn/{number}/prefixes', params] as const
}

export function getV1AsnNumberPrefixesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.asn>['prefixes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.asn>['prefixes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.asn>[0],
  options?: Parameters<ReturnType<typeof client.v1.asn>['prefixes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.asn>['prefixes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AsnNumberPrefixesQueryKey>
  >({
    queryKey: getV1AsnNumberPrefixesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .asn(params)
        .prefixes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AsnNumberPrefixes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.asn>['prefixes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.asn>['prefixes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.asn>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.asn>['prefixes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AsnNumberPrefixesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.asn>['prefixes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AsnNumberPrefixesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AsnNumberPrefixes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.asn>['prefixes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.asn>['prefixes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.asn>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.asn>['prefixes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AsnNumberPrefixesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.asn>['prefixes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AsnNumberPrefixesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1AssessIpMutationKey() {
  return ['v1', '/v1/assess/ip', 'POST'] as const
}

export function getPostV1AssessIpMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.assess.ip.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.assess.ip.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.assess.ip.post>[0]
      options?: Parameters<typeof client.v1.assess.ip.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AssessIpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.assess.ip.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AssessIp<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.assess.ip.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.assess.ip.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.assess.ip.post>[0]
          options?: Parameters<typeof client.v1.assess.ip.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AssessIpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1AssessIpCsvMutationKey() {
  return ['v1', '/v1/assess/ip/csv', 'POST'] as const
}

export function getPostV1AssessIpCsvMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.assess.ip.csv.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.assess.ip.csv.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.assess.ip.csv.post>[0]
      options?: Parameters<typeof client.v1.assess.ip.csv.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AssessIpCsvMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.assess.ip.csv.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AssessIpCsv<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.assess.ip.csv.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.assess.ip.csv.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.assess.ip.csv.post>[0]
          options?: Parameters<typeof client.v1.assess.ip.csv.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AssessIpCsvMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AssessIpIpAddressQueryKey(params: Parameters<typeof client.v1.assess.ip>[0]) {
  return ['v1', '/v1/assess/ip/{ip_address}', params] as const
}

export function getV1AssessIpIpAddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.assess.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.assess.ip>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.assess.ip>[0],
  options?: Parameters<ReturnType<typeof client.v1.assess.ip>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.assess.ip>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AssessIpIpAddressQueryKey>
  >({
    queryKey: getV1AssessIpIpAddressQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.assess
        .ip(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AssessIpIpAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.assess.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.assess.ip>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.assess.ip>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.assess.ip>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AssessIpIpAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.assess.ip>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AssessIpIpAddressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AssessIpIpAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.assess.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.assess.ip>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.assess.ip>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.assess.ip>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AssessIpIpAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.assess.ip>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AssessIpIpAddressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1DatacenterIpIpAddressQueryKey(
  params: Parameters<typeof client.v1.datacenter.ip>[0],
) {
  return ['v1', '/v1/datacenter/ip/{ip_address}', params] as const
}

export function getV1DatacenterIpIpAddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.datacenter.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datacenter.ip>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.datacenter.ip>[0],
  options?: Parameters<ReturnType<typeof client.v1.datacenter.ip>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.datacenter.ip>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DatacenterIpIpAddressQueryKey>
  >({
    queryKey: getV1DatacenterIpIpAddressQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.datacenter
        .ip(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1DatacenterIpIpAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.datacenter.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datacenter.ip>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.datacenter.ip>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.datacenter.ip>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DatacenterIpIpAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.datacenter.ip>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1DatacenterIpIpAddressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1DatacenterIpIpAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.datacenter.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datacenter.ip>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.datacenter.ip>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.datacenter.ip>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DatacenterIpIpAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.datacenter.ip>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1DatacenterIpIpAddressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1DatacenterPrefixMutationKey() {
  return ['v1', '/v1/datacenter/prefix', 'POST'] as const
}

export function getPostV1DatacenterPrefixMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.datacenter.prefix.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.datacenter.prefix.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.datacenter.prefix.post>[0]
      options?: Parameters<typeof client.v1.datacenter.prefix.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DatacenterPrefixMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.datacenter.prefix.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1DatacenterPrefix<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.datacenter.prefix.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.datacenter.prefix.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.datacenter.prefix.post>[0]
          options?: Parameters<typeof client.v1.datacenter.prefix.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1DatacenterPrefixMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1DatacenterDatacenterIdQueryKey(
  params: Parameters<typeof client.v1.datacenter>[0],
) {
  return ['v1', '/v1/datacenter/{datacenter_id}', params] as const
}

export function getV1DatacenterDatacenterIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.datacenter>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datacenter>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.datacenter>[0],
  options?: Parameters<ReturnType<typeof client.v1.datacenter>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.datacenter>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DatacenterDatacenterIdQueryKey>
  >({
    queryKey: getV1DatacenterDatacenterIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .datacenter(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1DatacenterDatacenterId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.datacenter>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datacenter>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.datacenter>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.datacenter>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DatacenterDatacenterIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.datacenter>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1DatacenterDatacenterIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1DatacenterDatacenterId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.datacenter>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datacenter>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.datacenter>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.datacenter>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DatacenterDatacenterIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.datacenter>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1DatacenterDatacenterIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1DatacenterDatacenterIdPrefixesQueryKey(
  params: Parameters<typeof client.v1.datacenter>[0],
) {
  return ['v1', '/v1/datacenter/{datacenter_id}/prefixes', params] as const
}

export function getV1DatacenterDatacenterIdPrefixesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.datacenter>['prefixes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datacenter>['prefixes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.datacenter>[0],
  options?: Parameters<ReturnType<typeof client.v1.datacenter>['prefixes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.datacenter>['prefixes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DatacenterDatacenterIdPrefixesQueryKey>
  >({
    queryKey: getV1DatacenterDatacenterIdPrefixesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .datacenter(params)
        .prefixes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1DatacenterDatacenterIdPrefixes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.datacenter>['prefixes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datacenter>['prefixes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.datacenter>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.datacenter>['prefixes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DatacenterDatacenterIdPrefixesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.datacenter>['prefixes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1DatacenterDatacenterIdPrefixesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1DatacenterDatacenterIdPrefixes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.datacenter>['prefixes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datacenter>['prefixes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.datacenter>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.datacenter>['prefixes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DatacenterDatacenterIdPrefixesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.datacenter>['prefixes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1DatacenterDatacenterIdPrefixesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1DatasetIpQueryKey() {
  return ['v1', '/v1/dataset/ip'] as const
}

export function getV1DatasetIpQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.dataset.ip.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.dataset.ip.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.dataset.ip.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.dataset.ip.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1DatasetIpQueryKey>
  >({
    queryKey: getV1DatasetIpQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.dataset.ip.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1DatasetIp<
  TData = Extract<Awaited<ReturnType<typeof client.v1.dataset.ip.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.dataset.ip.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.dataset.ip.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1DatasetIpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.dataset.ip.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1DatasetIpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1DatasetIp<
  TData = Extract<Awaited<ReturnType<typeof client.v1.dataset.ip.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.dataset.ip.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.dataset.ip.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1DatasetIpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.dataset.ip.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1DatasetIpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1DatasetIpNameQueryKey(params: Parameters<typeof client.v1.dataset.ip>[0]) {
  return ['v1', '/v1/dataset/ip/{name}', params] as const
}

export function getV1DatasetIpNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.dataset.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.dataset.ip>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.dataset.ip>[0],
  options?: Parameters<ReturnType<typeof client.v1.dataset.ip>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.dataset.ip>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DatasetIpNameQueryKey>
  >({
    queryKey: getV1DatasetIpNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.dataset
        .ip(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1DatasetIpName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.dataset.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.dataset.ip>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.dataset.ip>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.dataset.ip>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DatasetIpNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.dataset.ip>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1DatasetIpNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1DatasetIpName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.dataset.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.dataset.ip>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.dataset.ip>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.dataset.ip>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DatasetIpNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.dataset.ip>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1DatasetIpNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1DenylistPrivateMutationKey() {
  return ['v1', '/v1/denylist/private', 'POST'] as const
}

export function getPostV1DenylistPrivateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.denylist.private.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.denylist.private.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.denylist.private.post>[0]
      options?: Parameters<typeof client.v1.denylist.private.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DenylistPrivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.denylist.private.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1DenylistPrivate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.denylist.private.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.denylist.private.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.denylist.private.post>[0]
          options?: Parameters<typeof client.v1.denylist.private.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1DenylistPrivateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1DenylistPrivateAllQueryKey() {
  return ['v1', '/v1/denylist/private/all'] as const
}

export function getV1DenylistPrivateAllQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.denylist.private.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.denylist.private.all.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.denylist.private.all.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.denylist.private.all.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DenylistPrivateAllQueryKey>
  >({
    queryKey: getV1DenylistPrivateAllQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.denylist.private.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1DenylistPrivateAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.denylist.private.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.denylist.private.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.denylist.private.all.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DenylistPrivateAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.denylist.private.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1DenylistPrivateAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1DenylistPrivateAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.denylist.private.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.denylist.private.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.denylist.private.all.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DenylistPrivateAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.denylist.private.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1DenylistPrivateAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1DenylistPrivateAllResourceTypeQueryKey(
  params: Parameters<typeof client.v1.denylist.private.all>[0],
) {
  return ['v1', '/v1/denylist/private/all/{resource_type}', params] as const
}

export function getV1DenylistPrivateAllResourceTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private.all>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private.all>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.denylist.private.all>[0],
  options?: Parameters<ReturnType<typeof client.v1.denylist.private.all>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private.all>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DenylistPrivateAllResourceTypeQueryKey>
  >({
    queryKey: getV1DenylistPrivateAllResourceTypeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.denylist.private
        .all(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1DenylistPrivateAllResourceType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private.all>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private.all>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.denylist.private.all>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private.all>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DenylistPrivateAllResourceTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.denylist.private.all>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1DenylistPrivateAllResourceTypeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1DenylistPrivateAllResourceType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private.all>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private.all>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.denylist.private.all>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private.all>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DenylistPrivateAllResourceTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.denylist.private.all>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1DenylistPrivateAllResourceTypeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1DenylistPrivateIpAddressQueryKey(
  params: Parameters<typeof client.v1.denylist.private.ip>[0],
) {
  return ['v1', '/v1/denylist/private/ip/{address}', params] as const
}

export function getV1DenylistPrivateIpAddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private.ip>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.denylist.private.ip>[0],
  options?: Parameters<ReturnType<typeof client.v1.denylist.private.ip>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private.ip>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DenylistPrivateIpAddressQueryKey>
  >({
    queryKey: getV1DenylistPrivateIpAddressQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.denylist.private
        .ip(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1DenylistPrivateIpAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private.ip>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.denylist.private.ip>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private.ip>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DenylistPrivateIpAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.denylist.private.ip>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1DenylistPrivateIpAddressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1DenylistPrivateIpAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private.ip>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.denylist.private.ip>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private.ip>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DenylistPrivateIpAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.denylist.private.ip>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1DenylistPrivateIpAddressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1DenylistPrivateDenylistIdQueryKey(
  params: Parameters<typeof client.v1.denylist.private>[0],
) {
  return ['v1', '/v1/denylist/private/{denylist_id}', params] as const
}

export function getV1DenylistPrivateDenylistIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.denylist.private>[0],
  options?: Parameters<ReturnType<typeof client.v1.denylist.private>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DenylistPrivateDenylistIdQueryKey>
  >({
    queryKey: getV1DenylistPrivateDenylistIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.denylist
        .private(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1DenylistPrivateDenylistId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.denylist.private>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DenylistPrivateDenylistIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.denylist.private>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1DenylistPrivateDenylistIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1DenylistPrivateDenylistId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.denylist.private>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DenylistPrivateDenylistIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.denylist.private>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1DenylistPrivateDenylistIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1DenylistPrivateDenylistIdMutationKey() {
  return ['v1', '/v1/denylist/private/{denylist_id}', 'PUT'] as const
}

export function getPutV1DenylistPrivateDenylistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.denylist.private>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.denylist.private>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.denylist.private>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1DenylistPrivateDenylistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.denylist.private(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1DenylistPrivateDenylistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.denylist.private>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.denylist.private>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.denylist.private>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1DenylistPrivateDenylistIdMutationOptions<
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

export function getDeleteV1DenylistPrivateDenylistIdMutationKey() {
  return ['v1', '/v1/denylist/private/{denylist_id}', 'DELETE'] as const
}

export function getDeleteV1DenylistPrivateDenylistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.denylist.private>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.denylist.private>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.denylist.private>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1DenylistPrivateDenylistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.denylist.private(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1DenylistPrivateDenylistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.denylist.private>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.denylist.private>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.denylist.private>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1DenylistPrivateDenylistIdMutationOptions<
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

export function getV1DenylistPrivateDenylistIdContentQueryKey(
  params: Parameters<typeof client.v1.denylist.private>[0],
) {
  return ['v1', '/v1/denylist/private/{denylist_id}/content', params] as const
}

export function getV1DenylistPrivateDenylistIdContentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.denylist.private>[0],
  options?: Parameters<ReturnType<typeof client.v1.denylist.private>['content']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['content']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DenylistPrivateDenylistIdContentQueryKey>
  >({
    queryKey: getV1DenylistPrivateDenylistIdContentQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.denylist
        .private(params)
        .content.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1DenylistPrivateDenylistIdContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.denylist.private>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['content']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DenylistPrivateDenylistIdContentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.denylist.private>['content']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1DenylistPrivateDenylistIdContentQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1DenylistPrivateDenylistIdContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.denylist.private>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['content']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DenylistPrivateDenylistIdContentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.denylist.private>['content']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1DenylistPrivateDenylistIdContentQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1DenylistPrivateDenylistIdContentMutationKey() {
  return ['v1', '/v1/denylist/private/{denylist_id}/content', 'PUT'] as const
}

export function getPutV1DenylistPrivateDenylistIdContentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['content']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.denylist.private>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['content']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.denylist.private>['content']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.denylist.private>['content']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1DenylistPrivateDenylistIdContentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.denylist.private(params).content.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1DenylistPrivateDenylistIdContent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['content']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.denylist.private>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['content']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.denylist.private>['content']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.denylist.private>['content']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1DenylistPrivateDenylistIdContentMutationOptions<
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

export function getDeleteV1DenylistPrivateDenylistIdContentMutationKey() {
  return ['v1', '/v1/denylist/private/{denylist_id}/content', 'DELETE'] as const
}

export function getDeleteV1DenylistPrivateDenylistIdContentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.denylist.private>['content']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.denylist.private>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['content']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.denylist.private>['content']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.denylist.private>['content']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1DenylistPrivateDenylistIdContentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.denylist.private(params).content.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1DenylistPrivateDenylistIdContent<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.denylist.private>['content']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.denylist.private>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['content']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.denylist.private>['content']['delete']>[0]
          options?: Parameters<
            ReturnType<typeof client.v1.denylist.private>['content']['delete']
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
  const mutationDefaults = getDeleteV1DenylistPrivateDenylistIdContentMutationOptions<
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

export function getPutV1DenylistPrivateDenylistIdOriginMutationKey() {
  return ['v1', '/v1/denylist/private/{denylist_id}/origin', 'PUT'] as const
}

export function getPutV1DenylistPrivateDenylistIdOriginMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['origin']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.denylist.private>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['origin']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.denylist.private>['origin']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.denylist.private>['origin']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1DenylistPrivateDenylistIdOriginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.denylist.private(params).origin.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1DenylistPrivateDenylistIdOrigin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['origin']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.denylist.private>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['origin']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.denylist.private>['origin']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.denylist.private>['origin']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1DenylistPrivateDenylistIdOriginMutationOptions<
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

export function getV1DenylistPublicAllQueryKey() {
  return ['v1', '/v1/denylist/public/all'] as const
}

export function getV1DenylistPublicAllQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.denylist.public.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.denylist.public.all.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.denylist.public.all.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.denylist.public.all.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1DenylistPublicAllQueryKey>
  >({
    queryKey: getV1DenylistPublicAllQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.denylist.public.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1DenylistPublicAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.denylist.public.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.denylist.public.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.denylist.public.all.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DenylistPublicAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.denylist.public.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1DenylistPublicAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1DenylistPublicAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.denylist.public.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.denylist.public.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.denylist.public.all.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DenylistPublicAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.denylist.public.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1DenylistPublicAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1DenylistPublicAllResourceTypeQueryKey(
  params: Parameters<typeof client.v1.denylist.public.all>[0],
) {
  return ['v1', '/v1/denylist/public/all/{resource_type}', params] as const
}

export function getV1DenylistPublicAllResourceTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public.all>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public.all>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.denylist.public.all>[0],
  options?: Parameters<ReturnType<typeof client.v1.denylist.public.all>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public.all>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DenylistPublicAllResourceTypeQueryKey>
  >({
    queryKey: getV1DenylistPublicAllResourceTypeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.denylist.public
        .all(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1DenylistPublicAllResourceType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public.all>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public.all>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.denylist.public.all>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public.all>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DenylistPublicAllResourceTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.denylist.public.all>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1DenylistPublicAllResourceTypeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1DenylistPublicAllResourceType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public.all>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public.all>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.denylist.public.all>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public.all>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DenylistPublicAllResourceTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.denylist.public.all>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1DenylistPublicAllResourceTypeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1DenylistPublicIpAddressQueryKey(
  params: Parameters<typeof client.v1.denylist.public.ip>[0],
) {
  return ['v1', '/v1/denylist/public/ip/{address}', params] as const
}

export function getV1DenylistPublicIpAddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public.ip>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.denylist.public.ip>[0],
  options?: Parameters<ReturnType<typeof client.v1.denylist.public.ip>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public.ip>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DenylistPublicIpAddressQueryKey>
  >({
    queryKey: getV1DenylistPublicIpAddressQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.denylist.public
        .ip(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1DenylistPublicIpAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public.ip>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.denylist.public.ip>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public.ip>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DenylistPublicIpAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.denylist.public.ip>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1DenylistPublicIpAddressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1DenylistPublicIpAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public.ip>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.denylist.public.ip>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public.ip>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DenylistPublicIpAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.denylist.public.ip>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1DenylistPublicIpAddressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1DenylistPublicOwnedQueryKey() {
  return ['v1', '/v1/denylist/public/owned'] as const
}

export function getV1DenylistPublicOwnedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.denylist.public.owned.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.denylist.public.owned.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.denylist.public.owned.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.denylist.public.owned.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DenylistPublicOwnedQueryKey>
  >({
    queryKey: getV1DenylistPublicOwnedQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.denylist.public.owned.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1DenylistPublicOwned<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.denylist.public.owned.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.denylist.public.owned.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.denylist.public.owned.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DenylistPublicOwnedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.denylist.public.owned.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1DenylistPublicOwnedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1DenylistPublicOwned<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.denylist.public.owned.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.denylist.public.owned.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.denylist.public.owned.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DenylistPublicOwnedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.denylist.public.owned.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1DenylistPublicOwnedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1DenylistPublicOwnedResourceTypeQueryKey(
  params: Parameters<typeof client.v1.denylist.public.owned>[0],
) {
  return ['v1', '/v1/denylist/public/owned/{resource_type}', params] as const
}

export function getV1DenylistPublicOwnedResourceTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public.owned>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public.owned>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.denylist.public.owned>[0],
  options?: Parameters<ReturnType<typeof client.v1.denylist.public.owned>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public.owned>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DenylistPublicOwnedResourceTypeQueryKey>
  >({
    queryKey: getV1DenylistPublicOwnedResourceTypeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.denylist.public
        .owned(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1DenylistPublicOwnedResourceType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public.owned>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public.owned>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.denylist.public.owned>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public.owned>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DenylistPublicOwnedResourceTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.denylist.public.owned>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1DenylistPublicOwnedResourceTypeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1DenylistPublicOwnedResourceType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public.owned>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public.owned>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.denylist.public.owned>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public.owned>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DenylistPublicOwnedResourceTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.denylist.public.owned>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1DenylistPublicOwnedResourceTypeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1DenylistPublicDenylistIdQueryKey(
  params: Parameters<typeof client.v1.denylist.public>[0],
) {
  return ['v1', '/v1/denylist/public/{denylist_id}', params] as const
}

export function getV1DenylistPublicDenylistIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.denylist.public>[0],
  options?: Parameters<ReturnType<typeof client.v1.denylist.public>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DenylistPublicDenylistIdQueryKey>
  >({
    queryKey: getV1DenylistPublicDenylistIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.denylist
        .public(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1DenylistPublicDenylistId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.denylist.public>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DenylistPublicDenylistIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.denylist.public>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1DenylistPublicDenylistIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1DenylistPublicDenylistId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.denylist.public>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DenylistPublicDenylistIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.denylist.public>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1DenylistPublicDenylistIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1DenylistPublicDenylistIdMutationKey() {
  return ['v1', '/v1/denylist/public/{denylist_id}', 'PUT'] as const
}

export function getPutV1DenylistPublicDenylistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.denylist.public>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.denylist.public>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.denylist.public>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1DenylistPublicDenylistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.denylist.public(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1DenylistPublicDenylistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.denylist.public>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.denylist.public>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.denylist.public>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1DenylistPublicDenylistIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1DenylistPublicDenylistIdMutationKey() {
  return ['v1', '/v1/denylist/public/{denylist_id}', 'DELETE'] as const
}

export function getDeleteV1DenylistPublicDenylistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.denylist.public>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.denylist.public>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.denylist.public>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1DenylistPublicDenylistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.denylist.public(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1DenylistPublicDenylistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.denylist.public>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.denylist.public>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.denylist.public>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1DenylistPublicDenylistIdMutationOptions<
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

export function getPutV1DenylistPublicDenylistIdOriginMutationKey() {
  return ['v1', '/v1/denylist/public/{denylist_id}/origin', 'PUT'] as const
}

export function getPutV1DenylistPublicDenylistIdOriginMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public>['origin']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.denylist.public>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public>['origin']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.denylist.public>['origin']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.denylist.public>['origin']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1DenylistPublicDenylistIdOriginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.denylist.public(params).origin.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1DenylistPublicDenylistIdOrigin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public>['origin']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.denylist.public>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public>['origin']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.denylist.public>['origin']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.denylist.public>['origin']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1DenylistPublicDenylistIdOriginMutationOptions<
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

export function getV1DenylistReportedIpQueryKey(
  options?: Parameters<typeof client.v1.denylist.reported.ip.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/denylist/reported/ip', keyArgs] as const
}

export function getV1DenylistReportedIpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.denylist.reported.ip.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.denylist.reported.ip.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.denylist.reported.ip.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.denylist.reported.ip.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DenylistReportedIpQueryKey>
  >({
    queryKey: getV1DenylistReportedIpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.denylist.reported.ip.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1DenylistReportedIp<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.denylist.reported.ip.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.denylist.reported.ip.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.denylist.reported.ip.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DenylistReportedIpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.denylist.reported.ip.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1DenylistReportedIpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1DenylistReportedIp<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.denylist.reported.ip.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.denylist.reported.ip.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.denylist.reported.ip.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DenylistReportedIpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.denylist.reported.ip.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1DenylistReportedIpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1DenylistReportedIpAllMutationKey() {
  return ['v1', '/v1/denylist/reported/ip/all', 'DELETE'] as const
}

export function getDeleteV1DenylistReportedIpAllMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.denylist.reported.ip.all.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.denylist.reported.ip.all.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.denylist.reported.ip.all.delete>[0]
      options?: Parameters<typeof client.v1.denylist.reported.ip.all.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1DenylistReportedIpAllMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.denylist.reported.ip.all.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1DenylistReportedIpAll<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.denylist.reported.ip.all.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.denylist.reported.ip.all.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.v1.denylist.reported.ip.all.delete>[0]
          options?: Parameters<typeof client.v1.denylist.reported.ip.all.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1DenylistReportedIpAllMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1DenylistReportedIpIpAddressQueryKey(
  params: Parameters<typeof client.v1.denylist.reported.ip>[0],
) {
  return ['v1', '/v1/denylist/reported/ip/{ip_address}', params] as const
}

export function getV1DenylistReportedIpIpAddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.reported.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.reported.ip>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.denylist.reported.ip>[0],
  options?: Parameters<ReturnType<typeof client.v1.denylist.reported.ip>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.denylist.reported.ip>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DenylistReportedIpIpAddressQueryKey>
  >({
    queryKey: getV1DenylistReportedIpIpAddressQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.denylist.reported
        .ip(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1DenylistReportedIpIpAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.reported.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.reported.ip>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.denylist.reported.ip>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.denylist.reported.ip>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DenylistReportedIpIpAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.denylist.reported.ip>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1DenylistReportedIpIpAddressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1DenylistReportedIpIpAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.reported.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.reported.ip>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.denylist.reported.ip>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.denylist.reported.ip>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DenylistReportedIpIpAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.denylist.reported.ip>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1DenylistReportedIpIpAddressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1DenylistReportedIpIpAddressMutationKey() {
  return ['v1', '/v1/denylist/reported/ip/{ip_address}', 'DELETE'] as const
}

export function getDeleteV1DenylistReportedIpIpAddressMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.reported.ip>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.denylist.reported.ip>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.denylist.reported.ip>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.denylist.reported.ip>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.denylist.reported.ip>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1DenylistReportedIpIpAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.denylist.reported.ip(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1DenylistReportedIpIpAddress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.reported.ip>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.denylist.reported.ip>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.denylist.reported.ip>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.denylist.reported.ip>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.denylist.reported.ip>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1DenylistReportedIpIpAddressMutationOptions<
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

export function getPostV1GeoMutationKey() {
  return ['v1', '/v1/geo', 'POST'] as const
}

export function getPostV1GeoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.geo.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.geo.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.geo.post>[0]
      options?: Parameters<typeof client.v1.geo.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1GeoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.geo.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Geo<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.geo.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.geo.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.geo.post>[0]
          options?: Parameters<typeof client.v1.geo.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1GeoMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1GeoCsvMutationKey() {
  return ['v1', '/v1/geo/csv', 'POST'] as const
}

export function getPostV1GeoCsvMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.geo.csv.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.geo.csv.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.geo.csv.post>[0]
      options?: Parameters<typeof client.v1.geo.csv.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1GeoCsvMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.geo.csv.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1GeoCsv<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.geo.csv.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.geo.csv.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.geo.csv.post>[0]
          options?: Parameters<typeof client.v1.geo.csv.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1GeoCsvMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1GeoIpAddressQueryKey(params: Parameters<typeof client.v1.geo>[0]) {
  return ['v1', '/v1/geo/{ip_address}', params] as const
}

export function getV1GeoIpAddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.geo>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.geo>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.geo>[0],
  options?: Parameters<ReturnType<typeof client.v1.geo>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1.geo>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1GeoIpAddressQueryKey>
  >({
    queryKey: getV1GeoIpAddressQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .geo(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1GeoIpAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.geo>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.geo>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.geo>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.geo>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1GeoIpAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.geo>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1GeoIpAddressQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1GeoIpAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.geo>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.geo>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.geo>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.geo>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1GeoIpAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.geo>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1GeoIpAddressQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1LogIpIdLogchangeIdQueryKey(params: Parameters<typeof client.v1.log.ip.id>[0]) {
  return ['v1', '/v1/log/ip/id/{logchange_id}', params] as const
}

export function getV1LogIpIdLogchangeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.log.ip.id>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.log.ip.id>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.log.ip.id>[0],
  options?: Parameters<ReturnType<typeof client.v1.log.ip.id>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.log.ip.id>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1LogIpIdLogchangeIdQueryKey>
  >({
    queryKey: getV1LogIpIdLogchangeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.log.ip
        .id(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1LogIpIdLogchangeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.log.ip.id>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.log.ip.id>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.log.ip.id>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.log.ip.id>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LogIpIdLogchangeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.log.ip.id>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1LogIpIdLogchangeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1LogIpIdLogchangeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.log.ip.id>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.log.ip.id>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.log.ip.id>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.log.ip.id>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LogIpIdLogchangeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.log.ip.id>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1LogIpIdLogchangeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1LogIpIpAddressQueryKey(
  params: Parameters<typeof client.v1.log.ip>[0],
  options?: Parameters<ReturnType<typeof client.v1.log.ip>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/log/ip/{ip_address}', params, keyArgs] as const
}

export function getV1LogIpIpAddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.log.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.log.ip>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.log.ip>[0],
  options?: Parameters<ReturnType<typeof client.v1.log.ip>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.log.ip>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1LogIpIpAddressQueryKey>
  >({
    queryKey: getV1LogIpIpAddressQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.log
        .ip(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1LogIpIpAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.log.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.log.ip>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.log.ip>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.log.ip>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LogIpIpAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.log.ip>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1LogIpIpAddressQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1LogIpIpAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.log.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.log.ip>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.log.ip>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.log.ip>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LogIpIpAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.log.ip>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1LogIpIpAddressQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1OriginQueryKey(options: Parameters<typeof client.v1.origin.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/origin', keyArgs] as const
}

export function getV1OriginQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.origin.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin.get>>['error'], null>,
>(options: Parameters<typeof client.v1.origin.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.origin.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1OriginQueryKey>
  >({
    queryKey: getV1OriginQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.origin.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Origin<
  TData = Extract<Awaited<ReturnType<typeof client.v1.origin.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.origin.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1OriginQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.origin.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1OriginQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Origin<
  TData = Extract<Awaited<ReturnType<typeof client.v1.origin.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.origin.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1OriginQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.origin.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1OriginQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV1OriginMutationKey() {
  return ['v1', '/v1/origin', 'PUT'] as const
}

export function getPutV1OriginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.origin.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.origin.put>[0]
      options?: Parameters<typeof client.v1.origin.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1OriginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.origin.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1Origin<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.origin.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.origin.put>[0]
          options?: Parameters<typeof client.v1.origin.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1OriginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1OriginAddressesQueryKey(
  options: Parameters<typeof client.v1.origin.addresses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/origin/addresses', keyArgs] as const
}

export function getV1OriginAddressesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.origin.addresses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin.addresses.get>>['error'], null>,
>(options: Parameters<typeof client.v1.origin.addresses.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.origin.addresses.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1OriginAddressesQueryKey>
  >({
    queryKey: getV1OriginAddressesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.origin.addresses.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1OriginAddresses<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.origin.addresses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin.addresses.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.origin.addresses.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OriginAddressesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.origin.addresses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1OriginAddressesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1OriginAddresses<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.origin.addresses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin.addresses.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.origin.addresses.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OriginAddressesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.origin.addresses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1OriginAddressesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1OriginAllQueryKey() {
  return ['v1', '/v1/origin/all'] as const
}

export function getV1OriginAllQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.origin.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin.all.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.origin.all.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.origin.all.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1OriginAllQueryKey>
  >({
    queryKey: getV1OriginAllQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.origin.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1OriginAll<
  TData = Extract<Awaited<ReturnType<typeof client.v1.origin.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.origin.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1OriginAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.origin.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1OriginAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1OriginAll<
  TData = Extract<Awaited<ReturnType<typeof client.v1.origin.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.origin.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1OriginAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.origin.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1OriginAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1OriginClientAnalysisQueryKey(
  options: Parameters<typeof client.v1.origin.client.analysis.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/origin/client/analysis', keyArgs] as const
}

export function getV1OriginClientAnalysisQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.origin.client.analysis.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin.client.analysis.get>>['error'], null>,
>(options: Parameters<typeof client.v1.origin.client.analysis.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.origin.client.analysis.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OriginClientAnalysisQueryKey>
  >({
    queryKey: getV1OriginClientAnalysisQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.origin.client.analysis.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1OriginClientAnalysis<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.origin.client.analysis.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin.client.analysis.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.origin.client.analysis.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OriginClientAnalysisQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.origin.client.analysis.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1OriginClientAnalysisQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1OriginClientAnalysis<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.origin.client.analysis.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin.client.analysis.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.origin.client.analysis.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OriginClientAnalysisQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.origin.client.analysis.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1OriginClientAnalysisQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1OriginCookiesQueryKey(
  options: Parameters<typeof client.v1.origin.cookies.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/origin/cookies', keyArgs] as const
}

export function getV1OriginCookiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.origin.cookies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin.cookies.get>>['error'], null>,
>(options: Parameters<typeof client.v1.origin.cookies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.origin.cookies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1OriginCookiesQueryKey>
  >({
    queryKey: getV1OriginCookiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.origin.cookies.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1OriginCookies<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.origin.cookies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin.cookies.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.origin.cookies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1OriginCookiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.origin.cookies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1OriginCookiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1OriginCookies<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.origin.cookies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin.cookies.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.origin.cookies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1OriginCookiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.origin.cookies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1OriginCookiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1OriginScriptsQueryKey(
  options: Parameters<typeof client.v1.origin.scripts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/origin/scripts', keyArgs] as const
}

export function getV1OriginScriptsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.origin.scripts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin.scripts.get>>['error'], null>,
>(options: Parameters<typeof client.v1.origin.scripts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.origin.scripts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1OriginScriptsQueryKey>
  >({
    queryKey: getV1OriginScriptsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.origin.scripts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1OriginScripts<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.origin.scripts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin.scripts.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.origin.scripts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1OriginScriptsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.origin.scripts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1OriginScriptsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1OriginScripts<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.origin.scripts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin.scripts.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.origin.scripts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1OriginScriptsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.origin.scripts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1OriginScriptsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1OriginStatusMutationKey() {
  return ['v1', '/v1/origin/status', 'POST'] as const
}

export function getPostV1OriginStatusMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin.status.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.origin.status.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.origin.status.post>[0]
      options: Parameters<typeof client.v1.origin.status.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OriginStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.origin.status.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OriginStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin.status.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.origin.status.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.origin.status.post>[0]
          options: Parameters<typeof client.v1.origin.status.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1OriginStatusMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1OriginStatusDetailStatusIdQueryKey(
  params: Parameters<typeof client.v1.origin.status.detail>[0],
) {
  return ['v1', '/v1/origin/status/detail/{status_id}', params] as const
}

export function getV1OriginStatusDetailStatusIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.origin.status.detail>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.origin.status.detail>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.origin.status.detail>[0],
  options?: Parameters<ReturnType<typeof client.v1.origin.status.detail>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.origin.status.detail>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OriginStatusDetailStatusIdQueryKey>
  >({
    queryKey: getV1OriginStatusDetailStatusIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.origin.status
        .detail(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OriginStatusDetailStatusId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.origin.status.detail>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.origin.status.detail>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.origin.status.detail>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.origin.status.detail>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OriginStatusDetailStatusIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.origin.status.detail>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OriginStatusDetailStatusIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OriginStatusDetailStatusId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.origin.status.detail>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.origin.status.detail>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.origin.status.detail>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.origin.status.detail>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OriginStatusDetailStatusIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.origin.status.detail>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OriginStatusDetailStatusIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1OriginStatusDetailsQueryKey() {
  return ['v1', '/v1/origin/status/details'] as const
}

export function getV1OriginStatusDetailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.origin.status.details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin.status.details.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.origin.status.details.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.origin.status.details.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OriginStatusDetailsQueryKey>
  >({
    queryKey: getV1OriginStatusDetailsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.origin.status.details.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1OriginStatusDetails<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.origin.status.details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin.status.details.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.origin.status.details.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OriginStatusDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.origin.status.details.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1OriginStatusDetailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1OriginStatusDetails<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.origin.status.details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin.status.details.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.origin.status.details.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OriginStatusDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.origin.status.details.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1OriginStatusDetailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1OriginTrafficAnalysisQueryKey(
  options: Parameters<typeof client.v1.origin.traffic.analysis.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/origin/traffic/analysis', keyArgs] as const
}

export function getV1OriginTrafficAnalysisQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.origin.traffic.analysis.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.origin.traffic.analysis.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.v1.origin.traffic.analysis.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.origin.traffic.analysis.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OriginTrafficAnalysisQueryKey>
  >({
    queryKey: getV1OriginTrafficAnalysisQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.origin.traffic.analysis.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1OriginTrafficAnalysis<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.origin.traffic.analysis.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.origin.traffic.analysis.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.origin.traffic.analysis.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OriginTrafficAnalysisQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.origin.traffic.analysis.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1OriginTrafficAnalysisQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1OriginTrafficAnalysis<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.origin.traffic.analysis.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.origin.traffic.analysis.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.origin.traffic.analysis.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OriginTrafficAnalysisQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.origin.traffic.analysis.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1OriginTrafficAnalysisQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1OriginTokenMutationKey() {
  return ['v1', '/v1/origin_token', 'POST'] as const
}

export function getPostV1OriginTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin_token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.origin_token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.origin_token.post>[0]
      options?: Parameters<typeof client.v1.origin_token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OriginTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.origin_token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OriginToken<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin_token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.origin_token.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.origin_token.post>[0]
          options?: Parameters<typeof client.v1.origin_token.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1OriginTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1OriginTokenMutationKey() {
  return ['v1', '/v1/origin_token', 'DELETE'] as const
}

export function getDeleteV1OriginTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin_token.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.origin_token.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.origin_token.delete>[0]
      options?: Parameters<typeof client.v1.origin_token.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1OriginTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.origin_token.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1OriginToken<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin_token.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.origin_token.delete>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.origin_token.delete>[0]
          options?: Parameters<typeof client.v1.origin_token.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1OriginTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1OriginTokenAllQueryKey() {
  return ['v1', '/v1/origin_token/all'] as const
}

export function getV1OriginTokenAllQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.origin_token.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin_token.all.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.origin_token.all.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.origin_token.all.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1OriginTokenAllQueryKey>
  >({
    queryKey: getV1OriginTokenAllQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.origin_token.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1OriginTokenAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.origin_token.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin_token.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.origin_token.all.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OriginTokenAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.origin_token.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1OriginTokenAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1OriginTokenAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.origin_token.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin_token.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.origin_token.all.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OriginTokenAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.origin_token.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1OriginTokenAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV1OriginTokenDisableMutationKey() {
  return ['v1', '/v1/origin_token/disable', 'PUT'] as const
}

export function getPutV1OriginTokenDisableMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin_token.disable.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.origin_token.disable.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.origin_token.disable.put>[0]
      options?: Parameters<typeof client.v1.origin_token.disable.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1OriginTokenDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.origin_token.disable.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1OriginTokenDisable<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin_token.disable.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.origin_token.disable.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.origin_token.disable.put>[0]
          options?: Parameters<typeof client.v1.origin_token.disable.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1OriginTokenDisableMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1OriginTokenEnableMutationKey() {
  return ['v1', '/v1/origin_token/enable', 'PUT'] as const
}

export function getPutV1OriginTokenEnableMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin_token.enable.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.origin_token.enable.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.origin_token.enable.put>[0]
      options?: Parameters<typeof client.v1.origin_token.enable.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1OriginTokenEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.origin_token.enable.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1OriginTokenEnable<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin_token.enable.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.origin_token.enable.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.origin_token.enable.put>[0]
          options?: Parameters<typeof client.v1.origin_token.enable.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1OriginTokenEnableMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1OriginTokenNewMutationKey() {
  return ['v1', '/v1/origin_token/new', 'POST'] as const
}

export function getPostV1OriginTokenNewMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin_token.new.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.origin_token.new.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.origin_token.new.post>[0]
      options?: Parameters<typeof client.v1.origin_token.new.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OriginTokenNewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.origin_token.new.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OriginTokenNew<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin_token.new.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.origin_token.new.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.origin_token.new.post>[0]
          options?: Parameters<typeof client.v1.origin_token.new.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1OriginTokenNewMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1SourceIpQueryKey() {
  return ['v1', '/v1/source/ip'] as const
}

export function getV1SourceIpQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.source.ip.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.source.ip.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.source.ip.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.source.ip.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1SourceIpQueryKey>
  >({
    queryKey: getV1SourceIpQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.source.ip.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1SourceIp<
  TData = Extract<Awaited<ReturnType<typeof client.v1.source.ip.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.source.ip.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.source.ip.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1SourceIpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.source.ip.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1SourceIpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1SourceIp<
  TData = Extract<Awaited<ReturnType<typeof client.v1.source.ip.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.source.ip.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.source.ip.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1SourceIpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.source.ip.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1SourceIpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1SourceIpSourceQueryKey(params: Parameters<typeof client.v1.source.ip>[0]) {
  return ['v1', '/v1/source/ip/{source}', params] as const
}

export function getV1SourceIpSourceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.source.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.source.ip>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.source.ip>[0],
  options?: Parameters<ReturnType<typeof client.v1.source.ip>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.source.ip>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1SourceIpSourceQueryKey>
  >({
    queryKey: getV1SourceIpSourceQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.source
        .ip(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1SourceIpSource<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.source.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.source.ip>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.source.ip>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.source.ip>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SourceIpSourceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.source.ip>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1SourceIpSourceQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1SourceIpSource<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.source.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.source.ip>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.source.ip>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.source.ip>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SourceIpSourceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.source.ip>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1SourceIpSourceQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1SourceIpSourceRangeTimeRangeQueryKey(
  params: Parameters<typeof client.v1.source.ip>[0],
  params2: Parameters<ReturnType<typeof client.v1.source.ip>['range']>[0],
) {
  return ['v1', '/v1/source/ip/{source}/range/{time_range}', params, params2] as const
}

export function getV1SourceIpSourceRangeTimeRangeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.source.ip>['range']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.source.ip>['range']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.source.ip>[0],
  params2: Parameters<ReturnType<typeof client.v1.source.ip>['range']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.source.ip>['range']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.source.ip>['range']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1SourceIpSourceRangeTimeRangeQueryKey>
  >({
    queryKey: getV1SourceIpSourceRangeTimeRangeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.source
        .ip(params)
        .range(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1SourceIpSourceRangeTimeRange<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.source.ip>['range']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.source.ip>['range']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.source.ip>[0],
  params2: Parameters<ReturnType<typeof client.v1.source.ip>['range']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.source.ip>['range']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SourceIpSourceRangeTimeRangeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.source.ip>['range']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1SourceIpSourceRangeTimeRangeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1SourceIpSourceRangeTimeRange<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.source.ip>['range']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.source.ip>['range']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.source.ip>[0],
  params2: Parameters<ReturnType<typeof client.v1.source.ip>['range']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.source.ip>['range']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SourceIpSourceRangeTimeRangeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.source.ip>['range']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1SourceIpSourceRangeTimeRangeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1TokenQueryKey() {
  return ['v1', '/v1/token'] as const
}

export function getV1TokenQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.token.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.token.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.token.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.token.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1TokenQueryKey>
  >({
    queryKey: getV1TokenQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.token.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Token<
  TData = Extract<Awaited<ReturnType<typeof client.v1.token.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.token.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.token.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1TokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.token.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1TokenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Token<
  TData = Extract<Awaited<ReturnType<typeof client.v1.token.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.token.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.token.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1TokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.token.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1TokenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1TokenActivityQueryKey(
  options?: Parameters<typeof client.v1.token.activity.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/token/activity', keyArgs] as const
}

export function getV1TokenActivityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.token.activity.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.token.activity.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.token.activity.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.token.activity.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1TokenActivityQueryKey>
  >({
    queryKey: getV1TokenActivityQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.token.activity.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1TokenActivity<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.token.activity.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.token.activity.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.token.activity.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1TokenActivityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.token.activity.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1TokenActivityQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1TokenActivity<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.token.activity.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.token.activity.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.token.activity.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1TokenActivityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.token.activity.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1TokenActivityQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1UaMutationKey() {
  return ['v1', '/v1/ua', 'POST'] as const
}

export function getPostV1UaMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ua.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.ua.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.ua.post>[0]
      options?: Parameters<typeof client.v1.ua.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1UaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.ua.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Ua<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ua.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.ua.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.ua.post>[0]
          options?: Parameters<typeof client.v1.ua.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1UaMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1UaCsvMutationKey() {
  return ['v1', '/v1/ua/csv', 'POST'] as const
}

export function getPostV1UaCsvMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ua.csv.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.ua.csv.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.ua.csv.post>[0]
      options?: Parameters<typeof client.v1.ua.csv.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1UaCsvMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.ua.csv.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1UaCsv<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ua.csv.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.ua.csv.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.ua.csv.post>[0]
          options?: Parameters<typeof client.v1.ua.csv.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1UaCsvMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1UaDeviceCodeQueryKey(params: Parameters<typeof client.v1.ua.device>[0]) {
  return ['v1', '/v1/ua/device/{code}', params] as const
}

export function getV1UaDeviceCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.ua.device>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.ua.device>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.ua.device>[0],
  options?: Parameters<ReturnType<typeof client.v1.ua.device>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.ua.device>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1UaDeviceCodeQueryKey>
  >({
    queryKey: getV1UaDeviceCodeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.ua
        .device(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1UaDeviceCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.ua.device>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.ua.device>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.ua.device>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.ua.device>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UaDeviceCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.ua.device>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1UaDeviceCodeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1UaDeviceCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.ua.device>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.ua.device>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.ua.device>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.ua.device>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UaDeviceCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.ua.device>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1UaDeviceCodeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1UaFamilyCodeQueryKey(params: Parameters<typeof client.v1.ua.family>[0]) {
  return ['v1', '/v1/ua/family/{code}', params] as const
}

export function getV1UaFamilyCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.ua.family>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.ua.family>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.ua.family>[0],
  options?: Parameters<ReturnType<typeof client.v1.ua.family>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.ua.family>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1UaFamilyCodeQueryKey>
  >({
    queryKey: getV1UaFamilyCodeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.ua
        .family(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1UaFamilyCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.ua.family>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.ua.family>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.ua.family>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.ua.family>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UaFamilyCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.ua.family>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1UaFamilyCodeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1UaFamilyCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.ua.family>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.ua.family>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.ua.family>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.ua.family>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UaFamilyCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.ua.family>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1UaFamilyCodeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1UaOsCodeQueryKey(params: Parameters<typeof client.v1.ua.os>[0]) {
  return ['v1', '/v1/ua/os/{code}', params] as const
}

export function getV1UaOsCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.ua.os>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.ua.os>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.ua.os>[0],
  options?: Parameters<ReturnType<typeof client.v1.ua.os>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.ua.os>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1UaOsCodeQueryKey>
  >({
    queryKey: getV1UaOsCodeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.ua
        .os(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1UaOsCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.ua.os>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.ua.os>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.ua.os>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.ua.os>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UaOsCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.ua.os>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1UaOsCodeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1UaOsCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.ua.os>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.ua.os>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.ua.os>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.ua.os>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UaOsCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.ua.os>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1UaOsCodeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1UaTypeCodeQueryKey(params: Parameters<typeof client.v1.ua.type>[0]) {
  return ['v1', '/v1/ua/type/{code}', params] as const
}

export function getV1UaTypeCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.ua.type>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.ua.type>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.ua.type>[0],
  options?: Parameters<ReturnType<typeof client.v1.ua.type>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.ua.type>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1UaTypeCodeQueryKey>
  >({
    queryKey: getV1UaTypeCodeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.ua
        .type(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1UaTypeCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.ua.type>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.ua.type>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.ua.type>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.ua.type>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UaTypeCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.ua.type>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1UaTypeCodeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1UaTypeCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.ua.type>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.ua.type>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.ua.type>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.ua.type>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UaTypeCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.ua.type>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1UaTypeCodeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1UaVendorCodeQueryKey(params: Parameters<typeof client.v1.ua.vendor>[0]) {
  return ['v1', '/v1/ua/vendor/{code}', params] as const
}

export function getV1UaVendorCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.ua.vendor>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.ua.vendor>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.ua.vendor>[0],
  options?: Parameters<ReturnType<typeof client.v1.ua.vendor>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.ua.vendor>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1UaVendorCodeQueryKey>
  >({
    queryKey: getV1UaVendorCodeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.ua
        .vendor(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1UaVendorCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.ua.vendor>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.ua.vendor>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.ua.vendor>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.ua.vendor>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UaVendorCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.ua.vendor>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1UaVendorCodeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1UaVendorCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.ua.vendor>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.ua.vendor>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.ua.vendor>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.ua.vendor>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UaVendorCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.ua.vendor>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1UaVendorCodeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1UaUserAgentUrlencodedQueryKey(params: Parameters<typeof client.v1.ua>[0]) {
  return ['v1', '/v1/ua/{user_agent_urlencoded}', params] as const
}

export function getV1UaUserAgentUrlencodedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.ua>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.ua>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.ua>[0],
  options?: Parameters<ReturnType<typeof client.v1.ua>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1.ua>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1UaUserAgentUrlencodedQueryKey>
  >({
    queryKey: getV1UaUserAgentUrlencodedQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .ua(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1UaUserAgentUrlencoded<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.ua>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.ua>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.ua>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.ua>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UaUserAgentUrlencodedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.ua>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1UaUserAgentUrlencodedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1UaUserAgentUrlencoded<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.ua>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.ua>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.ua>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.ua>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UaUserAgentUrlencodedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.ua>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1UaUserAgentUrlencodedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
