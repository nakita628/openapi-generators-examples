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

export function getPosKey() {
  return ['pos'] as const
}

export function getPosItemsQueryKey(options: Parameters<typeof client.pos.items.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pos', '/pos/items', keyArgs] as const
}

export function getPosItemsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.pos.items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pos.items.get>>['error'], null>,
>(options: Parameters<typeof client.pos.items.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.pos.items.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPosItemsQueryKey>
  >({
    queryKey: getPosItemsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pos.items.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePosItems<
  TData = Extract<Awaited<ReturnType<typeof client.pos.items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pos.items.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pos.items.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPosItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pos.items.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPosItemsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePosItems<
  TData = Extract<Awaited<ReturnType<typeof client.pos.items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pos.items.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pos.items.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPosItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pos.items.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPosItemsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPosItemsMutationKey() {
  return ['pos', '/pos/items', 'POST'] as const
}

export function getPostPosItemsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.pos.items.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.pos.items.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.pos.items.post>[0]
      options: Parameters<typeof client.pos.items.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPosItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pos.items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPosItems<
  TError = Exclude<Awaited<ReturnType<typeof client.pos.items.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.pos.items.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.pos.items.post>[0]
          options: Parameters<typeof client.pos.items.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPosItemsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPosItemsIdQueryKey(
  params: Parameters<typeof client.pos.items>[0],
  options: Parameters<ReturnType<typeof client.pos.items>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pos', '/pos/items/{id}', params, keyArgs] as const
}

export function getPosItemsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pos.items>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pos.items>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.pos.items>[0],
  options: Parameters<ReturnType<typeof client.pos.items>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pos.items>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPosItemsIdQueryKey>
  >({
    queryKey: getPosItemsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pos
        .items(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePosItemsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pos.items>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pos.items>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.pos.items>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pos.items>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPosItemsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.pos.items>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPosItemsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePosItemsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pos.items>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pos.items>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.pos.items>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pos.items>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPosItemsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.pos.items>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPosItemsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeletePosItemsIdMutationKey() {
  return ['pos', '/pos/items/{id}', 'DELETE'] as const
}

export function getDeletePosItemsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pos.items>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.pos.items>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pos.items>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.pos.items>['delete']>[0]
      options: Parameters<ReturnType<typeof client.pos.items>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePosItemsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pos.items(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePosItemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pos.items>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.pos.items>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pos.items>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.pos.items>['delete']>[0]
          options: Parameters<ReturnType<typeof client.pos.items>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePosItemsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchPosItemsIdMutationKey() {
  return ['pos', '/pos/items/{id}', 'PATCH'] as const
}

export function getPatchPosItemsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pos.items>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.pos.items>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pos.items>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.pos.items>['patch']>[0]
      options: Parameters<ReturnType<typeof client.pos.items>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPosItemsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pos.items(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPosItemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pos.items>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.pos.items>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pos.items>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.pos.items>['patch']>[0]
          options: Parameters<ReturnType<typeof client.pos.items>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPosItemsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPosLocationsQueryKey(options: Parameters<typeof client.pos.locations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pos', '/pos/locations', keyArgs] as const
}

export function getPosLocationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.pos.locations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pos.locations.get>>['error'], null>,
>(options: Parameters<typeof client.pos.locations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.pos.locations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPosLocationsQueryKey>
  >({
    queryKey: getPosLocationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pos.locations.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePosLocations<
  TData = Extract<Awaited<ReturnType<typeof client.pos.locations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pos.locations.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pos.locations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPosLocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pos.locations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPosLocationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePosLocations<
  TData = Extract<Awaited<ReturnType<typeof client.pos.locations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pos.locations.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pos.locations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPosLocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pos.locations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPosLocationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPosLocationsMutationKey() {
  return ['pos', '/pos/locations', 'POST'] as const
}

export function getPostPosLocationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.pos.locations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.pos.locations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.pos.locations.post>[0]
      options: Parameters<typeof client.pos.locations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPosLocationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pos.locations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPosLocations<
  TError = Exclude<Awaited<ReturnType<typeof client.pos.locations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.pos.locations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.pos.locations.post>[0]
          options: Parameters<typeof client.pos.locations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPosLocationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPosLocationsIdQueryKey(
  params: Parameters<typeof client.pos.locations>[0],
  options: Parameters<ReturnType<typeof client.pos.locations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pos', '/pos/locations/{id}', params, keyArgs] as const
}

export function getPosLocationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pos.locations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pos.locations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pos.locations>[0],
  options: Parameters<ReturnType<typeof client.pos.locations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pos.locations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPosLocationsIdQueryKey>
  >({
    queryKey: getPosLocationsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pos
        .locations(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePosLocationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pos.locations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pos.locations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pos.locations>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pos.locations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPosLocationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.pos.locations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPosLocationsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePosLocationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pos.locations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pos.locations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pos.locations>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pos.locations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPosLocationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.pos.locations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPosLocationsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeletePosLocationsIdMutationKey() {
  return ['pos', '/pos/locations/{id}', 'DELETE'] as const
}

export function getDeletePosLocationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pos.locations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.pos.locations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pos.locations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.pos.locations>['delete']>[0]
      options: Parameters<ReturnType<typeof client.pos.locations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePosLocationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pos.locations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePosLocationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pos.locations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.pos.locations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pos.locations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.pos.locations>['delete']>[0]
          options: Parameters<ReturnType<typeof client.pos.locations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePosLocationsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchPosLocationsIdMutationKey() {
  return ['pos', '/pos/locations/{id}', 'PATCH'] as const
}

export function getPatchPosLocationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pos.locations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.pos.locations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pos.locations>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.pos.locations>['patch']>[0]
      options: Parameters<ReturnType<typeof client.pos.locations>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPosLocationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pos.locations(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPosLocationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pos.locations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.pos.locations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pos.locations>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.pos.locations>['patch']>[0]
          options: Parameters<ReturnType<typeof client.pos.locations>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPosLocationsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPosMerchantsQueryKey(options: Parameters<typeof client.pos.merchants.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pos', '/pos/merchants', keyArgs] as const
}

export function getPosMerchantsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.pos.merchants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pos.merchants.get>>['error'], null>,
>(options: Parameters<typeof client.pos.merchants.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.pos.merchants.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPosMerchantsQueryKey>
  >({
    queryKey: getPosMerchantsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pos.merchants.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePosMerchants<
  TData = Extract<Awaited<ReturnType<typeof client.pos.merchants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pos.merchants.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pos.merchants.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPosMerchantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pos.merchants.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPosMerchantsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePosMerchants<
  TData = Extract<Awaited<ReturnType<typeof client.pos.merchants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pos.merchants.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pos.merchants.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPosMerchantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pos.merchants.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPosMerchantsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPosMerchantsMutationKey() {
  return ['pos', '/pos/merchants', 'POST'] as const
}

export function getPostPosMerchantsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.pos.merchants.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.pos.merchants.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.pos.merchants.post>[0]
      options: Parameters<typeof client.pos.merchants.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPosMerchantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pos.merchants.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPosMerchants<
  TError = Exclude<Awaited<ReturnType<typeof client.pos.merchants.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.pos.merchants.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.pos.merchants.post>[0]
          options: Parameters<typeof client.pos.merchants.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPosMerchantsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPosMerchantsIdQueryKey(
  params: Parameters<typeof client.pos.merchants>[0],
  options: Parameters<ReturnType<typeof client.pos.merchants>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pos', '/pos/merchants/{id}', params, keyArgs] as const
}

export function getPosMerchantsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pos.merchants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pos.merchants>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pos.merchants>[0],
  options: Parameters<ReturnType<typeof client.pos.merchants>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pos.merchants>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPosMerchantsIdQueryKey>
  >({
    queryKey: getPosMerchantsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pos
        .merchants(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePosMerchantsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pos.merchants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pos.merchants>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pos.merchants>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pos.merchants>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPosMerchantsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.pos.merchants>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPosMerchantsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePosMerchantsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pos.merchants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pos.merchants>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pos.merchants>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pos.merchants>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPosMerchantsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.pos.merchants>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPosMerchantsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeletePosMerchantsIdMutationKey() {
  return ['pos', '/pos/merchants/{id}', 'DELETE'] as const
}

export function getDeletePosMerchantsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pos.merchants>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.pos.merchants>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pos.merchants>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.pos.merchants>['delete']>[0]
      options: Parameters<ReturnType<typeof client.pos.merchants>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePosMerchantsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pos.merchants(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePosMerchantsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pos.merchants>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.pos.merchants>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pos.merchants>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.pos.merchants>['delete']>[0]
          options: Parameters<ReturnType<typeof client.pos.merchants>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePosMerchantsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchPosMerchantsIdMutationKey() {
  return ['pos', '/pos/merchants/{id}', 'PATCH'] as const
}

export function getPatchPosMerchantsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pos.merchants>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.pos.merchants>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pos.merchants>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.pos.merchants>['patch']>[0]
      options: Parameters<ReturnType<typeof client.pos.merchants>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPosMerchantsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pos.merchants(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPosMerchantsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pos.merchants>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.pos.merchants>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pos.merchants>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.pos.merchants>['patch']>[0]
          options: Parameters<ReturnType<typeof client.pos.merchants>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPosMerchantsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPosModifierGroupsQueryKey(
  options: Parameters<(typeof client.pos)['modifier-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pos', '/pos/modifier-groups', keyArgs] as const
}

export function getPosModifierGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.pos)['modifier-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.pos)['modifier-groups']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.pos)['modifier-groups']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.pos)['modifier-groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPosModifierGroupsQueryKey>
  >({
    queryKey: getPosModifierGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pos['modifier-groups'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePosModifierGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client.pos)['modifier-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.pos)['modifier-groups']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.pos)['modifier-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPosModifierGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.pos)['modifier-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPosModifierGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePosModifierGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client.pos)['modifier-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.pos)['modifier-groups']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.pos)['modifier-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPosModifierGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.pos)['modifier-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPosModifierGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPosModifierGroupsMutationKey() {
  return ['pos', '/pos/modifier-groups', 'POST'] as const
}

export function getPostPosModifierGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.pos)['modifier-groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.pos)['modifier-groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.pos)['modifier-groups']['post']>[0]
      options: Parameters<(typeof client.pos)['modifier-groups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPosModifierGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pos['modifier-groups'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPosModifierGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.pos)['modifier-groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.pos)['modifier-groups']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.pos)['modifier-groups']['post']>[0]
          options: Parameters<(typeof client.pos)['modifier-groups']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPosModifierGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPosModifierGroupsIdQueryKey(
  params: Parameters<(typeof client.pos)['modifier-groups']>[0],
  options: Parameters<ReturnType<(typeof client.pos)['modifier-groups']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pos', '/pos/modifier-groups/{id}', params, keyArgs] as const
}

export function getPosModifierGroupsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.pos)['modifier-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.pos)['modifier-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.pos)['modifier-groups']>[0],
  options: Parameters<ReturnType<(typeof client.pos)['modifier-groups']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.pos)['modifier-groups']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPosModifierGroupsIdQueryKey>
  >({
    queryKey: getPosModifierGroupsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pos['modifier-groups'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePosModifierGroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.pos)['modifier-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.pos)['modifier-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.pos)['modifier-groups']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.pos)['modifier-groups']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPosModifierGroupsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.pos)['modifier-groups']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getPosModifierGroupsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePosModifierGroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.pos)['modifier-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.pos)['modifier-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.pos)['modifier-groups']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.pos)['modifier-groups']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPosModifierGroupsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.pos)['modifier-groups']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getPosModifierGroupsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeletePosModifierGroupsIdMutationKey() {
  return ['pos', '/pos/modifier-groups/{id}', 'DELETE'] as const
}

export function getDeletePosModifierGroupsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.pos)['modifier-groups']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.pos)['modifier-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.pos)['modifier-groups']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.pos)['modifier-groups']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client.pos)['modifier-groups']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePosModifierGroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pos['modifier-groups'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePosModifierGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.pos)['modifier-groups']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.pos)['modifier-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.pos)['modifier-groups']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.pos)['modifier-groups']>['delete']>[0]
          options: Parameters<ReturnType<(typeof client.pos)['modifier-groups']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePosModifierGroupsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchPosModifierGroupsIdMutationKey() {
  return ['pos', '/pos/modifier-groups/{id}', 'PATCH'] as const
}

export function getPatchPosModifierGroupsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.pos)['modifier-groups']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.pos)['modifier-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.pos)['modifier-groups']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.pos)['modifier-groups']>['patch']>[0]
      options: Parameters<ReturnType<(typeof client.pos)['modifier-groups']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPosModifierGroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pos['modifier-groups'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPosModifierGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.pos)['modifier-groups']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.pos)['modifier-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.pos)['modifier-groups']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.pos)['modifier-groups']>['patch']>[0]
          options: Parameters<ReturnType<(typeof client.pos)['modifier-groups']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPosModifierGroupsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPosModifiersQueryKey(options: Parameters<typeof client.pos.modifiers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pos', '/pos/modifiers', keyArgs] as const
}

export function getPosModifiersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.pos.modifiers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pos.modifiers.get>>['error'], null>,
>(options: Parameters<typeof client.pos.modifiers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.pos.modifiers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPosModifiersQueryKey>
  >({
    queryKey: getPosModifiersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pos.modifiers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePosModifiers<
  TData = Extract<Awaited<ReturnType<typeof client.pos.modifiers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pos.modifiers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pos.modifiers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPosModifiersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pos.modifiers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPosModifiersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePosModifiers<
  TData = Extract<Awaited<ReturnType<typeof client.pos.modifiers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pos.modifiers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pos.modifiers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPosModifiersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pos.modifiers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPosModifiersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPosModifiersMutationKey() {
  return ['pos', '/pos/modifiers', 'POST'] as const
}

export function getPostPosModifiersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.pos.modifiers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.pos.modifiers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.pos.modifiers.post>[0]
      options: Parameters<typeof client.pos.modifiers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPosModifiersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pos.modifiers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPosModifiers<
  TError = Exclude<Awaited<ReturnType<typeof client.pos.modifiers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.pos.modifiers.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.pos.modifiers.post>[0]
          options: Parameters<typeof client.pos.modifiers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPosModifiersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPosModifiersIdQueryKey(
  params: Parameters<typeof client.pos.modifiers>[0],
  options: Parameters<ReturnType<typeof client.pos.modifiers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pos', '/pos/modifiers/{id}', params, keyArgs] as const
}

export function getPosModifiersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pos.modifiers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pos.modifiers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pos.modifiers>[0],
  options: Parameters<ReturnType<typeof client.pos.modifiers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pos.modifiers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPosModifiersIdQueryKey>
  >({
    queryKey: getPosModifiersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pos
        .modifiers(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePosModifiersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pos.modifiers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pos.modifiers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pos.modifiers>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pos.modifiers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPosModifiersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.pos.modifiers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPosModifiersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePosModifiersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pos.modifiers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pos.modifiers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pos.modifiers>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pos.modifiers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPosModifiersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.pos.modifiers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPosModifiersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeletePosModifiersIdMutationKey() {
  return ['pos', '/pos/modifiers/{id}', 'DELETE'] as const
}

export function getDeletePosModifiersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pos.modifiers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.pos.modifiers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pos.modifiers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.pos.modifiers>['delete']>[0]
      options: Parameters<ReturnType<typeof client.pos.modifiers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePosModifiersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pos.modifiers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePosModifiersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pos.modifiers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.pos.modifiers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pos.modifiers>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.pos.modifiers>['delete']>[0]
          options: Parameters<ReturnType<typeof client.pos.modifiers>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePosModifiersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchPosModifiersIdMutationKey() {
  return ['pos', '/pos/modifiers/{id}', 'PATCH'] as const
}

export function getPatchPosModifiersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pos.modifiers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.pos.modifiers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pos.modifiers>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.pos.modifiers>['patch']>[0]
      options: Parameters<ReturnType<typeof client.pos.modifiers>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPosModifiersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pos.modifiers(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPosModifiersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pos.modifiers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.pos.modifiers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pos.modifiers>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.pos.modifiers>['patch']>[0]
          options: Parameters<ReturnType<typeof client.pos.modifiers>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPosModifiersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPosOrderTypesQueryKey(
  options: Parameters<(typeof client.pos)['order-types']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pos', '/pos/order-types', keyArgs] as const
}

export function getPosOrderTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.pos)['order-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.pos)['order-types']['get']>>['error'], null>,
>(options: Parameters<(typeof client.pos)['order-types']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.pos)['order-types']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPosOrderTypesQueryKey>
  >({
    queryKey: getPosOrderTypesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pos['order-types'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePosOrderTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.pos)['order-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.pos)['order-types']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.pos)['order-types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPosOrderTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.pos)['order-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPosOrderTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePosOrderTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.pos)['order-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.pos)['order-types']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.pos)['order-types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPosOrderTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.pos)['order-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPosOrderTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPosOrderTypesMutationKey() {
  return ['pos', '/pos/order-types', 'POST'] as const
}

export function getPostPosOrderTypesMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.pos)['order-types']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.pos)['order-types']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.pos)['order-types']['post']>[0]
      options: Parameters<(typeof client.pos)['order-types']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPosOrderTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pos['order-types'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPosOrderTypes<
  TError = Exclude<Awaited<ReturnType<(typeof client.pos)['order-types']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.pos)['order-types']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.pos)['order-types']['post']>[0]
          options: Parameters<(typeof client.pos)['order-types']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPosOrderTypesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPosOrderTypesIdQueryKey(
  params: Parameters<(typeof client.pos)['order-types']>[0],
  options: Parameters<ReturnType<(typeof client.pos)['order-types']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pos', '/pos/order-types/{id}', params, keyArgs] as const
}

export function getPosOrderTypesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.pos)['order-types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.pos)['order-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.pos)['order-types']>[0],
  options: Parameters<ReturnType<(typeof client.pos)['order-types']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.pos)['order-types']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPosOrderTypesIdQueryKey>
  >({
    queryKey: getPosOrderTypesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pos['order-types'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePosOrderTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.pos)['order-types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.pos)['order-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.pos)['order-types']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.pos)['order-types']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPosOrderTypesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.pos)['order-types']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPosOrderTypesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePosOrderTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.pos)['order-types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.pos)['order-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.pos)['order-types']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.pos)['order-types']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPosOrderTypesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.pos)['order-types']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPosOrderTypesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeletePosOrderTypesIdMutationKey() {
  return ['pos', '/pos/order-types/{id}', 'DELETE'] as const
}

export function getDeletePosOrderTypesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.pos)['order-types']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.pos)['order-types']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.pos)['order-types']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.pos)['order-types']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client.pos)['order-types']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePosOrderTypesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pos['order-types'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePosOrderTypesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.pos)['order-types']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.pos)['order-types']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.pos)['order-types']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.pos)['order-types']>['delete']>[0]
          options: Parameters<ReturnType<(typeof client.pos)['order-types']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePosOrderTypesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchPosOrderTypesIdMutationKey() {
  return ['pos', '/pos/order-types/{id}', 'PATCH'] as const
}

export function getPatchPosOrderTypesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.pos)['order-types']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.pos)['order-types']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.pos)['order-types']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.pos)['order-types']>['patch']>[0]
      options: Parameters<ReturnType<(typeof client.pos)['order-types']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPosOrderTypesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pos['order-types'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPosOrderTypesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.pos)['order-types']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.pos)['order-types']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.pos)['order-types']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.pos)['order-types']>['patch']>[0]
          options: Parameters<ReturnType<(typeof client.pos)['order-types']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPosOrderTypesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPosOrdersQueryKey(options: Parameters<typeof client.pos.orders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pos', '/pos/orders', keyArgs] as const
}

export function getPosOrdersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.pos.orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pos.orders.get>>['error'], null>,
>(options: Parameters<typeof client.pos.orders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.pos.orders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPosOrdersQueryKey>
  >({
    queryKey: getPosOrdersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pos.orders.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePosOrders<
  TData = Extract<Awaited<ReturnType<typeof client.pos.orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pos.orders.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pos.orders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPosOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pos.orders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPosOrdersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePosOrders<
  TData = Extract<Awaited<ReturnType<typeof client.pos.orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pos.orders.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pos.orders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPosOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pos.orders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPosOrdersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPosOrdersMutationKey() {
  return ['pos', '/pos/orders', 'POST'] as const
}

export function getPostPosOrdersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.pos.orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.pos.orders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.pos.orders.post>[0]
      options: Parameters<typeof client.pos.orders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPosOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pos.orders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPosOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.pos.orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.pos.orders.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.pos.orders.post>[0]
          options: Parameters<typeof client.pos.orders.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPosOrdersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPosOrdersIdQueryKey(
  params: Parameters<typeof client.pos.orders>[0],
  options: Parameters<ReturnType<typeof client.pos.orders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pos', '/pos/orders/{id}', params, keyArgs] as const
}

export function getPosOrdersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pos.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pos.orders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.pos.orders>[0],
  options: Parameters<ReturnType<typeof client.pos.orders>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pos.orders>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPosOrdersIdQueryKey>
  >({
    queryKey: getPosOrdersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pos
        .orders(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePosOrdersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pos.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pos.orders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.pos.orders>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pos.orders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPosOrdersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.pos.orders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPosOrdersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePosOrdersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pos.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pos.orders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.pos.orders>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pos.orders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPosOrdersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.pos.orders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPosOrdersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeletePosOrdersIdMutationKey() {
  return ['pos', '/pos/orders/{id}', 'DELETE'] as const
}

export function getDeletePosOrdersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pos.orders>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.pos.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pos.orders>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.pos.orders>['delete']>[0]
      options: Parameters<ReturnType<typeof client.pos.orders>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePosOrdersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pos.orders(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePosOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pos.orders>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.pos.orders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pos.orders>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.pos.orders>['delete']>[0]
          options: Parameters<ReturnType<typeof client.pos.orders>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePosOrdersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchPosOrdersIdMutationKey() {
  return ['pos', '/pos/orders/{id}', 'PATCH'] as const
}

export function getPatchPosOrdersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pos.orders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.pos.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pos.orders>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.pos.orders>['patch']>[0]
      options: Parameters<ReturnType<typeof client.pos.orders>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPosOrdersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pos.orders(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPosOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pos.orders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.pos.orders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pos.orders>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.pos.orders>['patch']>[0]
          options: Parameters<ReturnType<typeof client.pos.orders>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPosOrdersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPosOrdersIdPayMutationKey() {
  return ['pos', '/pos/orders/{id}/pay', 'POST'] as const
}

export function getPostPosOrdersIdPayMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pos.orders>['pay']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.pos.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pos.orders>['pay']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.pos.orders>['pay']['post']>[0]
      options: Parameters<ReturnType<typeof client.pos.orders>['pay']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPosOrdersIdPayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pos.orders(params).pay.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPosOrdersIdPay<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pos.orders>['pay']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.pos.orders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pos.orders>['pay']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.pos.orders>['pay']['post']>[0]
          options: Parameters<ReturnType<typeof client.pos.orders>['pay']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPosOrdersIdPayMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPosPaymentsQueryKey(options: Parameters<typeof client.pos.payments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pos', '/pos/payments', keyArgs] as const
}

export function getPosPaymentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.pos.payments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pos.payments.get>>['error'], null>,
>(options: Parameters<typeof client.pos.payments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.pos.payments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPosPaymentsQueryKey>
  >({
    queryKey: getPosPaymentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pos.payments.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePosPayments<
  TData = Extract<Awaited<ReturnType<typeof client.pos.payments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pos.payments.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pos.payments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPosPaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pos.payments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPosPaymentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePosPayments<
  TData = Extract<Awaited<ReturnType<typeof client.pos.payments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pos.payments.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pos.payments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPosPaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pos.payments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPosPaymentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPosPaymentsMutationKey() {
  return ['pos', '/pos/payments', 'POST'] as const
}

export function getPostPosPaymentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.pos.payments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.pos.payments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.pos.payments.post>[0]
      options: Parameters<typeof client.pos.payments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPosPaymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pos.payments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPosPayments<
  TError = Exclude<Awaited<ReturnType<typeof client.pos.payments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.pos.payments.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.pos.payments.post>[0]
          options: Parameters<typeof client.pos.payments.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPosPaymentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPosPaymentsIdQueryKey(
  params: Parameters<typeof client.pos.payments>[0],
  options: Parameters<ReturnType<typeof client.pos.payments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pos', '/pos/payments/{id}', params, keyArgs] as const
}

export function getPosPaymentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pos.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pos.payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pos.payments>[0],
  options: Parameters<ReturnType<typeof client.pos.payments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pos.payments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPosPaymentsIdQueryKey>
  >({
    queryKey: getPosPaymentsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pos
        .payments(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePosPaymentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pos.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pos.payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pos.payments>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pos.payments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPosPaymentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.pos.payments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPosPaymentsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePosPaymentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pos.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pos.payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pos.payments>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pos.payments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPosPaymentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.pos.payments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPosPaymentsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeletePosPaymentsIdMutationKey() {
  return ['pos', '/pos/payments/{id}', 'DELETE'] as const
}

export function getDeletePosPaymentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pos.payments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.pos.payments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pos.payments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.pos.payments>['delete']>[0]
      options: Parameters<ReturnType<typeof client.pos.payments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePosPaymentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pos.payments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePosPaymentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pos.payments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.pos.payments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pos.payments>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.pos.payments>['delete']>[0]
          options: Parameters<ReturnType<typeof client.pos.payments>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePosPaymentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchPosPaymentsIdMutationKey() {
  return ['pos', '/pos/payments/{id}', 'PATCH'] as const
}

export function getPatchPosPaymentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pos.payments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.pos.payments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pos.payments>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.pos.payments>['patch']>[0]
      options: Parameters<ReturnType<typeof client.pos.payments>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPosPaymentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pos.payments(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPosPaymentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pos.payments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.pos.payments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pos.payments>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.pos.payments>['patch']>[0]
          options: Parameters<ReturnType<typeof client.pos.payments>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPosPaymentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPosTendersQueryKey(options: Parameters<typeof client.pos.tenders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pos', '/pos/tenders', keyArgs] as const
}

export function getPosTendersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.pos.tenders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pos.tenders.get>>['error'], null>,
>(options: Parameters<typeof client.pos.tenders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.pos.tenders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPosTendersQueryKey>
  >({
    queryKey: getPosTendersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pos.tenders.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePosTenders<
  TData = Extract<Awaited<ReturnType<typeof client.pos.tenders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pos.tenders.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pos.tenders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPosTendersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pos.tenders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPosTendersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePosTenders<
  TData = Extract<Awaited<ReturnType<typeof client.pos.tenders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pos.tenders.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pos.tenders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPosTendersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pos.tenders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPosTendersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPosTendersMutationKey() {
  return ['pos', '/pos/tenders', 'POST'] as const
}

export function getPostPosTendersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.pos.tenders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.pos.tenders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.pos.tenders.post>[0]
      options: Parameters<typeof client.pos.tenders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPosTendersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pos.tenders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPosTenders<
  TError = Exclude<Awaited<ReturnType<typeof client.pos.tenders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.pos.tenders.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.pos.tenders.post>[0]
          options: Parameters<typeof client.pos.tenders.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPosTendersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPosTendersIdQueryKey(
  params: Parameters<typeof client.pos.tenders>[0],
  options: Parameters<ReturnType<typeof client.pos.tenders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pos', '/pos/tenders/{id}', params, keyArgs] as const
}

export function getPosTendersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pos.tenders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pos.tenders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pos.tenders>[0],
  options: Parameters<ReturnType<typeof client.pos.tenders>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pos.tenders>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPosTendersIdQueryKey>
  >({
    queryKey: getPosTendersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pos
        .tenders(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePosTendersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pos.tenders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pos.tenders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pos.tenders>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pos.tenders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPosTendersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.pos.tenders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPosTendersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePosTendersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pos.tenders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pos.tenders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pos.tenders>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pos.tenders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPosTendersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.pos.tenders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPosTendersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeletePosTendersIdMutationKey() {
  return ['pos', '/pos/tenders/{id}', 'DELETE'] as const
}

export function getDeletePosTendersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pos.tenders>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.pos.tenders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pos.tenders>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.pos.tenders>['delete']>[0]
      options: Parameters<ReturnType<typeof client.pos.tenders>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePosTendersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pos.tenders(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePosTendersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pos.tenders>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.pos.tenders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pos.tenders>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.pos.tenders>['delete']>[0]
          options: Parameters<ReturnType<typeof client.pos.tenders>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePosTendersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchPosTendersIdMutationKey() {
  return ['pos', '/pos/tenders/{id}', 'PATCH'] as const
}

export function getPatchPosTendersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pos.tenders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.pos.tenders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pos.tenders>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.pos.tenders>['patch']>[0]
      options: Parameters<ReturnType<typeof client.pos.tenders>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPosTendersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pos.tenders(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPosTendersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pos.tenders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.pos.tenders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pos.tenders>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.pos.tenders>['patch']>[0]
          options: Parameters<ReturnType<typeof client.pos.tenders>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPosTendersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
