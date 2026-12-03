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

export function getV1KeysApiCurrentSerialQueryKey(
  params: Parameters<typeof client.v1.KeysApi.Current>[0],
) {
  return ['v1', '/v1/KeysApi/Current/{serial}', params] as const
}

export function getV1KeysApiCurrentSerialQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Current>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Current>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.KeysApi.Current>[0],
  options?: Parameters<ReturnType<typeof client.v1.KeysApi.Current>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Current>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1KeysApiCurrentSerialQueryKey>
  >({
    queryKey: getV1KeysApiCurrentSerialQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.KeysApi.Current(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1KeysApiCurrentSerial<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Current>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Current>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.KeysApi.Current>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Current>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1KeysApiCurrentSerialQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.KeysApi.Current>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1KeysApiCurrentSerialQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1KeysApiCurrentSerial<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Current>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Current>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.KeysApi.Current>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Current>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1KeysApiCurrentSerialQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.KeysApi.Current>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1KeysApiCurrentSerialQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1KeysApiCustomSerialQueryKey(
  params: Parameters<typeof client.v1.KeysApi.Custom>[0],
) {
  return ['v1', '/v1/KeysApi/Custom/{serial}', params] as const
}

export function getV1KeysApiCustomSerialQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Custom>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Custom>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.KeysApi.Custom>[0],
  options?: Parameters<ReturnType<typeof client.v1.KeysApi.Custom>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Custom>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1KeysApiCustomSerialQueryKey>
  >({
    queryKey: getV1KeysApiCustomSerialQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.KeysApi.Custom(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1KeysApiCustomSerial<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Custom>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Custom>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.KeysApi.Custom>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Custom>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1KeysApiCustomSerialQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.KeysApi.Custom>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1KeysApiCustomSerialQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1KeysApiCustomSerial<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Custom>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Custom>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.KeysApi.Custom>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Custom>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1KeysApiCustomSerialQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.KeysApi.Custom>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1KeysApiCustomSerialQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1KeysApiExpirySerialQueryKey(
  params: Parameters<typeof client.v1.KeysApi.Expiry>[0],
) {
  return ['v1', '/v1/KeysApi/Expiry/{serial}', params] as const
}

export function getV1KeysApiExpirySerialQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Expiry>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Expiry>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.KeysApi.Expiry>[0],
  options?: Parameters<ReturnType<typeof client.v1.KeysApi.Expiry>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Expiry>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1KeysApiExpirySerialQueryKey>
  >({
    queryKey: getV1KeysApiExpirySerialQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.KeysApi.Expiry(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1KeysApiExpirySerial<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Expiry>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Expiry>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.KeysApi.Expiry>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Expiry>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1KeysApiExpirySerialQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.KeysApi.Expiry>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1KeysApiExpirySerialQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1KeysApiExpirySerial<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Expiry>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Expiry>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.KeysApi.Expiry>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Expiry>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1KeysApiExpirySerialQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.KeysApi.Expiry>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1KeysApiExpirySerialQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1KeysApiFindSerialQueryKey(
  params: Parameters<typeof client.v1.KeysApi.Find>[0],
) {
  return ['v1', '/v1/KeysApi/Find/{serial}', params] as const
}

export function getV1KeysApiFindSerialQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Find>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Find>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.KeysApi.Find>[0],
  options?: Parameters<ReturnType<typeof client.v1.KeysApi.Find>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Find>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1KeysApiFindSerialQueryKey>
  >({
    queryKey: getV1KeysApiFindSerialQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.KeysApi.Find(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1KeysApiFindSerial<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Find>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Find>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.KeysApi.Find>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Find>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1KeysApiFindSerialQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.KeysApi.Find>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1KeysApiFindSerialQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1KeysApiFindSerial<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Find>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Find>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.KeysApi.Find>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Find>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1KeysApiFindSerialQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.KeysApi.Find>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1KeysApiFindSerialQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1ProductsApiMutationKey() {
  return ['v1', '/v1/ProductsApi', 'POST'] as const
}

export function getPostV1ProductsApiMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ProductsApi.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.ProductsApi.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.ProductsApi.post>[0]
      options?: Parameters<typeof client.v1.ProductsApi.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProductsApiMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.ProductsApi.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProductsApi<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ProductsApi.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.ProductsApi.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.ProductsApi.post>[0]
          options?: Parameters<typeof client.v1.ProductsApi.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ProductsApiMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1ProductsApiMutationKey() {
  return ['v1', '/v1/ProductsApi', 'PATCH'] as const
}

export function getPatchV1ProductsApiMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ProductsApi.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.ProductsApi.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.ProductsApi.patch>[0]
      options?: Parameters<typeof client.v1.ProductsApi.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1ProductsApiMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.ProductsApi.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1ProductsApi<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ProductsApi.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.ProductsApi.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.ProductsApi.patch>[0]
          options?: Parameters<typeof client.v1.ProductsApi.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1ProductsApiMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1ProductsApiCountMutationKey() {
  return ['v1', '/v1/ProductsApi/Count', 'POST'] as const
}

export function getPostV1ProductsApiCountMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ProductsApi.Count.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.ProductsApi.Count.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.ProductsApi.Count.post>[0]
      options?: Parameters<typeof client.v1.ProductsApi.Count.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProductsApiCountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.ProductsApi.Count.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProductsApiCount<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ProductsApi.Count.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.ProductsApi.Count.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.ProductsApi.Count.post>[0]
          options?: Parameters<typeof client.v1.ProductsApi.Count.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ProductsApiCountMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1ProductsApiFindMutationKey() {
  return ['v1', '/v1/ProductsApi/Find', 'POST'] as const
}

export function getPostV1ProductsApiFindMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ProductsApi.Find.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.ProductsApi.Find.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.ProductsApi.Find.post>[0]
      options?: Parameters<typeof client.v1.ProductsApi.Find.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProductsApiFindMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.ProductsApi.Find.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProductsApiFind<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ProductsApi.Find.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.ProductsApi.Find.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.ProductsApi.Find.post>[0]
          options?: Parameters<typeof client.v1.ProductsApi.Find.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ProductsApiFindMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1ProductsApiListMutationKey() {
  return ['v1', '/v1/ProductsApi/List', 'POST'] as const
}

export function getPostV1ProductsApiListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ProductsApi.List.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.ProductsApi.List.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.ProductsApi.List.post>[0]
      options?: Parameters<typeof client.v1.ProductsApi.List.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProductsApiListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.ProductsApi.List.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProductsApiList<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ProductsApi.List.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.ProductsApi.List.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.ProductsApi.List.post>[0]
          options?: Parameters<typeof client.v1.ProductsApi.List.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ProductsApiListMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1ProductsApiSaveMutationKey() {
  return ['v1', '/v1/ProductsApi/Save', 'POST'] as const
}

export function getPostV1ProductsApiSaveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ProductsApi.Save.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.ProductsApi.Save.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.ProductsApi.Save.post>[0]
      options?: Parameters<typeof client.v1.ProductsApi.Save.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProductsApiSaveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.ProductsApi.Save.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProductsApiSave<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ProductsApi.Save.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.ProductsApi.Save.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.ProductsApi.Save.post>[0]
          options?: Parameters<typeof client.v1.ProductsApi.Save.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ProductsApiSaveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1ProductsApiSerialMutationKey() {
  return ['v1', '/v1/ProductsApi/{serial}', 'POST'] as const
}

export function getPostV1ProductsApiSerialMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.ProductsApi>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.ProductsApi>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.ProductsApi>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.ProductsApi>['post']>[0]
      options: Parameters<ReturnType<typeof client.v1.ProductsApi>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProductsApiSerialMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.ProductsApi(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProductsApiSerial<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.ProductsApi>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.ProductsApi>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.ProductsApi>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.ProductsApi>['post']>[0]
          options: Parameters<ReturnType<typeof client.v1.ProductsApi>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ProductsApiSerialMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1ProductsApiSerialMutationKey() {
  return ['v1', '/v1/ProductsApi/{serial}', 'DELETE'] as const
}

export function getDeleteV1ProductsApiSerialMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.ProductsApi>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.ProductsApi>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.ProductsApi>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.ProductsApi>['delete']>[0]
      options: Parameters<ReturnType<typeof client.v1.ProductsApi>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ProductsApiSerialMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.ProductsApi(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ProductsApiSerial<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.ProductsApi>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.ProductsApi>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.ProductsApi>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.ProductsApi>['delete']>[0]
          options: Parameters<ReturnType<typeof client.v1.ProductsApi>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1ProductsApiSerialMutationOptions<TError, TOnMutateResult>(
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

export function getPutV1SubscriptionsApiMutationKey() {
  return ['v1', '/v1/SubscriptionsApi', 'PUT'] as const
}

export function getPutV1SubscriptionsApiMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.SubscriptionsApi.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.SubscriptionsApi.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.SubscriptionsApi.put>[0]
      options?: Parameters<typeof client.v1.SubscriptionsApi.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1SubscriptionsApiMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.SubscriptionsApi.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1SubscriptionsApi<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.SubscriptionsApi.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.SubscriptionsApi.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.SubscriptionsApi.put>[0]
          options?: Parameters<typeof client.v1.SubscriptionsApi.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1SubscriptionsApiMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1SubscriptionsApiMutationKey() {
  return ['v1', '/v1/SubscriptionsApi', 'POST'] as const
}

export function getPostV1SubscriptionsApiMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.SubscriptionsApi.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.SubscriptionsApi.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.SubscriptionsApi.post>[0]
      options?: Parameters<typeof client.v1.SubscriptionsApi.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SubscriptionsApiMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.SubscriptionsApi.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SubscriptionsApi<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.SubscriptionsApi.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.SubscriptionsApi.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.SubscriptionsApi.post>[0]
          options?: Parameters<typeof client.v1.SubscriptionsApi.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1SubscriptionsApiMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1SubscriptionsApiCountMutationKey() {
  return ['v1', '/v1/SubscriptionsApi/Count', 'POST'] as const
}

export function getPostV1SubscriptionsApiCountMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Count.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Count.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.SubscriptionsApi.Count.post>[0]
      options?: Parameters<typeof client.v1.SubscriptionsApi.Count.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SubscriptionsApiCountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.SubscriptionsApi.Count.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SubscriptionsApiCount<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Count.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Count.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.SubscriptionsApi.Count.post>[0]
          options?: Parameters<typeof client.v1.SubscriptionsApi.Count.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1SubscriptionsApiCountMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1SubscriptionsApiDisableMutationKey() {
  return ['v1', '/v1/SubscriptionsApi/Disable', 'POST'] as const
}

export function getPostV1SubscriptionsApiDisableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Disable.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Disable.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.SubscriptionsApi.Disable.post>[0]
      options?: Parameters<typeof client.v1.SubscriptionsApi.Disable.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SubscriptionsApiDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.SubscriptionsApi.Disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SubscriptionsApiDisable<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Disable.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Disable.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.SubscriptionsApi.Disable.post>[0]
          options?: Parameters<typeof client.v1.SubscriptionsApi.Disable.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1SubscriptionsApiDisableMutationOptions<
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

export function getPatchV1SubscriptionsApiDisableMutationKey() {
  return ['v1', '/v1/SubscriptionsApi/Disable', 'PATCH'] as const
}

export function getPatchV1SubscriptionsApiDisableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Disable.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Disable.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.SubscriptionsApi.Disable.patch>[0]
      options?: Parameters<typeof client.v1.SubscriptionsApi.Disable.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1SubscriptionsApiDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.SubscriptionsApi.Disable.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1SubscriptionsApiDisable<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Disable.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Disable.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.SubscriptionsApi.Disable.patch>[0]
          options?: Parameters<typeof client.v1.SubscriptionsApi.Disable.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1SubscriptionsApiDisableMutationOptions<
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

export function getPostV1SubscriptionsApiEnableMutationKey() {
  return ['v1', '/v1/SubscriptionsApi/Enable', 'POST'] as const
}

export function getPostV1SubscriptionsApiEnableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Enable.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Enable.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.SubscriptionsApi.Enable.post>[0]
      options?: Parameters<typeof client.v1.SubscriptionsApi.Enable.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SubscriptionsApiEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.SubscriptionsApi.Enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SubscriptionsApiEnable<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Enable.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Enable.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.SubscriptionsApi.Enable.post>[0]
          options?: Parameters<typeof client.v1.SubscriptionsApi.Enable.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1SubscriptionsApiEnableMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1SubscriptionsApiEnableMutationKey() {
  return ['v1', '/v1/SubscriptionsApi/Enable', 'PATCH'] as const
}

export function getPatchV1SubscriptionsApiEnableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Enable.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Enable.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.SubscriptionsApi.Enable.patch>[0]
      options?: Parameters<typeof client.v1.SubscriptionsApi.Enable.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1SubscriptionsApiEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.SubscriptionsApi.Enable.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1SubscriptionsApiEnable<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Enable.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Enable.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.SubscriptionsApi.Enable.patch>[0]
          options?: Parameters<typeof client.v1.SubscriptionsApi.Enable.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1SubscriptionsApiEnableMutationOptions<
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

export function getPostV1SubscriptionsApiFindMutationKey() {
  return ['v1', '/v1/SubscriptionsApi/Find', 'POST'] as const
}

export function getPostV1SubscriptionsApiFindMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Find.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Find.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.SubscriptionsApi.Find.post>[0]
      options?: Parameters<typeof client.v1.SubscriptionsApi.Find.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SubscriptionsApiFindMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.SubscriptionsApi.Find.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SubscriptionsApiFind<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Find.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Find.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.SubscriptionsApi.Find.post>[0]
          options?: Parameters<typeof client.v1.SubscriptionsApi.Find.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1SubscriptionsApiFindMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1SubscriptionsApiListMutationKey() {
  return ['v1', '/v1/SubscriptionsApi/List', 'POST'] as const
}

export function getPostV1SubscriptionsApiListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.SubscriptionsApi.List.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.SubscriptionsApi.List.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.SubscriptionsApi.List.post>[0]
      options?: Parameters<typeof client.v1.SubscriptionsApi.List.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SubscriptionsApiListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.SubscriptionsApi.List.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SubscriptionsApiList<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.SubscriptionsApi.List.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.SubscriptionsApi.List.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.SubscriptionsApi.List.post>[0]
          options?: Parameters<typeof client.v1.SubscriptionsApi.List.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1SubscriptionsApiListMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1SubscriptionsApiSaveMutationKey() {
  return ['v1', '/v1/SubscriptionsApi/Save', 'POST'] as const
}

export function getPostV1SubscriptionsApiSaveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Save.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Save.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.SubscriptionsApi.Save.post>[0]
      options?: Parameters<typeof client.v1.SubscriptionsApi.Save.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SubscriptionsApiSaveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.SubscriptionsApi.Save.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SubscriptionsApiSave<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Save.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Save.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.SubscriptionsApi.Save.post>[0]
          options?: Parameters<typeof client.v1.SubscriptionsApi.Save.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1SubscriptionsApiSaveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1SubscriptionsApiSerialMutationKey() {
  return ['v1', '/v1/SubscriptionsApi/{serial}', 'POST'] as const
}

export function getPostV1SubscriptionsApiSerialMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.SubscriptionsApi>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.SubscriptionsApi>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.SubscriptionsApi>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.SubscriptionsApi>['post']>[0]
      options: Parameters<ReturnType<typeof client.v1.SubscriptionsApi>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SubscriptionsApiSerialMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.SubscriptionsApi(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SubscriptionsApiSerial<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.SubscriptionsApi>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.SubscriptionsApi>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.SubscriptionsApi>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.SubscriptionsApi>['post']>[0]
          options: Parameters<ReturnType<typeof client.v1.SubscriptionsApi>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1SubscriptionsApiSerialMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1SubscriptionsApiSerialMutationKey() {
  return ['v1', '/v1/SubscriptionsApi/{serial}', 'DELETE'] as const
}

export function getDeleteV1SubscriptionsApiSerialMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.SubscriptionsApi>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.SubscriptionsApi>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.SubscriptionsApi>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.SubscriptionsApi>['delete']>[0]
      options: Parameters<ReturnType<typeof client.v1.SubscriptionsApi>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1SubscriptionsApiSerialMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.SubscriptionsApi(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1SubscriptionsApiSerial<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.SubscriptionsApi>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.SubscriptionsApi>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.SubscriptionsApi>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.SubscriptionsApi>['delete']>[0]
          options: Parameters<ReturnType<typeof client.v1.SubscriptionsApi>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1SubscriptionsApiSerialMutationOptions<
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
