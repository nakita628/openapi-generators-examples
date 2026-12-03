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

export function getV4Key() {
  return ['v4'] as const
}

export function getV4AccountsQueryKey(options?: Parameters<typeof client.v4.accounts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/accounts', keyArgs] as const
}

export function getV4AccountsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v4.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.accounts.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.accounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v4.accounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV4AccountsQueryKey>
  >({
    queryKey: getV4AccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4Accounts<
  TData = Extract<Awaited<ReturnType<typeof client.v4.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4AccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4AccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4Accounts<
  TData = Extract<Awaited<ReturnType<typeof client.v4.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4AccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4AccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV4AccountsMutationKey() {
  return ['v4', '/v4/accounts', 'POST'] as const
}

export function getPostV4AccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v4.accounts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v4.accounts.post>[0]
      options?: Parameters<typeof client.v4.accounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4AccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4Accounts<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v4.accounts.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v4.accounts.post>[0]
          options?: Parameters<typeof client.v4.accounts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4AccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4AttributesQueryKey(options?: Parameters<typeof client.v4.attributes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/attributes', keyArgs] as const
}

export function getV4AttributesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v4.attributes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.attributes.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.attributes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v4.attributes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV4AttributesQueryKey>
  >({
    queryKey: getV4AttributesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.attributes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4Attributes<
  TData = Extract<Awaited<ReturnType<typeof client.v4.attributes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.attributes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.attributes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4AttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.attributes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4AttributesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4Attributes<
  TData = Extract<Awaited<ReturnType<typeof client.v4.attributes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.attributes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.attributes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4AttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.attributes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4AttributesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV4CategoriesQueryKey(options?: Parameters<typeof client.v4.categories.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/categories', keyArgs] as const
}

export function getV4CategoriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v4.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.categories.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.categories.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v4.categories.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV4CategoriesQueryKey>
  >({
    queryKey: getV4CategoriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4Categories<
  TData = Extract<Awaited<ReturnType<typeof client.v4.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.categories.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4CategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4CategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4Categories<
  TData = Extract<Awaited<ReturnType<typeof client.v4.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.categories.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4CategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4CategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV4CategoriesBatchGetQueryKey(
  options?: Parameters<(typeof client.v4)['categories:batchGet']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/categories:batchGet', keyArgs] as const
}

export function getV4CategoriesBatchGetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v4)['categories:batchGet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v4)['categories:batchGet']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v4)['categories:batchGet']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v4)['categories:batchGet']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4CategoriesBatchGetQueryKey>
  >({
    queryKey: getV4CategoriesBatchGetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4['categories:batchGet'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4CategoriesBatchGet<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v4)['categories:batchGet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v4)['categories:batchGet']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v4)['categories:batchGet']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4CategoriesBatchGetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v4)['categories:batchGet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4CategoriesBatchGetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4CategoriesBatchGet<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v4)['categories:batchGet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v4)['categories:batchGet']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v4)['categories:batchGet']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4CategoriesBatchGetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v4)['categories:batchGet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4CategoriesBatchGetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV4ChainsSearchQueryKey(
  options?: Parameters<(typeof client.v4)['chains:search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/chains:search', keyArgs] as const
}

export function getV4ChainsSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v4)['chains:search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v4)['chains:search']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.v4)['chains:search']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v4)['chains:search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4ChainsSearchQueryKey>
  >({
    queryKey: getV4ChainsSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4['chains:search'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4ChainsSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v4)['chains:search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v4)['chains:search']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v4)['chains:search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ChainsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v4)['chains:search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4ChainsSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4ChainsSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v4)['chains:search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v4)['chains:search']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v4)['chains:search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ChainsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v4)['chains:search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4ChainsSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV4GoogleLocationsSearchMutationKey() {
  return ['v4', '/v4/googleLocations:search', 'POST'] as const
}

export function getPostV4GoogleLocationsSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v4)['googleLocations:search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v4)['googleLocations:search']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v4)['googleLocations:search']['post']>[0]
      options?: Parameters<(typeof client.v4)['googleLocations:search']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4GoogleLocationsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4['googleLocations:search'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4GoogleLocationsSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v4)['googleLocations:search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v4)['googleLocations:search']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v4)['googleLocations:search']['post']>[0]
          options?: Parameters<(typeof client.v4)['googleLocations:search']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4GoogleLocationsSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4NameQueryKey(params: Parameters<typeof client.v4>[0]) {
  return ['v4', '/v4/{name}', params] as const
}

export function getV4NameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v4>[0],
  options?: Parameters<ReturnType<typeof client.v4>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v4>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV4NameQueryKey>
  >({
    queryKey: getV4NameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v4(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v4>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.v4>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v4>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.v4>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV4NameMutationKey() {
  return ['v4', '/v4/{name}', 'PUT'] as const
}

export function getPutV4NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v4>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v4>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.v4>['put']>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v4>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV4NameMutationKey() {
  return ['v4', '/v4/{name}', 'DELETE'] as const
}

export function getDeleteV4NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v4>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v4>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v4>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v4>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v4>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV4NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV4NameMutationKey() {
  return ['v4', '/v4/{name}', 'PATCH'] as const
}

export function getPatchV4NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v4>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v4>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV4NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV4Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v4>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV4NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV4NameLocalPostsReportInsightsMutationKey() {
  return ['v4', '/v4/{name}/localPosts:reportInsights', 'POST'] as const
}

export function getPostV4NameLocalPostsReportInsightsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['localPosts:reportInsights']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4>['localPosts:reportInsights']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4>['localPosts:reportInsights']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v4>['localPosts:reportInsights']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4NameLocalPostsReportInsightsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v4(params)
        ['localPosts:reportInsights'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4NameLocalPostsReportInsights<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['localPosts:reportInsights']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4>['localPosts:reportInsights']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4>['localPosts:reportInsights']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v4>['localPosts:reportInsights']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4NameLocalPostsReportInsightsMutationOptions<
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

export function getPostV4NameLocationsBatchGetMutationKey() {
  return ['v4', '/v4/{name}/locations:batchGet', 'POST'] as const
}

export function getPostV4NameLocationsBatchGetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['locations:batchGet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4>['locations:batchGet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4>['locations:batchGet']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v4>['locations:batchGet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4NameLocationsBatchGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4(params)['locations:batchGet'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4NameLocationsBatchGet<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['locations:batchGet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4>['locations:batchGet']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4>['locations:batchGet']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v4>['locations:batchGet']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4NameLocationsBatchGetMutationOptions<TError, TOnMutateResult>(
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

export function getPostV4NameLocationsBatchGetReviewsMutationKey() {
  return ['v4', '/v4/{name}/locations:batchGetReviews', 'POST'] as const
}

export function getPostV4NameLocationsBatchGetReviewsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['locations:batchGetReviews']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4>['locations:batchGetReviews']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4>['locations:batchGetReviews']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v4>['locations:batchGetReviews']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4NameLocationsBatchGetReviewsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v4(params)
        ['locations:batchGetReviews'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4NameLocationsBatchGetReviews<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['locations:batchGetReviews']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4>['locations:batchGetReviews']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4>['locations:batchGetReviews']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v4>['locations:batchGetReviews']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4NameLocationsBatchGetReviewsMutationOptions<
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

export function getPostV4NameLocationsReportInsightsMutationKey() {
  return ['v4', '/v4/{name}/locations:reportInsights', 'POST'] as const
}

export function getPostV4NameLocationsReportInsightsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['locations:reportInsights']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4>['locations:reportInsights']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4>['locations:reportInsights']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v4>['locations:reportInsights']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4NameLocationsReportInsightsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v4(params)
        ['locations:reportInsights'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4NameLocationsReportInsights<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['locations:reportInsights']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4>['locations:reportInsights']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4>['locations:reportInsights']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v4>['locations:reportInsights']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4NameLocationsReportInsightsMutationOptions<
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

export function getPutV4NameReplyMutationKey() {
  return ['v4', '/v4/{name}/reply', 'PUT'] as const
}

export function getPutV4NameReplyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['reply']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4>['reply']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4>['reply']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v4>['reply']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4NameReplyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4(params).reply.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4NameReply<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['reply']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4>['reply']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4>['reply']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v4>['reply']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4NameReplyMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV4NameReplyMutationKey() {
  return ['v4', '/v4/{name}/reply', 'DELETE'] as const
}

export function getDeleteV4NameReplyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['reply']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4>['reply']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v4>['reply']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v4>['reply']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4NameReplyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4(params).reply.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4NameReply<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['reply']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4>['reply']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v4>['reply']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v4>['reply']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV4NameReplyMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4ParentAdminsQueryKey(params: Parameters<typeof client.v4>[0]) {
  return ['v4', '/v4/{parent}/admins', params] as const
}

export function getV4ParentAdminsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4>['admins']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['admins']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4>[0],
  options?: Parameters<ReturnType<typeof client.v4>['admins']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4>['admins']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4ParentAdminsQueryKey>
  >({
    queryKey: getV4ParentAdminsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v4(params)
        .admins.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4ParentAdmins<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4>['admins']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['admins']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4>['admins']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ParentAdminsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4>['admins']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4ParentAdminsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4ParentAdmins<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4>['admins']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['admins']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4>['admins']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ParentAdminsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4>['admins']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4ParentAdminsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV4ParentAdminsMutationKey() {
  return ['v4', '/v4/{parent}/admins', 'POST'] as const
}

export function getPostV4ParentAdminsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['admins']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4>['admins']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4>['admins']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v4>['admins']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4ParentAdminsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4(params).admins.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4ParentAdmins<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['admins']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4>['admins']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4>['admins']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v4>['admins']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4ParentAdminsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4ParentAnswersQueryKey(
  params: Parameters<typeof client.v4>[0],
  options?: Parameters<ReturnType<typeof client.v4>['answers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/{parent}/answers', params, keyArgs] as const
}

export function getV4ParentAnswersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4>['answers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['answers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4>[0],
  options?: Parameters<ReturnType<typeof client.v4>['answers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4>['answers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4ParentAnswersQueryKey>
  >({
    queryKey: getV4ParentAnswersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v4(params)
        .answers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4ParentAnswers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4>['answers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['answers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4>['answers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ParentAnswersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4>['answers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4ParentAnswersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4ParentAnswers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4>['answers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['answers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4>['answers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ParentAnswersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4>['answers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4ParentAnswersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV4ParentAnswersDeleteMutationKey() {
  return ['v4', '/v4/{parent}/answers:delete', 'DELETE'] as const
}

export function getDeleteV4ParentAnswersDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['answers:delete']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4>['answers:delete']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v4>['answers:delete']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v4>['answers:delete']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4ParentAnswersDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4(params)['answers:delete'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4ParentAnswersDelete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['answers:delete']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4>['answers:delete']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v4>['answers:delete']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v4>['answers:delete']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV4ParentAnswersDeleteMutationOptions<TError, TOnMutateResult>(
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

export function getPostV4ParentAnswersUpsertMutationKey() {
  return ['v4', '/v4/{parent}/answers:upsert', 'POST'] as const
}

export function getPostV4ParentAnswersUpsertMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['answers:upsert']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4>['answers:upsert']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4>['answers:upsert']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v4>['answers:upsert']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4ParentAnswersUpsertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4(params)['answers:upsert'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4ParentAnswersUpsert<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['answers:upsert']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4>['answers:upsert']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4>['answers:upsert']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v4>['answers:upsert']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4ParentAnswersUpsertMutationOptions<TError, TOnMutateResult>(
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

export function getV4ParentInsuranceNetworksQueryKey(
  params: Parameters<typeof client.v4>[0],
  options?: Parameters<ReturnType<typeof client.v4>['insuranceNetworks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/{parent}/insuranceNetworks', params, keyArgs] as const
}

export function getV4ParentInsuranceNetworksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4>['insuranceNetworks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['insuranceNetworks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4>[0],
  options?: Parameters<ReturnType<typeof client.v4>['insuranceNetworks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4>['insuranceNetworks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4ParentInsuranceNetworksQueryKey>
  >({
    queryKey: getV4ParentInsuranceNetworksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v4(params)
        .insuranceNetworks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4ParentInsuranceNetworks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4>['insuranceNetworks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['insuranceNetworks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4>['insuranceNetworks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ParentInsuranceNetworksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4>['insuranceNetworks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4ParentInsuranceNetworksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4ParentInsuranceNetworks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4>['insuranceNetworks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['insuranceNetworks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4>['insuranceNetworks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ParentInsuranceNetworksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4>['insuranceNetworks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4ParentInsuranceNetworksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4ParentInvitationsQueryKey(
  params: Parameters<typeof client.v4>[0],
  options?: Parameters<ReturnType<typeof client.v4>['invitations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/{parent}/invitations', params, keyArgs] as const
}

export function getV4ParentInvitationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4>['invitations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['invitations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4>[0],
  options?: Parameters<ReturnType<typeof client.v4>['invitations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4>['invitations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4ParentInvitationsQueryKey>
  >({
    queryKey: getV4ParentInvitationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v4(params)
        .invitations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4ParentInvitations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4>['invitations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['invitations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4>['invitations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ParentInvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4>['invitations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4ParentInvitationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4ParentInvitations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4>['invitations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['invitations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4>['invitations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ParentInvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4>['invitations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4ParentInvitationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4ParentLocalPostsQueryKey(
  params: Parameters<typeof client.v4>[0],
  options?: Parameters<ReturnType<typeof client.v4>['localPosts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/{parent}/localPosts', params, keyArgs] as const
}

export function getV4ParentLocalPostsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4>['localPosts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['localPosts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4>[0],
  options?: Parameters<ReturnType<typeof client.v4>['localPosts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4>['localPosts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4ParentLocalPostsQueryKey>
  >({
    queryKey: getV4ParentLocalPostsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v4(params)
        .localPosts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4ParentLocalPosts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4>['localPosts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['localPosts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4>['localPosts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ParentLocalPostsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4>['localPosts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4ParentLocalPostsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4ParentLocalPosts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4>['localPosts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['localPosts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4>['localPosts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ParentLocalPostsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4>['localPosts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4ParentLocalPostsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV4ParentLocalPostsMutationKey() {
  return ['v4', '/v4/{parent}/localPosts', 'POST'] as const
}

export function getPostV4ParentLocalPostsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['localPosts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4>['localPosts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4>['localPosts']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v4>['localPosts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4ParentLocalPostsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4(params).localPosts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4ParentLocalPosts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['localPosts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4>['localPosts']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4>['localPosts']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v4>['localPosts']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4ParentLocalPostsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4ParentLocationsQueryKey(
  params: Parameters<typeof client.v4>[0],
  options?: Parameters<ReturnType<typeof client.v4>['locations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/{parent}/locations', params, keyArgs] as const
}

export function getV4ParentLocationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4>['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['locations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4>[0],
  options?: Parameters<ReturnType<typeof client.v4>['locations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4>['locations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4ParentLocationsQueryKey>
  >({
    queryKey: getV4ParentLocationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v4(params)
        .locations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4ParentLocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4>['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['locations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4>['locations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ParentLocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4>['locations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4ParentLocationsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4ParentLocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4>['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['locations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4>['locations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ParentLocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4>['locations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4ParentLocationsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV4ParentLocationsMutationKey() {
  return ['v4', '/v4/{parent}/locations', 'POST'] as const
}

export function getPostV4ParentLocationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['locations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4>['locations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4>['locations']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v4>['locations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4ParentLocationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4(params).locations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4ParentLocations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['locations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4>['locations']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4>['locations']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v4>['locations']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4ParentLocationsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4ParentMediaQueryKey(
  params: Parameters<typeof client.v4>[0],
  options?: Parameters<ReturnType<typeof client.v4>['media']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/{parent}/media', params, keyArgs] as const
}

export function getV4ParentMediaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4>['media']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['media']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4>[0],
  options?: Parameters<ReturnType<typeof client.v4>['media']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4>['media']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4ParentMediaQueryKey>
  >({
    queryKey: getV4ParentMediaQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v4(params)
        .media.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4ParentMedia<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4>['media']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['media']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4>['media']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ParentMediaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4>['media']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4ParentMediaQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4ParentMedia<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4>['media']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['media']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4>['media']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ParentMediaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4>['media']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4ParentMediaQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV4ParentMediaMutationKey() {
  return ['v4', '/v4/{parent}/media', 'POST'] as const
}

export function getPostV4ParentMediaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['media']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4>['media']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4>['media']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v4>['media']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4ParentMediaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4(params).media.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4ParentMedia<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['media']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4>['media']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4>['media']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v4>['media']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4ParentMediaMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4ParentMediaCustomersQueryKey(
  params: Parameters<typeof client.v4>[0],
  options?: Parameters<ReturnType<typeof client.v4>['media']['customers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/{parent}/media/customers', params, keyArgs] as const
}

export function getV4ParentMediaCustomersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4>['media']['customers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['media']['customers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4>[0],
  options?: Parameters<ReturnType<typeof client.v4>['media']['customers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4>['media']['customers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4ParentMediaCustomersQueryKey>
  >({
    queryKey: getV4ParentMediaCustomersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v4(params)
        .media.customers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4ParentMediaCustomers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4>['media']['customers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['media']['customers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4>['media']['customers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ParentMediaCustomersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4>['media']['customers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4ParentMediaCustomersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4ParentMediaCustomers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4>['media']['customers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['media']['customers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4>['media']['customers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ParentMediaCustomersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4>['media']['customers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4ParentMediaCustomersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV4ParentMediaStartUploadMutationKey() {
  return ['v4', '/v4/{parent}/media:startUpload', 'POST'] as const
}

export function getPostV4ParentMediaStartUploadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['media:startUpload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4>['media:startUpload']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4>['media:startUpload']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v4>['media:startUpload']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4ParentMediaStartUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4(params)['media:startUpload'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4ParentMediaStartUpload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['media:startUpload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4>['media:startUpload']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4>['media:startUpload']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v4>['media:startUpload']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4ParentMediaStartUploadMutationOptions<TError, TOnMutateResult>(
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

export function getV4ParentQuestionsQueryKey(
  params: Parameters<typeof client.v4>[0],
  options?: Parameters<ReturnType<typeof client.v4>['questions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/{parent}/questions', params, keyArgs] as const
}

export function getV4ParentQuestionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4>['questions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['questions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4>[0],
  options?: Parameters<ReturnType<typeof client.v4>['questions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4>['questions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4ParentQuestionsQueryKey>
  >({
    queryKey: getV4ParentQuestionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v4(params)
        .questions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4ParentQuestions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4>['questions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['questions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4>['questions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ParentQuestionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4>['questions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4ParentQuestionsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4ParentQuestions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4>['questions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['questions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4>['questions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ParentQuestionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4>['questions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4ParentQuestionsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV4ParentQuestionsMutationKey() {
  return ['v4', '/v4/{parent}/questions', 'POST'] as const
}

export function getPostV4ParentQuestionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['questions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4>['questions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4>['questions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v4>['questions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4ParentQuestionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4(params).questions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4ParentQuestions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['questions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4>['questions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4>['questions']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v4>['questions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4ParentQuestionsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4ParentReviewsQueryKey(
  params: Parameters<typeof client.v4>[0],
  options?: Parameters<ReturnType<typeof client.v4>['reviews']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/{parent}/reviews', params, keyArgs] as const
}

export function getV4ParentReviewsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4>['reviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['reviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4>[0],
  options?: Parameters<ReturnType<typeof client.v4>['reviews']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4>['reviews']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4ParentReviewsQueryKey>
  >({
    queryKey: getV4ParentReviewsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v4(params)
        .reviews.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4ParentReviews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4>['reviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['reviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4>['reviews']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ParentReviewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4>['reviews']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4ParentReviewsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4ParentReviews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4>['reviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['reviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4>['reviews']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ParentReviewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4>['reviews']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4ParentReviewsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV4ParentVerificationsQueryKey(
  params: Parameters<typeof client.v4>[0],
  options?: Parameters<ReturnType<typeof client.v4>['verifications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/{parent}/verifications', params, keyArgs] as const
}

export function getV4ParentVerificationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4>['verifications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['verifications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4>[0],
  options?: Parameters<ReturnType<typeof client.v4>['verifications']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4>['verifications']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4ParentVerificationsQueryKey>
  >({
    queryKey: getV4ParentVerificationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v4(params)
        .verifications.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4ParentVerifications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4>['verifications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['verifications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4>['verifications']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ParentVerificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4>['verifications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4ParentVerificationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4ParentVerifications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4>['verifications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4>['verifications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4>['verifications']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ParentVerificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4>['verifications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4ParentVerificationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
