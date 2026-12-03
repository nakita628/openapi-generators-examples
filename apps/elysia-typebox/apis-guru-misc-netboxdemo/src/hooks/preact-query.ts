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

export function getCircuitsKey() {
  return ['circuits'] as const
}

export function getDcimKey() {
  return ['dcim'] as const
}

export function getExtrasKey() {
  return ['extras'] as const
}

export function getIpamKey() {
  return ['ipam'] as const
}

export function getSecretsKey() {
  return ['secrets'] as const
}

export function getTenancyKey() {
  return ['tenancy'] as const
}

export function getVirtualizationKey() {
  return ['virtualization'] as const
}

export function getCircuitsCircuitTerminationsIndexQueryKey(
  options?: Parameters<(typeof client.circuits)['circuit-terminations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['circuits', '/circuits/circuit-terminations/', keyArgs] as const
}

export function getCircuitsCircuitTerminationsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.circuits)['circuit-terminations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.circuits)['circuit-terminations']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.circuits)['circuit-terminations']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.circuits)['circuit-terminations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCircuitsCircuitTerminationsIndexQueryKey>
  >({
    queryKey: getCircuitsCircuitTerminationsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.circuits['circuit-terminations'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCircuitsCircuitTerminationsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.circuits)['circuit-terminations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.circuits)['circuit-terminations']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.circuits)['circuit-terminations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCircuitsCircuitTerminationsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.circuits)['circuit-terminations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCircuitsCircuitTerminationsIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCircuitsCircuitTerminationsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.circuits)['circuit-terminations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.circuits)['circuit-terminations']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.circuits)['circuit-terminations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCircuitsCircuitTerminationsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.circuits)['circuit-terminations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCircuitsCircuitTerminationsIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCircuitsCircuitTerminationsIndexMutationKey() {
  return ['circuits', '/circuits/circuit-terminations/', 'POST'] as const
}

export function getPostCircuitsCircuitTerminationsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.circuits)['circuit-terminations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.circuits)['circuit-terminations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.circuits)['circuit-terminations']['post']>[0]
      options?: Parameters<(typeof client.circuits)['circuit-terminations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCircuitsCircuitTerminationsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.circuits['circuit-terminations'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCircuitsCircuitTerminationsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.circuits)['circuit-terminations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.circuits)['circuit-terminations']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.circuits)['circuit-terminations']['post']>[0]
          options?: Parameters<(typeof client.circuits)['circuit-terminations']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCircuitsCircuitTerminationsIndexMutationOptions<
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

export function getCircuitsCircuitTerminationsIdIndexQueryKey(
  params: Parameters<(typeof client.circuits)['circuit-terminations']>[0],
) {
  return ['circuits', '/circuits/circuit-terminations/{id}/', params] as const
}

export function getCircuitsCircuitTerminationsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-terminations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.circuits)['circuit-terminations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.circuits)['circuit-terminations']>[0],
  options?: Parameters<ReturnType<(typeof client.circuits)['circuit-terminations']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-terminations']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCircuitsCircuitTerminationsIdIndexQueryKey>
  >({
    queryKey: getCircuitsCircuitTerminationsIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.circuits['circuit-terminations'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCircuitsCircuitTerminationsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-terminations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.circuits)['circuit-terminations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.circuits)['circuit-terminations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-terminations']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCircuitsCircuitTerminationsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.circuits)['circuit-terminations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCircuitsCircuitTerminationsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCircuitsCircuitTerminationsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-terminations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.circuits)['circuit-terminations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.circuits)['circuit-terminations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-terminations']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCircuitsCircuitTerminationsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.circuits)['circuit-terminations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCircuitsCircuitTerminationsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCircuitsCircuitTerminationsIdIndexMutationKey() {
  return ['circuits', '/circuits/circuit-terminations/{id}/', 'PUT'] as const
}

export function getPutCircuitsCircuitTerminationsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.circuits)['circuit-terminations']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.circuits)['circuit-terminations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-terminations']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.circuits)['circuit-terminations']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.circuits)['circuit-terminations']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCircuitsCircuitTerminationsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.circuits['circuit-terminations'](params).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutCircuitsCircuitTerminationsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.circuits)['circuit-terminations']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.circuits)['circuit-terminations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-terminations']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.circuits)['circuit-terminations']>['put']>[0]
          options?: Parameters<
            ReturnType<(typeof client.circuits)['circuit-terminations']>['put']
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
  const mutationDefaults = getPutCircuitsCircuitTerminationsIdIndexMutationOptions<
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

export function getDeleteCircuitsCircuitTerminationsIdIndexMutationKey() {
  return ['circuits', '/circuits/circuit-terminations/{id}/', 'DELETE'] as const
}

export function getDeleteCircuitsCircuitTerminationsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.circuits)['circuit-terminations']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.circuits)['circuit-terminations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-terminations']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.circuits)['circuit-terminations']>['delete']>[0]
      options?: Parameters<
        ReturnType<(typeof client.circuits)['circuit-terminations']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCircuitsCircuitTerminationsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.circuits['circuit-terminations'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCircuitsCircuitTerminationsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.circuits)['circuit-terminations']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.circuits)['circuit-terminations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.circuits)['circuit-terminations']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.circuits)['circuit-terminations']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.circuits)['circuit-terminations']>['delete']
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
  const mutationDefaults = getDeleteCircuitsCircuitTerminationsIdIndexMutationOptions<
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

export function getPatchCircuitsCircuitTerminationsIdIndexMutationKey() {
  return ['circuits', '/circuits/circuit-terminations/{id}/', 'PATCH'] as const
}

export function getPatchCircuitsCircuitTerminationsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.circuits)['circuit-terminations']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.circuits)['circuit-terminations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-terminations']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.circuits)['circuit-terminations']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.circuits)['circuit-terminations']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCircuitsCircuitTerminationsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.circuits['circuit-terminations'](params).patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchCircuitsCircuitTerminationsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.circuits)['circuit-terminations']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.circuits)['circuit-terminations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.circuits)['circuit-terminations']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.circuits)['circuit-terminations']>['patch']>[0]
          options?: Parameters<
            ReturnType<(typeof client.circuits)['circuit-terminations']>['patch']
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
  const mutationDefaults = getPatchCircuitsCircuitTerminationsIdIndexMutationOptions<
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

export function getCircuitsCircuitTypesIndexQueryKey(
  options?: Parameters<(typeof client.circuits)['circuit-types']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['circuits', '/circuits/circuit-types/', keyArgs] as const
}

export function getCircuitsCircuitTypesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.circuits)['circuit-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.circuits)['circuit-types']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.circuits)['circuit-types']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.circuits)['circuit-types']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCircuitsCircuitTypesIndexQueryKey>
  >({
    queryKey: getCircuitsCircuitTypesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.circuits['circuit-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCircuitsCircuitTypesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.circuits)['circuit-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.circuits)['circuit-types']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.circuits)['circuit-types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCircuitsCircuitTypesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.circuits)['circuit-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCircuitsCircuitTypesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCircuitsCircuitTypesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.circuits)['circuit-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.circuits)['circuit-types']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.circuits)['circuit-types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCircuitsCircuitTypesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.circuits)['circuit-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCircuitsCircuitTypesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCircuitsCircuitTypesIndexMutationKey() {
  return ['circuits', '/circuits/circuit-types/', 'POST'] as const
}

export function getPostCircuitsCircuitTypesIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.circuits)['circuit-types']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.circuits)['circuit-types']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.circuits)['circuit-types']['post']>[0]
      options?: Parameters<(typeof client.circuits)['circuit-types']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCircuitsCircuitTypesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.circuits['circuit-types'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCircuitsCircuitTypesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.circuits)['circuit-types']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.circuits)['circuit-types']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.circuits)['circuit-types']['post']>[0]
          options?: Parameters<(typeof client.circuits)['circuit-types']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCircuitsCircuitTypesIndexMutationOptions<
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

export function getCircuitsCircuitTypesIdIndexQueryKey(
  params: Parameters<(typeof client.circuits)['circuit-types']>[0],
) {
  return ['circuits', '/circuits/circuit-types/{id}/', params] as const
}

export function getCircuitsCircuitTypesIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.circuits)['circuit-types']>[0],
  options?: Parameters<ReturnType<(typeof client.circuits)['circuit-types']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-types']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCircuitsCircuitTypesIdIndexQueryKey>
  >({
    queryKey: getCircuitsCircuitTypesIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.circuits['circuit-types'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCircuitsCircuitTypesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.circuits)['circuit-types']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-types']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCircuitsCircuitTypesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.circuits)['circuit-types']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCircuitsCircuitTypesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCircuitsCircuitTypesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.circuits)['circuit-types']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-types']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCircuitsCircuitTypesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.circuits)['circuit-types']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCircuitsCircuitTypesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCircuitsCircuitTypesIdIndexMutationKey() {
  return ['circuits', '/circuits/circuit-types/{id}/', 'PUT'] as const
}

export function getPutCircuitsCircuitTypesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-types']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.circuits)['circuit-types']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-types']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.circuits)['circuit-types']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.circuits)['circuit-types']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCircuitsCircuitTypesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.circuits['circuit-types'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCircuitsCircuitTypesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-types']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.circuits)['circuit-types']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-types']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.circuits)['circuit-types']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.circuits)['circuit-types']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCircuitsCircuitTypesIdIndexMutationOptions<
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

export function getDeleteCircuitsCircuitTypesIdIndexMutationKey() {
  return ['circuits', '/circuits/circuit-types/{id}/', 'DELETE'] as const
}

export function getDeleteCircuitsCircuitTypesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-types']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.circuits)['circuit-types']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-types']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.circuits)['circuit-types']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.circuits)['circuit-types']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCircuitsCircuitTypesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.circuits['circuit-types'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCircuitsCircuitTypesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-types']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.circuits)['circuit-types']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-types']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.circuits)['circuit-types']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.circuits)['circuit-types']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCircuitsCircuitTypesIdIndexMutationOptions<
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

export function getPatchCircuitsCircuitTypesIdIndexMutationKey() {
  return ['circuits', '/circuits/circuit-types/{id}/', 'PATCH'] as const
}

export function getPatchCircuitsCircuitTypesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-types']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.circuits)['circuit-types']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-types']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.circuits)['circuit-types']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.circuits)['circuit-types']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCircuitsCircuitTypesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.circuits['circuit-types'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCircuitsCircuitTypesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-types']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.circuits)['circuit-types']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-types']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.circuits)['circuit-types']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client.circuits)['circuit-types']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCircuitsCircuitTypesIdIndexMutationOptions<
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

export function getCircuitsCircuitsIndexQueryKey(
  options?: Parameters<typeof client.circuits.circuits.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['circuits', '/circuits/circuits/', keyArgs] as const
}

export function getCircuitsCircuitsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.circuits.circuits.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.circuits.circuits.get>>['error'], null>,
>(options?: Parameters<typeof client.circuits.circuits.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.circuits.circuits.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCircuitsCircuitsIndexQueryKey>
  >({
    queryKey: getCircuitsCircuitsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.circuits.circuits.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCircuitsCircuitsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.circuits.circuits.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.circuits.circuits.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.circuits.circuits.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCircuitsCircuitsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.circuits.circuits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCircuitsCircuitsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCircuitsCircuitsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.circuits.circuits.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.circuits.circuits.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.circuits.circuits.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCircuitsCircuitsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.circuits.circuits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCircuitsCircuitsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCircuitsCircuitsIndexMutationKey() {
  return ['circuits', '/circuits/circuits/', 'POST'] as const
}

export function getPostCircuitsCircuitsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.circuits.circuits.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.circuits.circuits.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.circuits.circuits.post>[0]
      options?: Parameters<typeof client.circuits.circuits.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCircuitsCircuitsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.circuits.circuits.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCircuitsCircuitsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.circuits.circuits.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.circuits.circuits.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.circuits.circuits.post>[0]
          options?: Parameters<typeof client.circuits.circuits.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCircuitsCircuitsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCircuitsCircuitsIdIndexQueryKey(
  params: Parameters<typeof client.circuits.circuits>[0],
) {
  return ['circuits', '/circuits/circuits/{id}/', params] as const
}

export function getCircuitsCircuitsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.circuits.circuits>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.circuits.circuits>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.circuits.circuits>[0],
  options?: Parameters<ReturnType<typeof client.circuits.circuits>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.circuits.circuits>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCircuitsCircuitsIdIndexQueryKey>
  >({
    queryKey: getCircuitsCircuitsIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.circuits
        .circuits(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCircuitsCircuitsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.circuits.circuits>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.circuits.circuits>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.circuits.circuits>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.circuits.circuits>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCircuitsCircuitsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.circuits.circuits>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCircuitsCircuitsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCircuitsCircuitsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.circuits.circuits>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.circuits.circuits>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.circuits.circuits>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.circuits.circuits>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCircuitsCircuitsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.circuits.circuits>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCircuitsCircuitsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCircuitsCircuitsIdIndexMutationKey() {
  return ['circuits', '/circuits/circuits/{id}/', 'PUT'] as const
}

export function getPutCircuitsCircuitsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.circuits.circuits>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.circuits.circuits>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.circuits.circuits>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.circuits.circuits>['put']>[0]
      options?: Parameters<ReturnType<typeof client.circuits.circuits>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCircuitsCircuitsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.circuits.circuits(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCircuitsCircuitsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.circuits.circuits>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.circuits.circuits>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.circuits.circuits>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.circuits.circuits>['put']>[0]
          options?: Parameters<ReturnType<typeof client.circuits.circuits>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCircuitsCircuitsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteCircuitsCircuitsIdIndexMutationKey() {
  return ['circuits', '/circuits/circuits/{id}/', 'DELETE'] as const
}

export function getDeleteCircuitsCircuitsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.circuits.circuits>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.circuits.circuits>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.circuits.circuits>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.circuits.circuits>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.circuits.circuits>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCircuitsCircuitsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.circuits.circuits(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCircuitsCircuitsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.circuits.circuits>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.circuits.circuits>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.circuits.circuits>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.circuits.circuits>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.circuits.circuits>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCircuitsCircuitsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPatchCircuitsCircuitsIdIndexMutationKey() {
  return ['circuits', '/circuits/circuits/{id}/', 'PATCH'] as const
}

export function getPatchCircuitsCircuitsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.circuits.circuits>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.circuits.circuits>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.circuits.circuits>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.circuits.circuits>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.circuits.circuits>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCircuitsCircuitsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.circuits.circuits(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCircuitsCircuitsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.circuits.circuits>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.circuits.circuits>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.circuits.circuits>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.circuits.circuits>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.circuits.circuits>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCircuitsCircuitsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getCircuitsProvidersIndexQueryKey(
  options?: Parameters<typeof client.circuits.providers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['circuits', '/circuits/providers/', keyArgs] as const
}

export function getCircuitsProvidersIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.circuits.providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.circuits.providers.get>>['error'], null>,
>(options?: Parameters<typeof client.circuits.providers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.circuits.providers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCircuitsProvidersIndexQueryKey>
  >({
    queryKey: getCircuitsProvidersIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.circuits.providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCircuitsProvidersIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.circuits.providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.circuits.providers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.circuits.providers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCircuitsProvidersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.circuits.providers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCircuitsProvidersIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCircuitsProvidersIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.circuits.providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.circuits.providers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.circuits.providers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCircuitsProvidersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.circuits.providers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCircuitsProvidersIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCircuitsProvidersIndexMutationKey() {
  return ['circuits', '/circuits/providers/', 'POST'] as const
}

export function getPostCircuitsProvidersIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.circuits.providers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.circuits.providers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.circuits.providers.post>[0]
      options?: Parameters<typeof client.circuits.providers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCircuitsProvidersIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.circuits.providers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCircuitsProvidersIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.circuits.providers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.circuits.providers.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.circuits.providers.post>[0]
          options?: Parameters<typeof client.circuits.providers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCircuitsProvidersIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCircuitsProvidersIdIndexQueryKey(
  params: Parameters<typeof client.circuits.providers>[0],
) {
  return ['circuits', '/circuits/providers/{id}/', params] as const
}

export function getCircuitsProvidersIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.circuits.providers>[0],
  options?: Parameters<ReturnType<typeof client.circuits.providers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCircuitsProvidersIdIndexQueryKey>
  >({
    queryKey: getCircuitsProvidersIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.circuits
        .providers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCircuitsProvidersIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.circuits.providers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCircuitsProvidersIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.circuits.providers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCircuitsProvidersIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCircuitsProvidersIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.circuits.providers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCircuitsProvidersIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.circuits.providers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCircuitsProvidersIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCircuitsProvidersIdIndexMutationKey() {
  return ['circuits', '/circuits/providers/{id}/', 'PUT'] as const
}

export function getPutCircuitsProvidersIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.circuits.providers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.circuits.providers>['put']>[0]
      options?: Parameters<ReturnType<typeof client.circuits.providers>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCircuitsProvidersIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.circuits.providers(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCircuitsProvidersIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.circuits.providers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.circuits.providers>['put']>[0]
          options?: Parameters<ReturnType<typeof client.circuits.providers>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCircuitsProvidersIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteCircuitsProvidersIdIndexMutationKey() {
  return ['circuits', '/circuits/providers/{id}/', 'DELETE'] as const
}

export function getDeleteCircuitsProvidersIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.circuits.providers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.circuits.providers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.circuits.providers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCircuitsProvidersIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.circuits.providers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCircuitsProvidersIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.circuits.providers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.circuits.providers>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.circuits.providers>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCircuitsProvidersIdIndexMutationOptions<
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

export function getPatchCircuitsProvidersIdIndexMutationKey() {
  return ['circuits', '/circuits/providers/{id}/', 'PATCH'] as const
}

export function getPatchCircuitsProvidersIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.circuits.providers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.circuits.providers>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.circuits.providers>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCircuitsProvidersIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.circuits.providers(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCircuitsProvidersIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.circuits.providers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.circuits.providers>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.circuits.providers>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCircuitsProvidersIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getCircuitsProvidersIdGraphsIndexQueryKey(
  params: Parameters<typeof client.circuits.providers>[0],
) {
  return ['circuits', '/circuits/providers/{id}/graphs/', params] as const
}

export function getCircuitsProvidersIdGraphsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['graphs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['graphs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.circuits.providers>[0],
  options?: Parameters<ReturnType<typeof client.circuits.providers>['graphs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['graphs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCircuitsProvidersIdGraphsIndexQueryKey>
  >({
    queryKey: getCircuitsProvidersIdGraphsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.circuits
        .providers(params)
        .graphs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCircuitsProvidersIdGraphsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['graphs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['graphs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.circuits.providers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['graphs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCircuitsProvidersIdGraphsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.circuits.providers>['graphs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCircuitsProvidersIdGraphsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCircuitsProvidersIdGraphsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['graphs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['graphs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.circuits.providers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['graphs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCircuitsProvidersIdGraphsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.circuits.providers>['graphs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCircuitsProvidersIdGraphsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDcimCablesIndexQueryKey(options?: Parameters<typeof client.dcim.cables.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/cables/', keyArgs] as const
}

export function getDcimCablesIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.dcim.cables.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.cables.get>>['error'], null>,
>(options?: Parameters<typeof client.dcim.cables.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dcim.cables.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDcimCablesIndexQueryKey>
  >({
    queryKey: getDcimCablesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim.cables.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimCablesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.dcim.cables.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.cables.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dcim.cables.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDcimCablesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dcim.cables.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDcimCablesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDcimCablesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.dcim.cables.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.cables.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dcim.cables.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDcimCablesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dcim.cables.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDcimCablesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDcimCablesIndexMutationKey() {
  return ['dcim', '/dcim/cables/', 'POST'] as const
}

export function getPostDcimCablesIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.cables.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dcim.cables.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.dcim.cables.post>[0]
      options?: Parameters<typeof client.dcim.cables.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDcimCablesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim.cables.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDcimCablesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.cables.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.dcim.cables.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.dcim.cables.post>[0]
          options?: Parameters<typeof client.dcim.cables.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDcimCablesIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDcimCablesIdIndexQueryKey(params: Parameters<typeof client.dcim.cables>[0]) {
  return ['dcim', '/dcim/cables/{id}/', params] as const
}

export function getDcimCablesIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dcim.cables>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.cables>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.cables>[0],
  options?: Parameters<ReturnType<typeof client.dcim.cables>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dcim.cables>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimCablesIdIndexQueryKey>
  >({
    queryKey: getDcimCablesIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim
        .cables(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDcimCablesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dcim.cables>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.cables>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.cables>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.cables>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimCablesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dcim.cables>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDcimCablesIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDcimCablesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dcim.cables>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.cables>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.cables>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.cables>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimCablesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dcim.cables>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDcimCablesIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutDcimCablesIdIndexMutationKey() {
  return ['dcim', '/dcim/cables/{id}/', 'PUT'] as const
}

export function getPutDcimCablesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.cables>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dcim.cables>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dcim.cables>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.dcim.cables>['put']>[0]
      options?: Parameters<ReturnType<typeof client.dcim.cables>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDcimCablesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim.cables(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDcimCablesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.cables>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dcim.cables>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.cables>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.dcim.cables>['put']>[0]
          options?: Parameters<ReturnType<typeof client.dcim.cables>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDcimCablesIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDcimCablesIdIndexMutationKey() {
  return ['dcim', '/dcim/cables/{id}/', 'DELETE'] as const
}

export function getDeleteDcimCablesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.cables>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dcim.cables>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dcim.cables>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.dcim.cables>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.dcim.cables>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDcimCablesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim.cables(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDcimCablesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.cables>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dcim.cables>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.cables>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.dcim.cables>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.dcim.cables>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDcimCablesIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPatchDcimCablesIdIndexMutationKey() {
  return ['dcim', '/dcim/cables/{id}/', 'PATCH'] as const
}

export function getPatchDcimCablesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.cables>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dcim.cables>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dcim.cables>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.dcim.cables>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.dcim.cables>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDcimCablesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim.cables(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDcimCablesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.cables>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dcim.cables>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.cables>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.dcim.cables>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.dcim.cables>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDcimCablesIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDcimConnectedDeviceIndexQueryKey(
  options: Parameters<(typeof client.dcim)['connected-device']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/connected-device/', keyArgs] as const
}

export function getDcimConnectedDeviceIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['connected-device']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['connected-device']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.dcim)['connected-device']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['connected-device']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimConnectedDeviceIndexQueryKey>
  >({
    queryKey: getDcimConnectedDeviceIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['connected-device'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimConnectedDeviceIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['connected-device']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['connected-device']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['connected-device']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimConnectedDeviceIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.dcim)['connected-device']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getDcimConnectedDeviceIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDcimConnectedDeviceIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['connected-device']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['connected-device']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['connected-device']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimConnectedDeviceIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.dcim)['connected-device']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getDcimConnectedDeviceIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDcimConsoleConnectionsIndexQueryKey(
  options?: Parameters<(typeof client.dcim)['console-connections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/console-connections/', keyArgs] as const
}

export function getDcimConsoleConnectionsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['console-connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['console-connections']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.dcim)['console-connections']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['console-connections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimConsoleConnectionsIndexQueryKey>
  >({
    queryKey: getDcimConsoleConnectionsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['console-connections'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimConsoleConnectionsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['console-connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['console-connections']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['console-connections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimConsoleConnectionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['console-connections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimConsoleConnectionsIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimConsoleConnectionsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['console-connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['console-connections']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['console-connections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimConsoleConnectionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['console-connections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimConsoleConnectionsIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDcimConsolePortTemplatesIndexQueryKey(
  options?: Parameters<(typeof client.dcim)['console-port-templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/console-port-templates/', keyArgs] as const
}

export function getDcimConsolePortTemplatesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['console-port-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['console-port-templates']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.dcim)['console-port-templates']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['console-port-templates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimConsolePortTemplatesIndexQueryKey>
  >({
    queryKey: getDcimConsolePortTemplatesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['console-port-templates'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimConsolePortTemplatesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['console-port-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['console-port-templates']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['console-port-templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimConsolePortTemplatesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['console-port-templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimConsolePortTemplatesIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimConsolePortTemplatesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['console-port-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['console-port-templates']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['console-port-templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimConsolePortTemplatesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['console-port-templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimConsolePortTemplatesIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDcimConsolePortTemplatesIndexMutationKey() {
  return ['dcim', '/dcim/console-port-templates/', 'POST'] as const
}

export function getPostDcimConsolePortTemplatesIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['console-port-templates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['console-port-templates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.dcim)['console-port-templates']['post']>[0]
      options?: Parameters<(typeof client.dcim)['console-port-templates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDcimConsolePortTemplatesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['console-port-templates'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDcimConsolePortTemplatesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['console-port-templates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['console-port-templates']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.dcim)['console-port-templates']['post']>[0]
          options?: Parameters<(typeof client.dcim)['console-port-templates']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDcimConsolePortTemplatesIndexMutationOptions<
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

export function getDcimConsolePortTemplatesIdIndexQueryKey(
  params: Parameters<(typeof client.dcim)['console-port-templates']>[0],
) {
  return ['dcim', '/dcim/console-port-templates/{id}/', params] as const
}

export function getDcimConsolePortTemplatesIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-port-templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-port-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['console-port-templates']>[0],
  options?: Parameters<ReturnType<(typeof client.dcim)['console-port-templates']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-port-templates']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimConsolePortTemplatesIdIndexQueryKey>
  >({
    queryKey: getDcimConsolePortTemplatesIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['console-port-templates'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimConsolePortTemplatesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-port-templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-port-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['console-port-templates']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-port-templates']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimConsolePortTemplatesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['console-port-templates']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimConsolePortTemplatesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimConsolePortTemplatesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-port-templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-port-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['console-port-templates']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-port-templates']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimConsolePortTemplatesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['console-port-templates']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimConsolePortTemplatesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDcimConsolePortTemplatesIdIndexMutationKey() {
  return ['dcim', '/dcim/console-port-templates/{id}/', 'PUT'] as const
}

export function getPutDcimConsolePortTemplatesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-port-templates']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['console-port-templates']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-port-templates']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['console-port-templates']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['console-port-templates']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDcimConsolePortTemplatesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['console-port-templates'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDcimConsolePortTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-port-templates']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['console-port-templates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-port-templates']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['console-port-templates']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['console-port-templates']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDcimConsolePortTemplatesIdIndexMutationOptions<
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

export function getDeleteDcimConsolePortTemplatesIdIndexMutationKey() {
  return ['dcim', '/dcim/console-port-templates/{id}/', 'DELETE'] as const
}

export function getDeleteDcimConsolePortTemplatesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.dcim)['console-port-templates']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['console-port-templates']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-port-templates']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.dcim)['console-port-templates']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['console-port-templates']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDcimConsolePortTemplatesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['console-port-templates'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDcimConsolePortTemplatesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.dcim)['console-port-templates']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['console-port-templates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-port-templates']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.dcim)['console-port-templates']>['delete']>[0]
          options?: Parameters<
            ReturnType<(typeof client.dcim)['console-port-templates']>['delete']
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
  const mutationDefaults = getDeleteDcimConsolePortTemplatesIdIndexMutationOptions<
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

export function getPatchDcimConsolePortTemplatesIdIndexMutationKey() {
  return ['dcim', '/dcim/console-port-templates/{id}/', 'PATCH'] as const
}

export function getPatchDcimConsolePortTemplatesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.dcim)['console-port-templates']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['console-port-templates']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-port-templates']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['console-port-templates']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['console-port-templates']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDcimConsolePortTemplatesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['console-port-templates'](params).patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchDcimConsolePortTemplatesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.dcim)['console-port-templates']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['console-port-templates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-port-templates']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['console-port-templates']>['patch']>[0]
          options?: Parameters<
            ReturnType<(typeof client.dcim)['console-port-templates']>['patch']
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
  const mutationDefaults = getPatchDcimConsolePortTemplatesIdIndexMutationOptions<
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

export function getDcimConsolePortsIndexQueryKey(
  options?: Parameters<(typeof client.dcim)['console-ports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/console-ports/', keyArgs] as const
}

export function getDcimConsolePortsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['console-ports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['console-ports']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.dcim)['console-ports']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['console-ports']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimConsolePortsIndexQueryKey>
  >({
    queryKey: getDcimConsolePortsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['console-ports'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimConsolePortsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['console-ports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['console-ports']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['console-ports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimConsolePortsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['console-ports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDcimConsolePortsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDcimConsolePortsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['console-ports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['console-ports']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['console-ports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimConsolePortsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['console-ports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDcimConsolePortsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDcimConsolePortsIndexMutationKey() {
  return ['dcim', '/dcim/console-ports/', 'POST'] as const
}

export function getPostDcimConsolePortsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['console-ports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['console-ports']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.dcim)['console-ports']['post']>[0]
      options?: Parameters<(typeof client.dcim)['console-ports']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDcimConsolePortsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['console-ports'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDcimConsolePortsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['console-ports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['console-ports']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.dcim)['console-ports']['post']>[0]
          options?: Parameters<(typeof client.dcim)['console-ports']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDcimConsolePortsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDcimConsolePortsIdIndexQueryKey(
  params: Parameters<(typeof client.dcim)['console-ports']>[0],
) {
  return ['dcim', '/dcim/console-ports/{id}/', params] as const
}

export function getDcimConsolePortsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['console-ports']>[0],
  options?: Parameters<ReturnType<(typeof client.dcim)['console-ports']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimConsolePortsIdIndexQueryKey>
  >({
    queryKey: getDcimConsolePortsIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['console-ports'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimConsolePortsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['console-ports']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimConsolePortsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['console-ports']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimConsolePortsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimConsolePortsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['console-ports']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimConsolePortsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['console-ports']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimConsolePortsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDcimConsolePortsIdIndexMutationKey() {
  return ['dcim', '/dcim/console-ports/{id}/', 'PUT'] as const
}

export function getPutDcimConsolePortsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['console-ports']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['console-ports']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['console-ports']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDcimConsolePortsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['console-ports'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDcimConsolePortsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['console-ports']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['console-ports']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['console-ports']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDcimConsolePortsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteDcimConsolePortsIdIndexMutationKey() {
  return ['dcim', '/dcim/console-ports/{id}/', 'DELETE'] as const
}

export function getDeleteDcimConsolePortsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['console-ports']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.dcim)['console-ports']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['console-ports']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDcimConsolePortsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['console-ports'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDcimConsolePortsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['console-ports']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.dcim)['console-ports']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['console-ports']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDcimConsolePortsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPatchDcimConsolePortsIdIndexMutationKey() {
  return ['dcim', '/dcim/console-ports/{id}/', 'PATCH'] as const
}

export function getPatchDcimConsolePortsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['console-ports']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['console-ports']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['console-ports']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDcimConsolePortsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['console-ports'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDcimConsolePortsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['console-ports']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['console-ports']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['console-ports']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDcimConsolePortsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDcimConsolePortsIdTraceIndexQueryKey(
  params: Parameters<(typeof client.dcim)['console-ports']>[0],
) {
  return ['dcim', '/dcim/console-ports/{id}/trace/', params] as const
}

export function getDcimConsolePortsIdTraceIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['trace']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['trace']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['console-ports']>[0],
  options?: Parameters<ReturnType<(typeof client.dcim)['console-ports']>['trace']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['trace']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimConsolePortsIdTraceIndexQueryKey>
  >({
    queryKey: getDcimConsolePortsIdTraceIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['console-ports'](params).trace.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimConsolePortsIdTraceIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['trace']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['trace']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['console-ports']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['trace']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimConsolePortsIdTraceIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['console-ports']>['trace']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimConsolePortsIdTraceIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimConsolePortsIdTraceIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['trace']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['trace']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['console-ports']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['trace']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimConsolePortsIdTraceIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['console-ports']>['trace']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimConsolePortsIdTraceIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDcimConsoleServerPortTemplatesIndexQueryKey(
  options?: Parameters<(typeof client.dcim)['console-server-port-templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/console-server-port-templates/', keyArgs] as const
}

export function getDcimConsoleServerPortTemplatesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['console-server-port-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['console-server-port-templates']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.dcim)['console-server-port-templates']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['console-server-port-templates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimConsoleServerPortTemplatesIndexQueryKey>
  >({
    queryKey: getDcimConsoleServerPortTemplatesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['console-server-port-templates'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimConsoleServerPortTemplatesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['console-server-port-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['console-server-port-templates']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['console-server-port-templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimConsoleServerPortTemplatesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['console-server-port-templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimConsoleServerPortTemplatesIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimConsoleServerPortTemplatesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['console-server-port-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['console-server-port-templates']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['console-server-port-templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimConsoleServerPortTemplatesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['console-server-port-templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimConsoleServerPortTemplatesIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDcimConsoleServerPortTemplatesIndexMutationKey() {
  return ['dcim', '/dcim/console-server-port-templates/', 'POST'] as const
}

export function getPostDcimConsoleServerPortTemplatesIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['console-server-port-templates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['console-server-port-templates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.dcim)['console-server-port-templates']['post']>[0]
      options?: Parameters<(typeof client.dcim)['console-server-port-templates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDcimConsoleServerPortTemplatesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['console-server-port-templates'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDcimConsoleServerPortTemplatesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['console-server-port-templates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['console-server-port-templates']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.dcim)['console-server-port-templates']['post']>[0]
          options?: Parameters<(typeof client.dcim)['console-server-port-templates']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDcimConsoleServerPortTemplatesIndexMutationOptions<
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

export function getDcimConsoleServerPortTemplatesIdIndexQueryKey(
  params: Parameters<(typeof client.dcim)['console-server-port-templates']>[0],
) {
  return ['dcim', '/dcim/console-server-port-templates/{id}/', params] as const
}

export function getDcimConsoleServerPortTemplatesIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-server-port-templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.dcim)['console-server-port-templates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['console-server-port-templates']>[0],
  options?: Parameters<ReturnType<(typeof client.dcim)['console-server-port-templates']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-server-port-templates']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimConsoleServerPortTemplatesIdIndexQueryKey>
  >({
    queryKey: getDcimConsoleServerPortTemplatesIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['console-server-port-templates'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimConsoleServerPortTemplatesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-server-port-templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.dcim)['console-server-port-templates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['console-server-port-templates']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.dcim)['console-server-port-templates']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimConsoleServerPortTemplatesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.dcim)['console-server-port-templates']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimConsoleServerPortTemplatesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimConsoleServerPortTemplatesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-server-port-templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.dcim)['console-server-port-templates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['console-server-port-templates']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.dcim)['console-server-port-templates']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimConsoleServerPortTemplatesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.dcim)['console-server-port-templates']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimConsoleServerPortTemplatesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDcimConsoleServerPortTemplatesIdIndexMutationKey() {
  return ['dcim', '/dcim/console-server-port-templates/{id}/', 'PUT'] as const
}

export function getPutDcimConsoleServerPortTemplatesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.dcim)['console-server-port-templates']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['console-server-port-templates']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-server-port-templates']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['console-server-port-templates']>['put']>[0]
      options?: Parameters<
        ReturnType<(typeof client.dcim)['console-server-port-templates']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDcimConsoleServerPortTemplatesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['console-server-port-templates'](params).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutDcimConsoleServerPortTemplatesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.dcim)['console-server-port-templates']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['console-server-port-templates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.dcim)['console-server-port-templates']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.dcim)['console-server-port-templates']>['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.dcim)['console-server-port-templates']>['put']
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
  const mutationDefaults = getPutDcimConsoleServerPortTemplatesIdIndexMutationOptions<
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

export function getDeleteDcimConsoleServerPortTemplatesIdIndexMutationKey() {
  return ['dcim', '/dcim/console-server-port-templates/{id}/', 'DELETE'] as const
}

export function getDeleteDcimConsoleServerPortTemplatesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.dcim)['console-server-port-templates']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['console-server-port-templates']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.dcim)['console-server-port-templates']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.dcim)['console-server-port-templates']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.dcim)['console-server-port-templates']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDcimConsoleServerPortTemplatesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['console-server-port-templates'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDcimConsoleServerPortTemplatesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.dcim)['console-server-port-templates']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['console-server-port-templates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.dcim)['console-server-port-templates']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.dcim)['console-server-port-templates']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.dcim)['console-server-port-templates']>['delete']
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
  const mutationDefaults = getDeleteDcimConsoleServerPortTemplatesIdIndexMutationOptions<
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

export function getPatchDcimConsoleServerPortTemplatesIdIndexMutationKey() {
  return ['dcim', '/dcim/console-server-port-templates/{id}/', 'PATCH'] as const
}

export function getPatchDcimConsoleServerPortTemplatesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.dcim)['console-server-port-templates']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['console-server-port-templates']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.dcim)['console-server-port-templates']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.dcim)['console-server-port-templates']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.dcim)['console-server-port-templates']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDcimConsoleServerPortTemplatesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['console-server-port-templates'](params).patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchDcimConsoleServerPortTemplatesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.dcim)['console-server-port-templates']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['console-server-port-templates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.dcim)['console-server-port-templates']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.dcim)['console-server-port-templates']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.dcim)['console-server-port-templates']>['patch']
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
  const mutationDefaults = getPatchDcimConsoleServerPortTemplatesIdIndexMutationOptions<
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

export function getDcimConsoleServerPortsIndexQueryKey(
  options?: Parameters<(typeof client.dcim)['console-server-ports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/console-server-ports/', keyArgs] as const
}

export function getDcimConsoleServerPortsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['console-server-ports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['console-server-ports']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.dcim)['console-server-ports']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['console-server-ports']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimConsoleServerPortsIndexQueryKey>
  >({
    queryKey: getDcimConsoleServerPortsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['console-server-ports'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimConsoleServerPortsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['console-server-ports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['console-server-ports']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['console-server-ports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimConsoleServerPortsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['console-server-ports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimConsoleServerPortsIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimConsoleServerPortsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['console-server-ports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['console-server-ports']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['console-server-ports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimConsoleServerPortsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['console-server-ports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimConsoleServerPortsIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDcimConsoleServerPortsIndexMutationKey() {
  return ['dcim', '/dcim/console-server-ports/', 'POST'] as const
}

export function getPostDcimConsoleServerPortsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['console-server-ports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['console-server-ports']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.dcim)['console-server-ports']['post']>[0]
      options?: Parameters<(typeof client.dcim)['console-server-ports']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDcimConsoleServerPortsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['console-server-ports'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDcimConsoleServerPortsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['console-server-ports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['console-server-ports']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.dcim)['console-server-ports']['post']>[0]
          options?: Parameters<(typeof client.dcim)['console-server-ports']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDcimConsoleServerPortsIndexMutationOptions<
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

export function getDcimConsoleServerPortsIdIndexQueryKey(
  params: Parameters<(typeof client.dcim)['console-server-ports']>[0],
) {
  return ['dcim', '/dcim/console-server-ports/{id}/', params] as const
}

export function getDcimConsoleServerPortsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['console-server-ports']>[0],
  options?: Parameters<ReturnType<(typeof client.dcim)['console-server-ports']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimConsoleServerPortsIdIndexQueryKey>
  >({
    queryKey: getDcimConsoleServerPortsIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['console-server-ports'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimConsoleServerPortsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['console-server-ports']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimConsoleServerPortsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['console-server-ports']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimConsoleServerPortsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimConsoleServerPortsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['console-server-ports']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimConsoleServerPortsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['console-server-ports']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimConsoleServerPortsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDcimConsoleServerPortsIdIndexMutationKey() {
  return ['dcim', '/dcim/console-server-ports/{id}/', 'PUT'] as const
}

export function getPutDcimConsoleServerPortsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['console-server-ports']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['console-server-ports']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['console-server-ports']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDcimConsoleServerPortsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['console-server-ports'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDcimConsoleServerPortsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['console-server-ports']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['console-server-ports']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['console-server-ports']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDcimConsoleServerPortsIdIndexMutationOptions<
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

export function getDeleteDcimConsoleServerPortsIdIndexMutationKey() {
  return ['dcim', '/dcim/console-server-ports/{id}/', 'DELETE'] as const
}

export function getDeleteDcimConsoleServerPortsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['console-server-ports']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.dcim)['console-server-ports']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['console-server-ports']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDcimConsoleServerPortsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['console-server-ports'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDcimConsoleServerPortsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['console-server-ports']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.dcim)['console-server-ports']>['delete']>[0]
          options?: Parameters<
            ReturnType<(typeof client.dcim)['console-server-ports']>['delete']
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
  const mutationDefaults = getDeleteDcimConsoleServerPortsIdIndexMutationOptions<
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

export function getPatchDcimConsoleServerPortsIdIndexMutationKey() {
  return ['dcim', '/dcim/console-server-ports/{id}/', 'PATCH'] as const
}

export function getPatchDcimConsoleServerPortsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['console-server-ports']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['console-server-ports']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['console-server-ports']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDcimConsoleServerPortsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['console-server-ports'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDcimConsoleServerPortsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['console-server-ports']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['console-server-ports']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['console-server-ports']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDcimConsoleServerPortsIdIndexMutationOptions<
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

export function getDcimConsoleServerPortsIdTraceIndexQueryKey(
  params: Parameters<(typeof client.dcim)['console-server-ports']>[0],
) {
  return ['dcim', '/dcim/console-server-ports/{id}/trace/', params] as const
}

export function getDcimConsoleServerPortsIdTraceIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['trace']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['trace']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['console-server-ports']>[0],
  options?: Parameters<ReturnType<(typeof client.dcim)['console-server-ports']>['trace']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['trace']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimConsoleServerPortsIdTraceIndexQueryKey>
  >({
    queryKey: getDcimConsoleServerPortsIdTraceIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['console-server-ports'](params).trace.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimConsoleServerPortsIdTraceIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['trace']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['trace']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['console-server-ports']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['trace']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimConsoleServerPortsIdTraceIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.dcim)['console-server-ports']>['trace']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimConsoleServerPortsIdTraceIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimConsoleServerPortsIdTraceIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['trace']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['trace']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['console-server-ports']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['trace']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimConsoleServerPortsIdTraceIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.dcim)['console-server-ports']>['trace']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimConsoleServerPortsIdTraceIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDcimDeviceBayTemplatesIndexQueryKey(
  options?: Parameters<(typeof client.dcim)['device-bay-templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/device-bay-templates/', keyArgs] as const
}

export function getDcimDeviceBayTemplatesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['device-bay-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['device-bay-templates']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.dcim)['device-bay-templates']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['device-bay-templates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimDeviceBayTemplatesIndexQueryKey>
  >({
    queryKey: getDcimDeviceBayTemplatesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['device-bay-templates'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimDeviceBayTemplatesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['device-bay-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['device-bay-templates']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['device-bay-templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimDeviceBayTemplatesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['device-bay-templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimDeviceBayTemplatesIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimDeviceBayTemplatesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['device-bay-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['device-bay-templates']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['device-bay-templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimDeviceBayTemplatesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['device-bay-templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimDeviceBayTemplatesIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDcimDeviceBayTemplatesIndexMutationKey() {
  return ['dcim', '/dcim/device-bay-templates/', 'POST'] as const
}

export function getPostDcimDeviceBayTemplatesIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['device-bay-templates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['device-bay-templates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.dcim)['device-bay-templates']['post']>[0]
      options?: Parameters<(typeof client.dcim)['device-bay-templates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDcimDeviceBayTemplatesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['device-bay-templates'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDcimDeviceBayTemplatesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['device-bay-templates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['device-bay-templates']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.dcim)['device-bay-templates']['post']>[0]
          options?: Parameters<(typeof client.dcim)['device-bay-templates']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDcimDeviceBayTemplatesIndexMutationOptions<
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

export function getDcimDeviceBayTemplatesIdIndexQueryKey(
  params: Parameters<(typeof client.dcim)['device-bay-templates']>[0],
) {
  return ['dcim', '/dcim/device-bay-templates/{id}/', params] as const
}

export function getDcimDeviceBayTemplatesIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bay-templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bay-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['device-bay-templates']>[0],
  options?: Parameters<ReturnType<(typeof client.dcim)['device-bay-templates']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bay-templates']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimDeviceBayTemplatesIdIndexQueryKey>
  >({
    queryKey: getDcimDeviceBayTemplatesIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['device-bay-templates'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimDeviceBayTemplatesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bay-templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bay-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['device-bay-templates']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bay-templates']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimDeviceBayTemplatesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['device-bay-templates']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimDeviceBayTemplatesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimDeviceBayTemplatesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bay-templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bay-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['device-bay-templates']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bay-templates']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimDeviceBayTemplatesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['device-bay-templates']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimDeviceBayTemplatesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDcimDeviceBayTemplatesIdIndexMutationKey() {
  return ['dcim', '/dcim/device-bay-templates/{id}/', 'PUT'] as const
}

export function getPutDcimDeviceBayTemplatesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bay-templates']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['device-bay-templates']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bay-templates']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['device-bay-templates']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['device-bay-templates']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDcimDeviceBayTemplatesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['device-bay-templates'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDcimDeviceBayTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bay-templates']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['device-bay-templates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bay-templates']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['device-bay-templates']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['device-bay-templates']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDcimDeviceBayTemplatesIdIndexMutationOptions<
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

export function getDeleteDcimDeviceBayTemplatesIdIndexMutationKey() {
  return ['dcim', '/dcim/device-bay-templates/{id}/', 'DELETE'] as const
}

export function getDeleteDcimDeviceBayTemplatesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.dcim)['device-bay-templates']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['device-bay-templates']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bay-templates']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.dcim)['device-bay-templates']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['device-bay-templates']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDcimDeviceBayTemplatesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['device-bay-templates'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDcimDeviceBayTemplatesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.dcim)['device-bay-templates']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['device-bay-templates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bay-templates']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.dcim)['device-bay-templates']>['delete']>[0]
          options?: Parameters<
            ReturnType<(typeof client.dcim)['device-bay-templates']>['delete']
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
  const mutationDefaults = getDeleteDcimDeviceBayTemplatesIdIndexMutationOptions<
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

export function getPatchDcimDeviceBayTemplatesIdIndexMutationKey() {
  return ['dcim', '/dcim/device-bay-templates/{id}/', 'PATCH'] as const
}

export function getPatchDcimDeviceBayTemplatesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bay-templates']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['device-bay-templates']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bay-templates']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['device-bay-templates']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['device-bay-templates']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDcimDeviceBayTemplatesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['device-bay-templates'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDcimDeviceBayTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bay-templates']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['device-bay-templates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bay-templates']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['device-bay-templates']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['device-bay-templates']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDcimDeviceBayTemplatesIdIndexMutationOptions<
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

export function getDcimDeviceBaysIndexQueryKey(
  options?: Parameters<(typeof client.dcim)['device-bays']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/device-bays/', keyArgs] as const
}

export function getDcimDeviceBaysIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['device-bays']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['device-bays']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.dcim)['device-bays']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['device-bays']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimDeviceBaysIndexQueryKey>
  >({
    queryKey: getDcimDeviceBaysIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['device-bays'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimDeviceBaysIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['device-bays']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['device-bays']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['device-bays']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimDeviceBaysIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['device-bays']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDcimDeviceBaysIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDcimDeviceBaysIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['device-bays']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['device-bays']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['device-bays']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimDeviceBaysIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['device-bays']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDcimDeviceBaysIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDcimDeviceBaysIndexMutationKey() {
  return ['dcim', '/dcim/device-bays/', 'POST'] as const
}

export function getPostDcimDeviceBaysIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['device-bays']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['device-bays']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.dcim)['device-bays']['post']>[0]
      options?: Parameters<(typeof client.dcim)['device-bays']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDcimDeviceBaysIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['device-bays'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDcimDeviceBaysIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['device-bays']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['device-bays']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.dcim)['device-bays']['post']>[0]
          options?: Parameters<(typeof client.dcim)['device-bays']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDcimDeviceBaysIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDcimDeviceBaysIdIndexQueryKey(
  params: Parameters<(typeof client.dcim)['device-bays']>[0],
) {
  return ['dcim', '/dcim/device-bays/{id}/', params] as const
}

export function getDcimDeviceBaysIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bays']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bays']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['device-bays']>[0],
  options?: Parameters<ReturnType<(typeof client.dcim)['device-bays']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bays']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimDeviceBaysIdIndexQueryKey>
  >({
    queryKey: getDcimDeviceBaysIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['device-bays'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimDeviceBaysIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bays']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bays']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['device-bays']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bays']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimDeviceBaysIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['device-bays']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimDeviceBaysIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimDeviceBaysIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bays']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bays']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['device-bays']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bays']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimDeviceBaysIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['device-bays']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimDeviceBaysIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDcimDeviceBaysIdIndexMutationKey() {
  return ['dcim', '/dcim/device-bays/{id}/', 'PUT'] as const
}

export function getPutDcimDeviceBaysIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bays']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['device-bays']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bays']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['device-bays']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['device-bays']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDcimDeviceBaysIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['device-bays'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDcimDeviceBaysIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bays']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['device-bays']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bays']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['device-bays']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['device-bays']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDcimDeviceBaysIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteDcimDeviceBaysIdIndexMutationKey() {
  return ['dcim', '/dcim/device-bays/{id}/', 'DELETE'] as const
}

export function getDeleteDcimDeviceBaysIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bays']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['device-bays']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bays']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.dcim)['device-bays']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['device-bays']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDcimDeviceBaysIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['device-bays'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDcimDeviceBaysIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bays']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['device-bays']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bays']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.dcim)['device-bays']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['device-bays']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDcimDeviceBaysIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPatchDcimDeviceBaysIdIndexMutationKey() {
  return ['dcim', '/dcim/device-bays/{id}/', 'PATCH'] as const
}

export function getPatchDcimDeviceBaysIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bays']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['device-bays']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bays']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['device-bays']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['device-bays']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDcimDeviceBaysIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['device-bays'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDcimDeviceBaysIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bays']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['device-bays']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bays']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['device-bays']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['device-bays']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDcimDeviceBaysIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDcimDeviceRolesIndexQueryKey(
  options?: Parameters<(typeof client.dcim)['device-roles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/device-roles/', keyArgs] as const
}

export function getDcimDeviceRolesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['device-roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['device-roles']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.dcim)['device-roles']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['device-roles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimDeviceRolesIndexQueryKey>
  >({
    queryKey: getDcimDeviceRolesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['device-roles'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimDeviceRolesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['device-roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['device-roles']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['device-roles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimDeviceRolesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['device-roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDcimDeviceRolesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDcimDeviceRolesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['device-roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['device-roles']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['device-roles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimDeviceRolesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['device-roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDcimDeviceRolesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDcimDeviceRolesIndexMutationKey() {
  return ['dcim', '/dcim/device-roles/', 'POST'] as const
}

export function getPostDcimDeviceRolesIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['device-roles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['device-roles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.dcim)['device-roles']['post']>[0]
      options?: Parameters<(typeof client.dcim)['device-roles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDcimDeviceRolesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['device-roles'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDcimDeviceRolesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['device-roles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['device-roles']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.dcim)['device-roles']['post']>[0]
          options?: Parameters<(typeof client.dcim)['device-roles']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDcimDeviceRolesIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDcimDeviceRolesIdIndexQueryKey(
  params: Parameters<(typeof client.dcim)['device-roles']>[0],
) {
  return ['dcim', '/dcim/device-roles/{id}/', params] as const
}

export function getDcimDeviceRolesIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-roles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-roles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['device-roles']>[0],
  options?: Parameters<ReturnType<(typeof client.dcim)['device-roles']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-roles']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimDeviceRolesIdIndexQueryKey>
  >({
    queryKey: getDcimDeviceRolesIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['device-roles'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimDeviceRolesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-roles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-roles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['device-roles']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-roles']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimDeviceRolesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['device-roles']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimDeviceRolesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimDeviceRolesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-roles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-roles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['device-roles']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-roles']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimDeviceRolesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['device-roles']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimDeviceRolesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDcimDeviceRolesIdIndexMutationKey() {
  return ['dcim', '/dcim/device-roles/{id}/', 'PUT'] as const
}

export function getPutDcimDeviceRolesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-roles']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['device-roles']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-roles']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['device-roles']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['device-roles']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDcimDeviceRolesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['device-roles'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDcimDeviceRolesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-roles']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['device-roles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-roles']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['device-roles']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['device-roles']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDcimDeviceRolesIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteDcimDeviceRolesIdIndexMutationKey() {
  return ['dcim', '/dcim/device-roles/{id}/', 'DELETE'] as const
}

export function getDeleteDcimDeviceRolesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-roles']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['device-roles']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-roles']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.dcim)['device-roles']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['device-roles']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDcimDeviceRolesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['device-roles'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDcimDeviceRolesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-roles']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['device-roles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-roles']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.dcim)['device-roles']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['device-roles']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDcimDeviceRolesIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPatchDcimDeviceRolesIdIndexMutationKey() {
  return ['dcim', '/dcim/device-roles/{id}/', 'PATCH'] as const
}

export function getPatchDcimDeviceRolesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-roles']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['device-roles']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-roles']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['device-roles']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['device-roles']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDcimDeviceRolesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['device-roles'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDcimDeviceRolesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-roles']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['device-roles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-roles']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['device-roles']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['device-roles']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDcimDeviceRolesIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDcimDeviceTypesIndexQueryKey(
  options?: Parameters<(typeof client.dcim)['device-types']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/device-types/', keyArgs] as const
}

export function getDcimDeviceTypesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['device-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['device-types']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.dcim)['device-types']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['device-types']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimDeviceTypesIndexQueryKey>
  >({
    queryKey: getDcimDeviceTypesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['device-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimDeviceTypesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['device-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['device-types']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['device-types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimDeviceTypesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['device-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDcimDeviceTypesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDcimDeviceTypesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['device-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['device-types']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['device-types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimDeviceTypesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['device-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDcimDeviceTypesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDcimDeviceTypesIndexMutationKey() {
  return ['dcim', '/dcim/device-types/', 'POST'] as const
}

export function getPostDcimDeviceTypesIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['device-types']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['device-types']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.dcim)['device-types']['post']>[0]
      options?: Parameters<(typeof client.dcim)['device-types']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDcimDeviceTypesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['device-types'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDcimDeviceTypesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['device-types']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['device-types']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.dcim)['device-types']['post']>[0]
          options?: Parameters<(typeof client.dcim)['device-types']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDcimDeviceTypesIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDcimDeviceTypesIdIndexQueryKey(
  params: Parameters<(typeof client.dcim)['device-types']>[0],
) {
  return ['dcim', '/dcim/device-types/{id}/', params] as const
}

export function getDcimDeviceTypesIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['device-types']>[0],
  options?: Parameters<ReturnType<(typeof client.dcim)['device-types']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-types']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimDeviceTypesIdIndexQueryKey>
  >({
    queryKey: getDcimDeviceTypesIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['device-types'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimDeviceTypesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['device-types']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-types']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimDeviceTypesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['device-types']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimDeviceTypesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimDeviceTypesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['device-types']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-types']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimDeviceTypesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['device-types']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimDeviceTypesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDcimDeviceTypesIdIndexMutationKey() {
  return ['dcim', '/dcim/device-types/{id}/', 'PUT'] as const
}

export function getPutDcimDeviceTypesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-types']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['device-types']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-types']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['device-types']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['device-types']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDcimDeviceTypesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['device-types'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDcimDeviceTypesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-types']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['device-types']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-types']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['device-types']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['device-types']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDcimDeviceTypesIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteDcimDeviceTypesIdIndexMutationKey() {
  return ['dcim', '/dcim/device-types/{id}/', 'DELETE'] as const
}

export function getDeleteDcimDeviceTypesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-types']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['device-types']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-types']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.dcim)['device-types']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['device-types']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDcimDeviceTypesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['device-types'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDcimDeviceTypesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-types']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['device-types']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-types']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.dcim)['device-types']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['device-types']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDcimDeviceTypesIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPatchDcimDeviceTypesIdIndexMutationKey() {
  return ['dcim', '/dcim/device-types/{id}/', 'PATCH'] as const
}

export function getPatchDcimDeviceTypesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-types']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['device-types']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-types']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['device-types']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['device-types']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDcimDeviceTypesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['device-types'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDcimDeviceTypesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-types']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['device-types']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-types']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['device-types']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['device-types']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDcimDeviceTypesIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDcimDevicesIndexQueryKey(
  options?: Parameters<typeof client.dcim.devices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/devices/', keyArgs] as const
}

export function getDcimDevicesIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.dcim.devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.devices.get>>['error'], null>,
>(options?: Parameters<typeof client.dcim.devices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dcim.devices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDcimDevicesIndexQueryKey>
  >({
    queryKey: getDcimDevicesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim.devices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimDevicesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.dcim.devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.devices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dcim.devices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDcimDevicesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dcim.devices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDcimDevicesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDcimDevicesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.dcim.devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.devices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dcim.devices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDcimDevicesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dcim.devices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDcimDevicesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDcimDevicesIndexMutationKey() {
  return ['dcim', '/dcim/devices/', 'POST'] as const
}

export function getPostDcimDevicesIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.devices.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dcim.devices.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.dcim.devices.post>[0]
      options?: Parameters<typeof client.dcim.devices.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDcimDevicesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim.devices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDcimDevicesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.devices.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.dcim.devices.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.dcim.devices.post>[0]
          options?: Parameters<typeof client.dcim.devices.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDcimDevicesIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDcimDevicesIdIndexQueryKey(params: Parameters<typeof client.dcim.devices>[0]) {
  return ['dcim', '/dcim/devices/{id}/', params] as const
}

export function getDcimDevicesIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.devices>[0],
  options?: Parameters<ReturnType<typeof client.dcim.devices>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimDevicesIdIndexQueryKey>
  >({
    queryKey: getDcimDevicesIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim
        .devices(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDcimDevicesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.devices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimDevicesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dcim.devices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDcimDevicesIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDcimDevicesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.devices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimDevicesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dcim.devices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDcimDevicesIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutDcimDevicesIdIndexMutationKey() {
  return ['dcim', '/dcim/devices/{id}/', 'PUT'] as const
}

export function getPutDcimDevicesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dcim.devices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.dcim.devices>['put']>[0]
      options?: Parameters<ReturnType<typeof client.dcim.devices>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDcimDevicesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim.devices(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDcimDevicesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dcim.devices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.dcim.devices>['put']>[0]
          options?: Parameters<ReturnType<typeof client.dcim.devices>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDcimDevicesIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDcimDevicesIdIndexMutationKey() {
  return ['dcim', '/dcim/devices/{id}/', 'DELETE'] as const
}

export function getDeleteDcimDevicesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dcim.devices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.dcim.devices>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.dcim.devices>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDcimDevicesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim.devices(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDcimDevicesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dcim.devices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.dcim.devices>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.dcim.devices>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDcimDevicesIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPatchDcimDevicesIdIndexMutationKey() {
  return ['dcim', '/dcim/devices/{id}/', 'PATCH'] as const
}

export function getPatchDcimDevicesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dcim.devices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.dcim.devices>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.dcim.devices>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDcimDevicesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim.devices(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDcimDevicesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dcim.devices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.dcim.devices>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.dcim.devices>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDcimDevicesIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDcimDevicesIdGraphsIndexQueryKey(
  params: Parameters<typeof client.dcim.devices>[0],
) {
  return ['dcim', '/dcim/devices/{id}/graphs/', params] as const
}

export function getDcimDevicesIdGraphsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['graphs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['graphs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.devices>[0],
  options?: Parameters<ReturnType<typeof client.dcim.devices>['graphs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['graphs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimDevicesIdGraphsIndexQueryKey>
  >({
    queryKey: getDcimDevicesIdGraphsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim
        .devices(params)
        .graphs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDcimDevicesIdGraphsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['graphs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['graphs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.devices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['graphs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimDevicesIdGraphsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dcim.devices>['graphs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimDevicesIdGraphsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimDevicesIdGraphsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['graphs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['graphs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.devices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['graphs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimDevicesIdGraphsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dcim.devices>['graphs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimDevicesIdGraphsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDcimDevicesIdNapalmIndexQueryKey(
  params: Parameters<typeof client.dcim.devices>[0],
  options: Parameters<ReturnType<typeof client.dcim.devices>['napalm']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/devices/{id}/napalm/', params, keyArgs] as const
}

export function getDcimDevicesIdNapalmIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['napalm']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['napalm']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.devices>[0],
  options: Parameters<ReturnType<typeof client.dcim.devices>['napalm']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['napalm']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimDevicesIdNapalmIndexQueryKey>
  >({
    queryKey: getDcimDevicesIdNapalmIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim
        .devices(params)
        .napalm.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDcimDevicesIdNapalmIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['napalm']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['napalm']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.devices>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['napalm']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimDevicesIdNapalmIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.dcim.devices>['napalm']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getDcimDevicesIdNapalmIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimDevicesIdNapalmIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['napalm']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['napalm']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.devices>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['napalm']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimDevicesIdNapalmIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.dcim.devices>['napalm']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getDcimDevicesIdNapalmIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDcimFrontPortTemplatesIndexQueryKey(
  options?: Parameters<(typeof client.dcim)['front-port-templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/front-port-templates/', keyArgs] as const
}

export function getDcimFrontPortTemplatesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['front-port-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['front-port-templates']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.dcim)['front-port-templates']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['front-port-templates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimFrontPortTemplatesIndexQueryKey>
  >({
    queryKey: getDcimFrontPortTemplatesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['front-port-templates'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimFrontPortTemplatesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['front-port-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['front-port-templates']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['front-port-templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimFrontPortTemplatesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['front-port-templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimFrontPortTemplatesIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimFrontPortTemplatesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['front-port-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['front-port-templates']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['front-port-templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimFrontPortTemplatesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['front-port-templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimFrontPortTemplatesIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDcimFrontPortTemplatesIndexMutationKey() {
  return ['dcim', '/dcim/front-port-templates/', 'POST'] as const
}

export function getPostDcimFrontPortTemplatesIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['front-port-templates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['front-port-templates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.dcim)['front-port-templates']['post']>[0]
      options?: Parameters<(typeof client.dcim)['front-port-templates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDcimFrontPortTemplatesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['front-port-templates'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDcimFrontPortTemplatesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['front-port-templates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['front-port-templates']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.dcim)['front-port-templates']['post']>[0]
          options?: Parameters<(typeof client.dcim)['front-port-templates']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDcimFrontPortTemplatesIndexMutationOptions<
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

export function getDcimFrontPortTemplatesIdIndexQueryKey(
  params: Parameters<(typeof client.dcim)['front-port-templates']>[0],
) {
  return ['dcim', '/dcim/front-port-templates/{id}/', params] as const
}

export function getDcimFrontPortTemplatesIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-port-templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-port-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['front-port-templates']>[0],
  options?: Parameters<ReturnType<(typeof client.dcim)['front-port-templates']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-port-templates']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimFrontPortTemplatesIdIndexQueryKey>
  >({
    queryKey: getDcimFrontPortTemplatesIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['front-port-templates'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimFrontPortTemplatesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-port-templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-port-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['front-port-templates']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-port-templates']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimFrontPortTemplatesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['front-port-templates']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimFrontPortTemplatesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimFrontPortTemplatesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-port-templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-port-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['front-port-templates']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-port-templates']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimFrontPortTemplatesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['front-port-templates']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimFrontPortTemplatesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDcimFrontPortTemplatesIdIndexMutationKey() {
  return ['dcim', '/dcim/front-port-templates/{id}/', 'PUT'] as const
}

export function getPutDcimFrontPortTemplatesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-port-templates']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['front-port-templates']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-port-templates']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['front-port-templates']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['front-port-templates']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDcimFrontPortTemplatesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['front-port-templates'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDcimFrontPortTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-port-templates']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['front-port-templates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-port-templates']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['front-port-templates']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['front-port-templates']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDcimFrontPortTemplatesIdIndexMutationOptions<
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

export function getDeleteDcimFrontPortTemplatesIdIndexMutationKey() {
  return ['dcim', '/dcim/front-port-templates/{id}/', 'DELETE'] as const
}

export function getDeleteDcimFrontPortTemplatesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.dcim)['front-port-templates']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['front-port-templates']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-port-templates']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.dcim)['front-port-templates']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['front-port-templates']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDcimFrontPortTemplatesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['front-port-templates'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDcimFrontPortTemplatesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.dcim)['front-port-templates']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['front-port-templates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-port-templates']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.dcim)['front-port-templates']>['delete']>[0]
          options?: Parameters<
            ReturnType<(typeof client.dcim)['front-port-templates']>['delete']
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
  const mutationDefaults = getDeleteDcimFrontPortTemplatesIdIndexMutationOptions<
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

export function getPatchDcimFrontPortTemplatesIdIndexMutationKey() {
  return ['dcim', '/dcim/front-port-templates/{id}/', 'PATCH'] as const
}

export function getPatchDcimFrontPortTemplatesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-port-templates']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['front-port-templates']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-port-templates']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['front-port-templates']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['front-port-templates']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDcimFrontPortTemplatesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['front-port-templates'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDcimFrontPortTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-port-templates']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['front-port-templates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-port-templates']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['front-port-templates']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['front-port-templates']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDcimFrontPortTemplatesIdIndexMutationOptions<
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

export function getDcimFrontPortsIndexQueryKey(
  options?: Parameters<(typeof client.dcim)['front-ports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/front-ports/', keyArgs] as const
}

export function getDcimFrontPortsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['front-ports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['front-ports']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.dcim)['front-ports']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['front-ports']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimFrontPortsIndexQueryKey>
  >({
    queryKey: getDcimFrontPortsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['front-ports'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimFrontPortsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['front-ports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['front-ports']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['front-ports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimFrontPortsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['front-ports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDcimFrontPortsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDcimFrontPortsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['front-ports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['front-ports']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['front-ports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimFrontPortsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['front-ports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDcimFrontPortsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDcimFrontPortsIndexMutationKey() {
  return ['dcim', '/dcim/front-ports/', 'POST'] as const
}

export function getPostDcimFrontPortsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['front-ports']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['front-ports']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.dcim)['front-ports']['post']>[0]
      options?: Parameters<(typeof client.dcim)['front-ports']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDcimFrontPortsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['front-ports'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDcimFrontPortsIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['front-ports']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['front-ports']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.dcim)['front-ports']['post']>[0]
          options?: Parameters<(typeof client.dcim)['front-ports']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDcimFrontPortsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDcimFrontPortsIdIndexQueryKey(
  params: Parameters<(typeof client.dcim)['front-ports']>[0],
) {
  return ['dcim', '/dcim/front-ports/{id}/', params] as const
}

export function getDcimFrontPortsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['front-ports']>[0],
  options?: Parameters<ReturnType<(typeof client.dcim)['front-ports']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimFrontPortsIdIndexQueryKey>
  >({
    queryKey: getDcimFrontPortsIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['front-ports'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimFrontPortsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['front-ports']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimFrontPortsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['front-ports']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimFrontPortsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimFrontPortsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['front-ports']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimFrontPortsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['front-ports']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimFrontPortsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDcimFrontPortsIdIndexMutationKey() {
  return ['dcim', '/dcim/front-ports/{id}/', 'PUT'] as const
}

export function getPutDcimFrontPortsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['front-ports']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['front-ports']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['front-ports']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDcimFrontPortsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['front-ports'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDcimFrontPortsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['front-ports']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['front-ports']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['front-ports']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDcimFrontPortsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteDcimFrontPortsIdIndexMutationKey() {
  return ['dcim', '/dcim/front-ports/{id}/', 'DELETE'] as const
}

export function getDeleteDcimFrontPortsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['front-ports']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.dcim)['front-ports']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['front-ports']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDcimFrontPortsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['front-ports'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDcimFrontPortsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['front-ports']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.dcim)['front-ports']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['front-ports']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDcimFrontPortsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPatchDcimFrontPortsIdIndexMutationKey() {
  return ['dcim', '/dcim/front-ports/{id}/', 'PATCH'] as const
}

export function getPatchDcimFrontPortsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['front-ports']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['front-ports']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['front-ports']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDcimFrontPortsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['front-ports'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDcimFrontPortsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['front-ports']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['front-ports']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['front-ports']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDcimFrontPortsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDcimFrontPortsIdTraceIndexQueryKey(
  params: Parameters<(typeof client.dcim)['front-ports']>[0],
) {
  return ['dcim', '/dcim/front-ports/{id}/trace/', params] as const
}

export function getDcimFrontPortsIdTraceIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['trace']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['trace']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['front-ports']>[0],
  options?: Parameters<ReturnType<(typeof client.dcim)['front-ports']>['trace']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['trace']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimFrontPortsIdTraceIndexQueryKey>
  >({
    queryKey: getDcimFrontPortsIdTraceIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['front-ports'](params).trace.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimFrontPortsIdTraceIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['trace']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['trace']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['front-ports']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['trace']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimFrontPortsIdTraceIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['front-ports']>['trace']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimFrontPortsIdTraceIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimFrontPortsIdTraceIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['trace']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['trace']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['front-ports']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['trace']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimFrontPortsIdTraceIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['front-ports']>['trace']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimFrontPortsIdTraceIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDcimInterfaceConnectionsIndexQueryKey(
  options?: Parameters<(typeof client.dcim)['interface-connections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/interface-connections/', keyArgs] as const
}

export function getDcimInterfaceConnectionsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['interface-connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['interface-connections']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.dcim)['interface-connections']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['interface-connections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimInterfaceConnectionsIndexQueryKey>
  >({
    queryKey: getDcimInterfaceConnectionsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['interface-connections'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimInterfaceConnectionsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['interface-connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['interface-connections']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['interface-connections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimInterfaceConnectionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['interface-connections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimInterfaceConnectionsIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimInterfaceConnectionsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['interface-connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['interface-connections']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['interface-connections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimInterfaceConnectionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['interface-connections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimInterfaceConnectionsIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDcimInterfaceTemplatesIndexQueryKey(
  options?: Parameters<(typeof client.dcim)['interface-templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/interface-templates/', keyArgs] as const
}

export function getDcimInterfaceTemplatesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['interface-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['interface-templates']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.dcim)['interface-templates']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['interface-templates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimInterfaceTemplatesIndexQueryKey>
  >({
    queryKey: getDcimInterfaceTemplatesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['interface-templates'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimInterfaceTemplatesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['interface-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['interface-templates']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['interface-templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimInterfaceTemplatesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['interface-templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimInterfaceTemplatesIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimInterfaceTemplatesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['interface-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['interface-templates']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['interface-templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimInterfaceTemplatesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['interface-templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimInterfaceTemplatesIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDcimInterfaceTemplatesIndexMutationKey() {
  return ['dcim', '/dcim/interface-templates/', 'POST'] as const
}

export function getPostDcimInterfaceTemplatesIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['interface-templates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['interface-templates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.dcim)['interface-templates']['post']>[0]
      options?: Parameters<(typeof client.dcim)['interface-templates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDcimInterfaceTemplatesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['interface-templates'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDcimInterfaceTemplatesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['interface-templates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['interface-templates']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.dcim)['interface-templates']['post']>[0]
          options?: Parameters<(typeof client.dcim)['interface-templates']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDcimInterfaceTemplatesIndexMutationOptions<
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

export function getDcimInterfaceTemplatesIdIndexQueryKey(
  params: Parameters<(typeof client.dcim)['interface-templates']>[0],
) {
  return ['dcim', '/dcim/interface-templates/{id}/', params] as const
}

export function getDcimInterfaceTemplatesIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['interface-templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['interface-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['interface-templates']>[0],
  options?: Parameters<ReturnType<(typeof client.dcim)['interface-templates']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['interface-templates']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimInterfaceTemplatesIdIndexQueryKey>
  >({
    queryKey: getDcimInterfaceTemplatesIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['interface-templates'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimInterfaceTemplatesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['interface-templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['interface-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['interface-templates']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['interface-templates']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimInterfaceTemplatesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['interface-templates']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimInterfaceTemplatesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimInterfaceTemplatesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['interface-templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['interface-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['interface-templates']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['interface-templates']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimInterfaceTemplatesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['interface-templates']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimInterfaceTemplatesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDcimInterfaceTemplatesIdIndexMutationKey() {
  return ['dcim', '/dcim/interface-templates/{id}/', 'PUT'] as const
}

export function getPutDcimInterfaceTemplatesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['interface-templates']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['interface-templates']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['interface-templates']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['interface-templates']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['interface-templates']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDcimInterfaceTemplatesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['interface-templates'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDcimInterfaceTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['interface-templates']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['interface-templates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['interface-templates']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['interface-templates']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['interface-templates']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDcimInterfaceTemplatesIdIndexMutationOptions<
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

export function getDeleteDcimInterfaceTemplatesIdIndexMutationKey() {
  return ['dcim', '/dcim/interface-templates/{id}/', 'DELETE'] as const
}

export function getDeleteDcimInterfaceTemplatesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['interface-templates']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['interface-templates']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['interface-templates']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.dcim)['interface-templates']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['interface-templates']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDcimInterfaceTemplatesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['interface-templates'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDcimInterfaceTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['interface-templates']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['interface-templates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['interface-templates']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.dcim)['interface-templates']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['interface-templates']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDcimInterfaceTemplatesIdIndexMutationOptions<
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

export function getPatchDcimInterfaceTemplatesIdIndexMutationKey() {
  return ['dcim', '/dcim/interface-templates/{id}/', 'PATCH'] as const
}

export function getPatchDcimInterfaceTemplatesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['interface-templates']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['interface-templates']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['interface-templates']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['interface-templates']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['interface-templates']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDcimInterfaceTemplatesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['interface-templates'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDcimInterfaceTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['interface-templates']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['interface-templates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['interface-templates']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['interface-templates']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['interface-templates']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDcimInterfaceTemplatesIdIndexMutationOptions<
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

export function getDcimInterfacesIndexQueryKey(
  options?: Parameters<typeof client.dcim.interfaces.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/interfaces/', keyArgs] as const
}

export function getDcimInterfacesIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.dcim.interfaces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.interfaces.get>>['error'], null>,
>(options?: Parameters<typeof client.dcim.interfaces.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dcim.interfaces.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDcimInterfacesIndexQueryKey>
  >({
    queryKey: getDcimInterfacesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim.interfaces.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimInterfacesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.dcim.interfaces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.interfaces.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dcim.interfaces.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDcimInterfacesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dcim.interfaces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDcimInterfacesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDcimInterfacesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.dcim.interfaces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.interfaces.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dcim.interfaces.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDcimInterfacesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dcim.interfaces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDcimInterfacesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDcimInterfacesIndexMutationKey() {
  return ['dcim', '/dcim/interfaces/', 'POST'] as const
}

export function getPostDcimInterfacesIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.interfaces.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dcim.interfaces.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.dcim.interfaces.post>[0]
      options?: Parameters<typeof client.dcim.interfaces.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDcimInterfacesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim.interfaces.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDcimInterfacesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.interfaces.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.dcim.interfaces.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.dcim.interfaces.post>[0]
          options?: Parameters<typeof client.dcim.interfaces.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDcimInterfacesIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDcimInterfacesIdIndexQueryKey(
  params: Parameters<typeof client.dcim.interfaces>[0],
) {
  return ['dcim', '/dcim/interfaces/{id}/', params] as const
}

export function getDcimInterfacesIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.interfaces>[0],
  options?: Parameters<ReturnType<typeof client.dcim.interfaces>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimInterfacesIdIndexQueryKey>
  >({
    queryKey: getDcimInterfacesIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim
        .interfaces(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDcimInterfacesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.interfaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimInterfacesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dcim.interfaces>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimInterfacesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimInterfacesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.interfaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimInterfacesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dcim.interfaces>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimInterfacesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDcimInterfacesIdIndexMutationKey() {
  return ['dcim', '/dcim/interfaces/{id}/', 'PUT'] as const
}

export function getPutDcimInterfacesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dcim.interfaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.dcim.interfaces>['put']>[0]
      options?: Parameters<ReturnType<typeof client.dcim.interfaces>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDcimInterfacesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim.interfaces(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDcimInterfacesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dcim.interfaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.dcim.interfaces>['put']>[0]
          options?: Parameters<ReturnType<typeof client.dcim.interfaces>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDcimInterfacesIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteDcimInterfacesIdIndexMutationKey() {
  return ['dcim', '/dcim/interfaces/{id}/', 'DELETE'] as const
}

export function getDeleteDcimInterfacesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dcim.interfaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.dcim.interfaces>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.dcim.interfaces>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDcimInterfacesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim.interfaces(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDcimInterfacesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dcim.interfaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.dcim.interfaces>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.dcim.interfaces>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDcimInterfacesIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPatchDcimInterfacesIdIndexMutationKey() {
  return ['dcim', '/dcim/interfaces/{id}/', 'PATCH'] as const
}

export function getPatchDcimInterfacesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dcim.interfaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.dcim.interfaces>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.dcim.interfaces>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDcimInterfacesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim.interfaces(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDcimInterfacesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dcim.interfaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.dcim.interfaces>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.dcim.interfaces>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDcimInterfacesIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDcimInterfacesIdGraphsIndexQueryKey(
  params: Parameters<typeof client.dcim.interfaces>[0],
) {
  return ['dcim', '/dcim/interfaces/{id}/graphs/', params] as const
}

export function getDcimInterfacesIdGraphsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['graphs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['graphs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.interfaces>[0],
  options?: Parameters<ReturnType<typeof client.dcim.interfaces>['graphs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['graphs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimInterfacesIdGraphsIndexQueryKey>
  >({
    queryKey: getDcimInterfacesIdGraphsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim
        .interfaces(params)
        .graphs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDcimInterfacesIdGraphsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['graphs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['graphs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.interfaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['graphs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimInterfacesIdGraphsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dcim.interfaces>['graphs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimInterfacesIdGraphsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimInterfacesIdGraphsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['graphs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['graphs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.interfaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['graphs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimInterfacesIdGraphsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dcim.interfaces>['graphs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimInterfacesIdGraphsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDcimInterfacesIdTraceIndexQueryKey(
  params: Parameters<typeof client.dcim.interfaces>[0],
) {
  return ['dcim', '/dcim/interfaces/{id}/trace/', params] as const
}

export function getDcimInterfacesIdTraceIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['trace']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['trace']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.interfaces>[0],
  options?: Parameters<ReturnType<typeof client.dcim.interfaces>['trace']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['trace']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimInterfacesIdTraceIndexQueryKey>
  >({
    queryKey: getDcimInterfacesIdTraceIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim
        .interfaces(params)
        .trace.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDcimInterfacesIdTraceIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['trace']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['trace']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.interfaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['trace']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimInterfacesIdTraceIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dcim.interfaces>['trace']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimInterfacesIdTraceIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimInterfacesIdTraceIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['trace']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['trace']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.interfaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['trace']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimInterfacesIdTraceIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dcim.interfaces>['trace']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimInterfacesIdTraceIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDcimInventoryItemsIndexQueryKey(
  options?: Parameters<(typeof client.dcim)['inventory-items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/inventory-items/', keyArgs] as const
}

export function getDcimInventoryItemsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['inventory-items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['inventory-items']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.dcim)['inventory-items']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['inventory-items']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimInventoryItemsIndexQueryKey>
  >({
    queryKey: getDcimInventoryItemsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['inventory-items'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimInventoryItemsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['inventory-items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['inventory-items']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['inventory-items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimInventoryItemsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['inventory-items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDcimInventoryItemsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDcimInventoryItemsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['inventory-items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['inventory-items']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['inventory-items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimInventoryItemsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['inventory-items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDcimInventoryItemsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDcimInventoryItemsIndexMutationKey() {
  return ['dcim', '/dcim/inventory-items/', 'POST'] as const
}

export function getPostDcimInventoryItemsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['inventory-items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['inventory-items']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.dcim)['inventory-items']['post']>[0]
      options?: Parameters<(typeof client.dcim)['inventory-items']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDcimInventoryItemsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['inventory-items'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDcimInventoryItemsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['inventory-items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['inventory-items']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.dcim)['inventory-items']['post']>[0]
          options?: Parameters<(typeof client.dcim)['inventory-items']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDcimInventoryItemsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDcimInventoryItemsIdIndexQueryKey(
  params: Parameters<(typeof client.dcim)['inventory-items']>[0],
) {
  return ['dcim', '/dcim/inventory-items/{id}/', params] as const
}

export function getDcimInventoryItemsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['inventory-items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['inventory-items']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['inventory-items']>[0],
  options?: Parameters<ReturnType<(typeof client.dcim)['inventory-items']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['inventory-items']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimInventoryItemsIdIndexQueryKey>
  >({
    queryKey: getDcimInventoryItemsIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['inventory-items'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimInventoryItemsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['inventory-items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['inventory-items']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['inventory-items']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['inventory-items']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimInventoryItemsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['inventory-items']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimInventoryItemsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimInventoryItemsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['inventory-items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['inventory-items']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['inventory-items']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['inventory-items']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimInventoryItemsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['inventory-items']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimInventoryItemsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDcimInventoryItemsIdIndexMutationKey() {
  return ['dcim', '/dcim/inventory-items/{id}/', 'PUT'] as const
}

export function getPutDcimInventoryItemsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['inventory-items']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['inventory-items']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['inventory-items']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['inventory-items']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['inventory-items']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDcimInventoryItemsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['inventory-items'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDcimInventoryItemsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['inventory-items']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['inventory-items']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['inventory-items']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['inventory-items']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['inventory-items']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDcimInventoryItemsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteDcimInventoryItemsIdIndexMutationKey() {
  return ['dcim', '/dcim/inventory-items/{id}/', 'DELETE'] as const
}

export function getDeleteDcimInventoryItemsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['inventory-items']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['inventory-items']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['inventory-items']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.dcim)['inventory-items']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['inventory-items']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDcimInventoryItemsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['inventory-items'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDcimInventoryItemsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['inventory-items']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['inventory-items']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['inventory-items']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.dcim)['inventory-items']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['inventory-items']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDcimInventoryItemsIdIndexMutationOptions<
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

export function getPatchDcimInventoryItemsIdIndexMutationKey() {
  return ['dcim', '/dcim/inventory-items/{id}/', 'PATCH'] as const
}

export function getPatchDcimInventoryItemsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['inventory-items']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['inventory-items']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['inventory-items']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['inventory-items']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['inventory-items']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDcimInventoryItemsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['inventory-items'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDcimInventoryItemsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['inventory-items']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['inventory-items']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['inventory-items']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['inventory-items']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['inventory-items']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDcimInventoryItemsIdIndexMutationOptions<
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

export function getDcimManufacturersIndexQueryKey(
  options?: Parameters<typeof client.dcim.manufacturers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/manufacturers/', keyArgs] as const
}

export function getDcimManufacturersIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.dcim.manufacturers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.manufacturers.get>>['error'], null>,
>(options?: Parameters<typeof client.dcim.manufacturers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dcim.manufacturers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDcimManufacturersIndexQueryKey>
  >({
    queryKey: getDcimManufacturersIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim.manufacturers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimManufacturersIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.dcim.manufacturers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.manufacturers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dcim.manufacturers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDcimManufacturersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dcim.manufacturers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDcimManufacturersIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDcimManufacturersIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.dcim.manufacturers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.manufacturers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dcim.manufacturers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDcimManufacturersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dcim.manufacturers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDcimManufacturersIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDcimManufacturersIndexMutationKey() {
  return ['dcim', '/dcim/manufacturers/', 'POST'] as const
}

export function getPostDcimManufacturersIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.manufacturers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dcim.manufacturers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.dcim.manufacturers.post>[0]
      options?: Parameters<typeof client.dcim.manufacturers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDcimManufacturersIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim.manufacturers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDcimManufacturersIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.manufacturers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.dcim.manufacturers.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.dcim.manufacturers.post>[0]
          options?: Parameters<typeof client.dcim.manufacturers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDcimManufacturersIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDcimManufacturersIdIndexQueryKey(
  params: Parameters<typeof client.dcim.manufacturers>[0],
) {
  return ['dcim', '/dcim/manufacturers/{id}/', params] as const
}

export function getDcimManufacturersIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dcim.manufacturers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.manufacturers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.manufacturers>[0],
  options?: Parameters<ReturnType<typeof client.dcim.manufacturers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dcim.manufacturers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimManufacturersIdIndexQueryKey>
  >({
    queryKey: getDcimManufacturersIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim
        .manufacturers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDcimManufacturersIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dcim.manufacturers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.manufacturers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.manufacturers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.manufacturers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimManufacturersIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dcim.manufacturers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimManufacturersIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimManufacturersIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dcim.manufacturers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.manufacturers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.manufacturers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.manufacturers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimManufacturersIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dcim.manufacturers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimManufacturersIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDcimManufacturersIdIndexMutationKey() {
  return ['dcim', '/dcim/manufacturers/{id}/', 'PUT'] as const
}

export function getPutDcimManufacturersIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.manufacturers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dcim.manufacturers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dcim.manufacturers>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.dcim.manufacturers>['put']>[0]
      options?: Parameters<ReturnType<typeof client.dcim.manufacturers>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDcimManufacturersIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim.manufacturers(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDcimManufacturersIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.manufacturers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dcim.manufacturers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.manufacturers>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.dcim.manufacturers>['put']>[0]
          options?: Parameters<ReturnType<typeof client.dcim.manufacturers>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDcimManufacturersIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteDcimManufacturersIdIndexMutationKey() {
  return ['dcim', '/dcim/manufacturers/{id}/', 'DELETE'] as const
}

export function getDeleteDcimManufacturersIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.manufacturers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dcim.manufacturers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dcim.manufacturers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.dcim.manufacturers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.dcim.manufacturers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDcimManufacturersIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim.manufacturers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDcimManufacturersIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.manufacturers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dcim.manufacturers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.manufacturers>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.dcim.manufacturers>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.dcim.manufacturers>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDcimManufacturersIdIndexMutationOptions<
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

export function getPatchDcimManufacturersIdIndexMutationKey() {
  return ['dcim', '/dcim/manufacturers/{id}/', 'PATCH'] as const
}

export function getPatchDcimManufacturersIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.manufacturers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dcim.manufacturers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dcim.manufacturers>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.dcim.manufacturers>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.dcim.manufacturers>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDcimManufacturersIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim.manufacturers(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDcimManufacturersIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.manufacturers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dcim.manufacturers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.manufacturers>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.dcim.manufacturers>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.dcim.manufacturers>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDcimManufacturersIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDcimPlatformsIndexQueryKey(
  options?: Parameters<typeof client.dcim.platforms.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/platforms/', keyArgs] as const
}

export function getDcimPlatformsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.dcim.platforms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.platforms.get>>['error'], null>,
>(options?: Parameters<typeof client.dcim.platforms.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dcim.platforms.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDcimPlatformsIndexQueryKey>
  >({
    queryKey: getDcimPlatformsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim.platforms.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimPlatformsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.dcim.platforms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.platforms.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dcim.platforms.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDcimPlatformsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dcim.platforms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDcimPlatformsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDcimPlatformsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.dcim.platforms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.platforms.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dcim.platforms.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDcimPlatformsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dcim.platforms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDcimPlatformsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDcimPlatformsIndexMutationKey() {
  return ['dcim', '/dcim/platforms/', 'POST'] as const
}

export function getPostDcimPlatformsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.platforms.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dcim.platforms.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.dcim.platforms.post>[0]
      options?: Parameters<typeof client.dcim.platforms.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDcimPlatformsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim.platforms.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDcimPlatformsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.platforms.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.dcim.platforms.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.dcim.platforms.post>[0]
          options?: Parameters<typeof client.dcim.platforms.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDcimPlatformsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDcimPlatformsIdIndexQueryKey(
  params: Parameters<typeof client.dcim.platforms>[0],
) {
  return ['dcim', '/dcim/platforms/{id}/', params] as const
}

export function getDcimPlatformsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dcim.platforms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.platforms>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.platforms>[0],
  options?: Parameters<ReturnType<typeof client.dcim.platforms>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dcim.platforms>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimPlatformsIdIndexQueryKey>
  >({
    queryKey: getDcimPlatformsIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim
        .platforms(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDcimPlatformsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dcim.platforms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.platforms>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.platforms>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.platforms>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimPlatformsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dcim.platforms>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimPlatformsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimPlatformsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dcim.platforms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.platforms>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.platforms>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.platforms>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimPlatformsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dcim.platforms>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimPlatformsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDcimPlatformsIdIndexMutationKey() {
  return ['dcim', '/dcim/platforms/{id}/', 'PUT'] as const
}

export function getPutDcimPlatformsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.platforms>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dcim.platforms>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dcim.platforms>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.dcim.platforms>['put']>[0]
      options?: Parameters<ReturnType<typeof client.dcim.platforms>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDcimPlatformsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim.platforms(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDcimPlatformsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.platforms>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dcim.platforms>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.platforms>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.dcim.platforms>['put']>[0]
          options?: Parameters<ReturnType<typeof client.dcim.platforms>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDcimPlatformsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteDcimPlatformsIdIndexMutationKey() {
  return ['dcim', '/dcim/platforms/{id}/', 'DELETE'] as const
}

export function getDeleteDcimPlatformsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.platforms>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dcim.platforms>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dcim.platforms>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.dcim.platforms>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.dcim.platforms>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDcimPlatformsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim.platforms(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDcimPlatformsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.platforms>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dcim.platforms>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.platforms>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.dcim.platforms>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.dcim.platforms>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDcimPlatformsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPatchDcimPlatformsIdIndexMutationKey() {
  return ['dcim', '/dcim/platforms/{id}/', 'PATCH'] as const
}

export function getPatchDcimPlatformsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.platforms>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dcim.platforms>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dcim.platforms>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.dcim.platforms>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.dcim.platforms>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDcimPlatformsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim.platforms(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDcimPlatformsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.platforms>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dcim.platforms>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.platforms>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.dcim.platforms>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.dcim.platforms>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDcimPlatformsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDcimPowerConnectionsIndexQueryKey(
  options?: Parameters<(typeof client.dcim)['power-connections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/power-connections/', keyArgs] as const
}

export function getDcimPowerConnectionsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['power-connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['power-connections']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.dcim)['power-connections']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['power-connections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimPowerConnectionsIndexQueryKey>
  >({
    queryKey: getDcimPowerConnectionsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['power-connections'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimPowerConnectionsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['power-connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['power-connections']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['power-connections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimPowerConnectionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['power-connections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDcimPowerConnectionsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDcimPowerConnectionsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['power-connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['power-connections']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['power-connections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimPowerConnectionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['power-connections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDcimPowerConnectionsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDcimPowerFeedsIndexQueryKey(
  options?: Parameters<(typeof client.dcim)['power-feeds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/power-feeds/', keyArgs] as const
}

export function getDcimPowerFeedsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['power-feeds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['power-feeds']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.dcim)['power-feeds']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['power-feeds']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimPowerFeedsIndexQueryKey>
  >({
    queryKey: getDcimPowerFeedsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['power-feeds'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimPowerFeedsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['power-feeds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['power-feeds']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['power-feeds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimPowerFeedsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['power-feeds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDcimPowerFeedsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDcimPowerFeedsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['power-feeds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['power-feeds']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['power-feeds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimPowerFeedsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['power-feeds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDcimPowerFeedsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDcimPowerFeedsIndexMutationKey() {
  return ['dcim', '/dcim/power-feeds/', 'POST'] as const
}

export function getPostDcimPowerFeedsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['power-feeds']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['power-feeds']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.dcim)['power-feeds']['post']>[0]
      options?: Parameters<(typeof client.dcim)['power-feeds']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDcimPowerFeedsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['power-feeds'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDcimPowerFeedsIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['power-feeds']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['power-feeds']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.dcim)['power-feeds']['post']>[0]
          options?: Parameters<(typeof client.dcim)['power-feeds']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDcimPowerFeedsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDcimPowerFeedsIdIndexQueryKey(
  params: Parameters<(typeof client.dcim)['power-feeds']>[0],
) {
  return ['dcim', '/dcim/power-feeds/{id}/', params] as const
}

export function getDcimPowerFeedsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-feeds']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-feeds']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-feeds']>[0],
  options?: Parameters<ReturnType<(typeof client.dcim)['power-feeds']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-feeds']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimPowerFeedsIdIndexQueryKey>
  >({
    queryKey: getDcimPowerFeedsIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['power-feeds'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimPowerFeedsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-feeds']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-feeds']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-feeds']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-feeds']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimPowerFeedsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['power-feeds']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimPowerFeedsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimPowerFeedsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-feeds']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-feeds']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-feeds']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-feeds']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimPowerFeedsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['power-feeds']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimPowerFeedsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDcimPowerFeedsIdIndexMutationKey() {
  return ['dcim', '/dcim/power-feeds/{id}/', 'PUT'] as const
}

export function getPutDcimPowerFeedsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-feeds']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['power-feeds']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-feeds']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['power-feeds']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['power-feeds']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDcimPowerFeedsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['power-feeds'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDcimPowerFeedsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-feeds']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['power-feeds']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-feeds']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['power-feeds']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['power-feeds']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDcimPowerFeedsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteDcimPowerFeedsIdIndexMutationKey() {
  return ['dcim', '/dcim/power-feeds/{id}/', 'DELETE'] as const
}

export function getDeleteDcimPowerFeedsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-feeds']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['power-feeds']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-feeds']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.dcim)['power-feeds']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['power-feeds']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDcimPowerFeedsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['power-feeds'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDcimPowerFeedsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-feeds']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['power-feeds']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-feeds']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.dcim)['power-feeds']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['power-feeds']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDcimPowerFeedsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPatchDcimPowerFeedsIdIndexMutationKey() {
  return ['dcim', '/dcim/power-feeds/{id}/', 'PATCH'] as const
}

export function getPatchDcimPowerFeedsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-feeds']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['power-feeds']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-feeds']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['power-feeds']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['power-feeds']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDcimPowerFeedsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['power-feeds'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDcimPowerFeedsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-feeds']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['power-feeds']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-feeds']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['power-feeds']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['power-feeds']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDcimPowerFeedsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDcimPowerOutletTemplatesIndexQueryKey(
  options?: Parameters<(typeof client.dcim)['power-outlet-templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/power-outlet-templates/', keyArgs] as const
}

export function getDcimPowerOutletTemplatesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['power-outlet-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['power-outlet-templates']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.dcim)['power-outlet-templates']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['power-outlet-templates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimPowerOutletTemplatesIndexQueryKey>
  >({
    queryKey: getDcimPowerOutletTemplatesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['power-outlet-templates'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimPowerOutletTemplatesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['power-outlet-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['power-outlet-templates']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['power-outlet-templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimPowerOutletTemplatesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['power-outlet-templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimPowerOutletTemplatesIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimPowerOutletTemplatesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['power-outlet-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['power-outlet-templates']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['power-outlet-templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimPowerOutletTemplatesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['power-outlet-templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimPowerOutletTemplatesIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDcimPowerOutletTemplatesIndexMutationKey() {
  return ['dcim', '/dcim/power-outlet-templates/', 'POST'] as const
}

export function getPostDcimPowerOutletTemplatesIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['power-outlet-templates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['power-outlet-templates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.dcim)['power-outlet-templates']['post']>[0]
      options?: Parameters<(typeof client.dcim)['power-outlet-templates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDcimPowerOutletTemplatesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['power-outlet-templates'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDcimPowerOutletTemplatesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['power-outlet-templates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['power-outlet-templates']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.dcim)['power-outlet-templates']['post']>[0]
          options?: Parameters<(typeof client.dcim)['power-outlet-templates']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDcimPowerOutletTemplatesIndexMutationOptions<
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

export function getDcimPowerOutletTemplatesIdIndexQueryKey(
  params: Parameters<(typeof client.dcim)['power-outlet-templates']>[0],
) {
  return ['dcim', '/dcim/power-outlet-templates/{id}/', params] as const
}

export function getDcimPowerOutletTemplatesIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlet-templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlet-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-outlet-templates']>[0],
  options?: Parameters<ReturnType<(typeof client.dcim)['power-outlet-templates']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlet-templates']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimPowerOutletTemplatesIdIndexQueryKey>
  >({
    queryKey: getDcimPowerOutletTemplatesIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['power-outlet-templates'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimPowerOutletTemplatesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlet-templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlet-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-outlet-templates']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlet-templates']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimPowerOutletTemplatesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['power-outlet-templates']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimPowerOutletTemplatesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimPowerOutletTemplatesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlet-templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlet-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-outlet-templates']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlet-templates']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimPowerOutletTemplatesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['power-outlet-templates']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimPowerOutletTemplatesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDcimPowerOutletTemplatesIdIndexMutationKey() {
  return ['dcim', '/dcim/power-outlet-templates/{id}/', 'PUT'] as const
}

export function getPutDcimPowerOutletTemplatesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlet-templates']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['power-outlet-templates']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlet-templates']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['power-outlet-templates']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['power-outlet-templates']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDcimPowerOutletTemplatesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['power-outlet-templates'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDcimPowerOutletTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlet-templates']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['power-outlet-templates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlet-templates']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['power-outlet-templates']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['power-outlet-templates']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDcimPowerOutletTemplatesIdIndexMutationOptions<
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

export function getDeleteDcimPowerOutletTemplatesIdIndexMutationKey() {
  return ['dcim', '/dcim/power-outlet-templates/{id}/', 'DELETE'] as const
}

export function getDeleteDcimPowerOutletTemplatesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.dcim)['power-outlet-templates']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['power-outlet-templates']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlet-templates']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.dcim)['power-outlet-templates']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['power-outlet-templates']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDcimPowerOutletTemplatesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['power-outlet-templates'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDcimPowerOutletTemplatesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.dcim)['power-outlet-templates']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['power-outlet-templates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlet-templates']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.dcim)['power-outlet-templates']>['delete']>[0]
          options?: Parameters<
            ReturnType<(typeof client.dcim)['power-outlet-templates']>['delete']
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
  const mutationDefaults = getDeleteDcimPowerOutletTemplatesIdIndexMutationOptions<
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

export function getPatchDcimPowerOutletTemplatesIdIndexMutationKey() {
  return ['dcim', '/dcim/power-outlet-templates/{id}/', 'PATCH'] as const
}

export function getPatchDcimPowerOutletTemplatesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.dcim)['power-outlet-templates']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['power-outlet-templates']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlet-templates']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['power-outlet-templates']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['power-outlet-templates']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDcimPowerOutletTemplatesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['power-outlet-templates'](params).patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchDcimPowerOutletTemplatesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.dcim)['power-outlet-templates']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['power-outlet-templates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlet-templates']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['power-outlet-templates']>['patch']>[0]
          options?: Parameters<
            ReturnType<(typeof client.dcim)['power-outlet-templates']>['patch']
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
  const mutationDefaults = getPatchDcimPowerOutletTemplatesIdIndexMutationOptions<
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

export function getDcimPowerOutletsIndexQueryKey(
  options?: Parameters<(typeof client.dcim)['power-outlets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/power-outlets/', keyArgs] as const
}

export function getDcimPowerOutletsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['power-outlets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['power-outlets']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.dcim)['power-outlets']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['power-outlets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimPowerOutletsIndexQueryKey>
  >({
    queryKey: getDcimPowerOutletsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['power-outlets'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimPowerOutletsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['power-outlets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['power-outlets']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['power-outlets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimPowerOutletsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['power-outlets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDcimPowerOutletsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDcimPowerOutletsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['power-outlets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['power-outlets']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['power-outlets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimPowerOutletsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['power-outlets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDcimPowerOutletsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDcimPowerOutletsIndexMutationKey() {
  return ['dcim', '/dcim/power-outlets/', 'POST'] as const
}

export function getPostDcimPowerOutletsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['power-outlets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['power-outlets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.dcim)['power-outlets']['post']>[0]
      options?: Parameters<(typeof client.dcim)['power-outlets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDcimPowerOutletsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['power-outlets'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDcimPowerOutletsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['power-outlets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['power-outlets']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.dcim)['power-outlets']['post']>[0]
          options?: Parameters<(typeof client.dcim)['power-outlets']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDcimPowerOutletsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDcimPowerOutletsIdIndexQueryKey(
  params: Parameters<(typeof client.dcim)['power-outlets']>[0],
) {
  return ['dcim', '/dcim/power-outlets/{id}/', params] as const
}

export function getDcimPowerOutletsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-outlets']>[0],
  options?: Parameters<ReturnType<(typeof client.dcim)['power-outlets']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimPowerOutletsIdIndexQueryKey>
  >({
    queryKey: getDcimPowerOutletsIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['power-outlets'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimPowerOutletsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-outlets']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimPowerOutletsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['power-outlets']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimPowerOutletsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimPowerOutletsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-outlets']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimPowerOutletsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['power-outlets']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimPowerOutletsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDcimPowerOutletsIdIndexMutationKey() {
  return ['dcim', '/dcim/power-outlets/{id}/', 'PUT'] as const
}

export function getPutDcimPowerOutletsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['power-outlets']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['power-outlets']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['power-outlets']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDcimPowerOutletsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['power-outlets'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDcimPowerOutletsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['power-outlets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['power-outlets']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['power-outlets']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDcimPowerOutletsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteDcimPowerOutletsIdIndexMutationKey() {
  return ['dcim', '/dcim/power-outlets/{id}/', 'DELETE'] as const
}

export function getDeleteDcimPowerOutletsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['power-outlets']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.dcim)['power-outlets']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['power-outlets']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDcimPowerOutletsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['power-outlets'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDcimPowerOutletsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['power-outlets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.dcim)['power-outlets']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['power-outlets']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDcimPowerOutletsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPatchDcimPowerOutletsIdIndexMutationKey() {
  return ['dcim', '/dcim/power-outlets/{id}/', 'PATCH'] as const
}

export function getPatchDcimPowerOutletsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['power-outlets']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['power-outlets']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['power-outlets']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDcimPowerOutletsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['power-outlets'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDcimPowerOutletsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['power-outlets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['power-outlets']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['power-outlets']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDcimPowerOutletsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDcimPowerOutletsIdTraceIndexQueryKey(
  params: Parameters<(typeof client.dcim)['power-outlets']>[0],
) {
  return ['dcim', '/dcim/power-outlets/{id}/trace/', params] as const
}

export function getDcimPowerOutletsIdTraceIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['trace']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['trace']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-outlets']>[0],
  options?: Parameters<ReturnType<(typeof client.dcim)['power-outlets']>['trace']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['trace']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimPowerOutletsIdTraceIndexQueryKey>
  >({
    queryKey: getDcimPowerOutletsIdTraceIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['power-outlets'](params).trace.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimPowerOutletsIdTraceIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['trace']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['trace']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-outlets']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['trace']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimPowerOutletsIdTraceIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['power-outlets']>['trace']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimPowerOutletsIdTraceIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimPowerOutletsIdTraceIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['trace']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['trace']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-outlets']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['trace']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimPowerOutletsIdTraceIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['power-outlets']>['trace']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimPowerOutletsIdTraceIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDcimPowerPanelsIndexQueryKey(
  options?: Parameters<(typeof client.dcim)['power-panels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/power-panels/', keyArgs] as const
}

export function getDcimPowerPanelsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['power-panels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['power-panels']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.dcim)['power-panels']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['power-panels']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimPowerPanelsIndexQueryKey>
  >({
    queryKey: getDcimPowerPanelsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['power-panels'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimPowerPanelsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['power-panels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['power-panels']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['power-panels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimPowerPanelsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['power-panels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDcimPowerPanelsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDcimPowerPanelsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['power-panels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['power-panels']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['power-panels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimPowerPanelsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['power-panels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDcimPowerPanelsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDcimPowerPanelsIndexMutationKey() {
  return ['dcim', '/dcim/power-panels/', 'POST'] as const
}

export function getPostDcimPowerPanelsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['power-panels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['power-panels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.dcim)['power-panels']['post']>[0]
      options?: Parameters<(typeof client.dcim)['power-panels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDcimPowerPanelsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['power-panels'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDcimPowerPanelsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['power-panels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['power-panels']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.dcim)['power-panels']['post']>[0]
          options?: Parameters<(typeof client.dcim)['power-panels']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDcimPowerPanelsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDcimPowerPanelsIdIndexQueryKey(
  params: Parameters<(typeof client.dcim)['power-panels']>[0],
) {
  return ['dcim', '/dcim/power-panels/{id}/', params] as const
}

export function getDcimPowerPanelsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-panels']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-panels']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-panels']>[0],
  options?: Parameters<ReturnType<(typeof client.dcim)['power-panels']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-panels']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimPowerPanelsIdIndexQueryKey>
  >({
    queryKey: getDcimPowerPanelsIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['power-panels'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimPowerPanelsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-panels']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-panels']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-panels']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-panels']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimPowerPanelsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['power-panels']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimPowerPanelsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimPowerPanelsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-panels']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-panels']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-panels']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-panels']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimPowerPanelsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['power-panels']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimPowerPanelsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDcimPowerPanelsIdIndexMutationKey() {
  return ['dcim', '/dcim/power-panels/{id}/', 'PUT'] as const
}

export function getPutDcimPowerPanelsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-panels']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['power-panels']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-panels']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['power-panels']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['power-panels']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDcimPowerPanelsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['power-panels'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDcimPowerPanelsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-panels']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['power-panels']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-panels']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['power-panels']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['power-panels']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDcimPowerPanelsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteDcimPowerPanelsIdIndexMutationKey() {
  return ['dcim', '/dcim/power-panels/{id}/', 'DELETE'] as const
}

export function getDeleteDcimPowerPanelsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-panels']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['power-panels']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-panels']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.dcim)['power-panels']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['power-panels']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDcimPowerPanelsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['power-panels'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDcimPowerPanelsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-panels']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['power-panels']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-panels']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.dcim)['power-panels']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['power-panels']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDcimPowerPanelsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPatchDcimPowerPanelsIdIndexMutationKey() {
  return ['dcim', '/dcim/power-panels/{id}/', 'PATCH'] as const
}

export function getPatchDcimPowerPanelsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-panels']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['power-panels']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-panels']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['power-panels']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['power-panels']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDcimPowerPanelsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['power-panels'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDcimPowerPanelsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-panels']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['power-panels']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-panels']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['power-panels']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['power-panels']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDcimPowerPanelsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDcimPowerPortTemplatesIndexQueryKey(
  options?: Parameters<(typeof client.dcim)['power-port-templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/power-port-templates/', keyArgs] as const
}

export function getDcimPowerPortTemplatesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['power-port-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['power-port-templates']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.dcim)['power-port-templates']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['power-port-templates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimPowerPortTemplatesIndexQueryKey>
  >({
    queryKey: getDcimPowerPortTemplatesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['power-port-templates'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimPowerPortTemplatesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['power-port-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['power-port-templates']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['power-port-templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimPowerPortTemplatesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['power-port-templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimPowerPortTemplatesIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimPowerPortTemplatesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['power-port-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['power-port-templates']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['power-port-templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimPowerPortTemplatesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['power-port-templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimPowerPortTemplatesIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDcimPowerPortTemplatesIndexMutationKey() {
  return ['dcim', '/dcim/power-port-templates/', 'POST'] as const
}

export function getPostDcimPowerPortTemplatesIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['power-port-templates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['power-port-templates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.dcim)['power-port-templates']['post']>[0]
      options?: Parameters<(typeof client.dcim)['power-port-templates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDcimPowerPortTemplatesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['power-port-templates'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDcimPowerPortTemplatesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['power-port-templates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['power-port-templates']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.dcim)['power-port-templates']['post']>[0]
          options?: Parameters<(typeof client.dcim)['power-port-templates']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDcimPowerPortTemplatesIndexMutationOptions<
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

export function getDcimPowerPortTemplatesIdIndexQueryKey(
  params: Parameters<(typeof client.dcim)['power-port-templates']>[0],
) {
  return ['dcim', '/dcim/power-port-templates/{id}/', params] as const
}

export function getDcimPowerPortTemplatesIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-port-templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-port-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-port-templates']>[0],
  options?: Parameters<ReturnType<(typeof client.dcim)['power-port-templates']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-port-templates']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimPowerPortTemplatesIdIndexQueryKey>
  >({
    queryKey: getDcimPowerPortTemplatesIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['power-port-templates'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimPowerPortTemplatesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-port-templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-port-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-port-templates']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-port-templates']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimPowerPortTemplatesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['power-port-templates']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimPowerPortTemplatesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimPowerPortTemplatesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-port-templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-port-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-port-templates']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-port-templates']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimPowerPortTemplatesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['power-port-templates']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimPowerPortTemplatesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDcimPowerPortTemplatesIdIndexMutationKey() {
  return ['dcim', '/dcim/power-port-templates/{id}/', 'PUT'] as const
}

export function getPutDcimPowerPortTemplatesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-port-templates']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['power-port-templates']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-port-templates']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['power-port-templates']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['power-port-templates']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDcimPowerPortTemplatesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['power-port-templates'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDcimPowerPortTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-port-templates']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['power-port-templates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-port-templates']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['power-port-templates']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['power-port-templates']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDcimPowerPortTemplatesIdIndexMutationOptions<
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

export function getDeleteDcimPowerPortTemplatesIdIndexMutationKey() {
  return ['dcim', '/dcim/power-port-templates/{id}/', 'DELETE'] as const
}

export function getDeleteDcimPowerPortTemplatesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.dcim)['power-port-templates']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['power-port-templates']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-port-templates']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.dcim)['power-port-templates']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['power-port-templates']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDcimPowerPortTemplatesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['power-port-templates'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDcimPowerPortTemplatesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.dcim)['power-port-templates']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['power-port-templates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-port-templates']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.dcim)['power-port-templates']>['delete']>[0]
          options?: Parameters<
            ReturnType<(typeof client.dcim)['power-port-templates']>['delete']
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
  const mutationDefaults = getDeleteDcimPowerPortTemplatesIdIndexMutationOptions<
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

export function getPatchDcimPowerPortTemplatesIdIndexMutationKey() {
  return ['dcim', '/dcim/power-port-templates/{id}/', 'PATCH'] as const
}

export function getPatchDcimPowerPortTemplatesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-port-templates']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['power-port-templates']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-port-templates']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['power-port-templates']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['power-port-templates']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDcimPowerPortTemplatesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['power-port-templates'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDcimPowerPortTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-port-templates']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['power-port-templates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-port-templates']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['power-port-templates']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['power-port-templates']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDcimPowerPortTemplatesIdIndexMutationOptions<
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

export function getDcimPowerPortsIndexQueryKey(
  options?: Parameters<(typeof client.dcim)['power-ports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/power-ports/', keyArgs] as const
}

export function getDcimPowerPortsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['power-ports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['power-ports']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.dcim)['power-ports']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['power-ports']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimPowerPortsIndexQueryKey>
  >({
    queryKey: getDcimPowerPortsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['power-ports'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimPowerPortsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['power-ports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['power-ports']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['power-ports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimPowerPortsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['power-ports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDcimPowerPortsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDcimPowerPortsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['power-ports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['power-ports']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['power-ports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimPowerPortsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['power-ports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDcimPowerPortsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDcimPowerPortsIndexMutationKey() {
  return ['dcim', '/dcim/power-ports/', 'POST'] as const
}

export function getPostDcimPowerPortsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['power-ports']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['power-ports']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.dcim)['power-ports']['post']>[0]
      options?: Parameters<(typeof client.dcim)['power-ports']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDcimPowerPortsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['power-ports'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDcimPowerPortsIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['power-ports']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['power-ports']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.dcim)['power-ports']['post']>[0]
          options?: Parameters<(typeof client.dcim)['power-ports']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDcimPowerPortsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDcimPowerPortsIdIndexQueryKey(
  params: Parameters<(typeof client.dcim)['power-ports']>[0],
) {
  return ['dcim', '/dcim/power-ports/{id}/', params] as const
}

export function getDcimPowerPortsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-ports']>[0],
  options?: Parameters<ReturnType<(typeof client.dcim)['power-ports']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimPowerPortsIdIndexQueryKey>
  >({
    queryKey: getDcimPowerPortsIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['power-ports'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimPowerPortsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-ports']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimPowerPortsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['power-ports']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimPowerPortsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimPowerPortsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-ports']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimPowerPortsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['power-ports']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimPowerPortsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDcimPowerPortsIdIndexMutationKey() {
  return ['dcim', '/dcim/power-ports/{id}/', 'PUT'] as const
}

export function getPutDcimPowerPortsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['power-ports']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['power-ports']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['power-ports']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDcimPowerPortsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['power-ports'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDcimPowerPortsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['power-ports']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['power-ports']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['power-ports']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDcimPowerPortsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteDcimPowerPortsIdIndexMutationKey() {
  return ['dcim', '/dcim/power-ports/{id}/', 'DELETE'] as const
}

export function getDeleteDcimPowerPortsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['power-ports']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.dcim)['power-ports']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['power-ports']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDcimPowerPortsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['power-ports'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDcimPowerPortsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['power-ports']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.dcim)['power-ports']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['power-ports']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDcimPowerPortsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPatchDcimPowerPortsIdIndexMutationKey() {
  return ['dcim', '/dcim/power-ports/{id}/', 'PATCH'] as const
}

export function getPatchDcimPowerPortsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['power-ports']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['power-ports']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['power-ports']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDcimPowerPortsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['power-ports'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDcimPowerPortsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['power-ports']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['power-ports']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['power-ports']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDcimPowerPortsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDcimPowerPortsIdTraceIndexQueryKey(
  params: Parameters<(typeof client.dcim)['power-ports']>[0],
) {
  return ['dcim', '/dcim/power-ports/{id}/trace/', params] as const
}

export function getDcimPowerPortsIdTraceIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['trace']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['trace']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-ports']>[0],
  options?: Parameters<ReturnType<(typeof client.dcim)['power-ports']>['trace']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['trace']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimPowerPortsIdTraceIndexQueryKey>
  >({
    queryKey: getDcimPowerPortsIdTraceIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['power-ports'](params).trace.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimPowerPortsIdTraceIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['trace']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['trace']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-ports']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['trace']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimPowerPortsIdTraceIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['power-ports']>['trace']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimPowerPortsIdTraceIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimPowerPortsIdTraceIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['trace']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['trace']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-ports']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['trace']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimPowerPortsIdTraceIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['power-ports']>['trace']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimPowerPortsIdTraceIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDcimRackGroupsIndexQueryKey(
  options?: Parameters<(typeof client.dcim)['rack-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/rack-groups/', keyArgs] as const
}

export function getDcimRackGroupsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['rack-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['rack-groups']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.dcim)['rack-groups']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['rack-groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimRackGroupsIndexQueryKey>
  >({
    queryKey: getDcimRackGroupsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['rack-groups'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimRackGroupsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['rack-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['rack-groups']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['rack-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimRackGroupsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['rack-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDcimRackGroupsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDcimRackGroupsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['rack-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['rack-groups']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['rack-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimRackGroupsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['rack-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDcimRackGroupsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDcimRackGroupsIndexMutationKey() {
  return ['dcim', '/dcim/rack-groups/', 'POST'] as const
}

export function getPostDcimRackGroupsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['rack-groups']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['rack-groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.dcim)['rack-groups']['post']>[0]
      options?: Parameters<(typeof client.dcim)['rack-groups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDcimRackGroupsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['rack-groups'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDcimRackGroupsIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['rack-groups']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['rack-groups']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.dcim)['rack-groups']['post']>[0]
          options?: Parameters<(typeof client.dcim)['rack-groups']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDcimRackGroupsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDcimRackGroupsIdIndexQueryKey(
  params: Parameters<(typeof client.dcim)['rack-groups']>[0],
) {
  return ['dcim', '/dcim/rack-groups/{id}/', params] as const
}

export function getDcimRackGroupsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['rack-groups']>[0],
  options?: Parameters<ReturnType<(typeof client.dcim)['rack-groups']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-groups']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimRackGroupsIdIndexQueryKey>
  >({
    queryKey: getDcimRackGroupsIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['rack-groups'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimRackGroupsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['rack-groups']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-groups']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimRackGroupsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['rack-groups']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimRackGroupsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimRackGroupsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['rack-groups']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-groups']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimRackGroupsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['rack-groups']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimRackGroupsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDcimRackGroupsIdIndexMutationKey() {
  return ['dcim', '/dcim/rack-groups/{id}/', 'PUT'] as const
}

export function getPutDcimRackGroupsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-groups']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['rack-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-groups']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['rack-groups']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['rack-groups']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDcimRackGroupsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['rack-groups'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDcimRackGroupsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-groups']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['rack-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-groups']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['rack-groups']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['rack-groups']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDcimRackGroupsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteDcimRackGroupsIdIndexMutationKey() {
  return ['dcim', '/dcim/rack-groups/{id}/', 'DELETE'] as const
}

export function getDeleteDcimRackGroupsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-groups']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['rack-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-groups']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.dcim)['rack-groups']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['rack-groups']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDcimRackGroupsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['rack-groups'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDcimRackGroupsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-groups']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['rack-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-groups']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.dcim)['rack-groups']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['rack-groups']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDcimRackGroupsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPatchDcimRackGroupsIdIndexMutationKey() {
  return ['dcim', '/dcim/rack-groups/{id}/', 'PATCH'] as const
}

export function getPatchDcimRackGroupsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-groups']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['rack-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-groups']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['rack-groups']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['rack-groups']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDcimRackGroupsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['rack-groups'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDcimRackGroupsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-groups']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['rack-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-groups']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['rack-groups']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['rack-groups']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDcimRackGroupsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDcimRackReservationsIndexQueryKey(
  options?: Parameters<(typeof client.dcim)['rack-reservations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/rack-reservations/', keyArgs] as const
}

export function getDcimRackReservationsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['rack-reservations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['rack-reservations']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.dcim)['rack-reservations']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['rack-reservations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimRackReservationsIndexQueryKey>
  >({
    queryKey: getDcimRackReservationsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['rack-reservations'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimRackReservationsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['rack-reservations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['rack-reservations']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['rack-reservations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimRackReservationsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['rack-reservations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDcimRackReservationsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDcimRackReservationsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['rack-reservations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['rack-reservations']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['rack-reservations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimRackReservationsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['rack-reservations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDcimRackReservationsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDcimRackReservationsIndexMutationKey() {
  return ['dcim', '/dcim/rack-reservations/', 'POST'] as const
}

export function getPostDcimRackReservationsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['rack-reservations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['rack-reservations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.dcim)['rack-reservations']['post']>[0]
      options?: Parameters<(typeof client.dcim)['rack-reservations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDcimRackReservationsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['rack-reservations'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDcimRackReservationsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['rack-reservations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['rack-reservations']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.dcim)['rack-reservations']['post']>[0]
          options?: Parameters<(typeof client.dcim)['rack-reservations']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDcimRackReservationsIndexMutationOptions<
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

export function getDcimRackReservationsIdIndexQueryKey(
  params: Parameters<(typeof client.dcim)['rack-reservations']>[0],
) {
  return ['dcim', '/dcim/rack-reservations/{id}/', params] as const
}

export function getDcimRackReservationsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-reservations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-reservations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['rack-reservations']>[0],
  options?: Parameters<ReturnType<(typeof client.dcim)['rack-reservations']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-reservations']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimRackReservationsIdIndexQueryKey>
  >({
    queryKey: getDcimRackReservationsIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['rack-reservations'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimRackReservationsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-reservations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-reservations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['rack-reservations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-reservations']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimRackReservationsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['rack-reservations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimRackReservationsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimRackReservationsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-reservations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-reservations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['rack-reservations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-reservations']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimRackReservationsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['rack-reservations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimRackReservationsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDcimRackReservationsIdIndexMutationKey() {
  return ['dcim', '/dcim/rack-reservations/{id}/', 'PUT'] as const
}

export function getPutDcimRackReservationsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-reservations']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['rack-reservations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-reservations']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['rack-reservations']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['rack-reservations']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDcimRackReservationsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['rack-reservations'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDcimRackReservationsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-reservations']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['rack-reservations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-reservations']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['rack-reservations']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['rack-reservations']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDcimRackReservationsIdIndexMutationOptions<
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

export function getDeleteDcimRackReservationsIdIndexMutationKey() {
  return ['dcim', '/dcim/rack-reservations/{id}/', 'DELETE'] as const
}

export function getDeleteDcimRackReservationsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-reservations']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['rack-reservations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-reservations']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.dcim)['rack-reservations']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['rack-reservations']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDcimRackReservationsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['rack-reservations'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDcimRackReservationsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-reservations']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['rack-reservations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-reservations']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.dcim)['rack-reservations']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['rack-reservations']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDcimRackReservationsIdIndexMutationOptions<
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

export function getPatchDcimRackReservationsIdIndexMutationKey() {
  return ['dcim', '/dcim/rack-reservations/{id}/', 'PATCH'] as const
}

export function getPatchDcimRackReservationsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-reservations']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['rack-reservations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-reservations']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['rack-reservations']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['rack-reservations']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDcimRackReservationsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['rack-reservations'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDcimRackReservationsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-reservations']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['rack-reservations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-reservations']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['rack-reservations']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['rack-reservations']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDcimRackReservationsIdIndexMutationOptions<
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

export function getDcimRackRolesIndexQueryKey(
  options?: Parameters<(typeof client.dcim)['rack-roles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/rack-roles/', keyArgs] as const
}

export function getDcimRackRolesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['rack-roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['rack-roles']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.dcim)['rack-roles']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['rack-roles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimRackRolesIndexQueryKey>
  >({
    queryKey: getDcimRackRolesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['rack-roles'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimRackRolesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['rack-roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['rack-roles']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['rack-roles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimRackRolesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['rack-roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDcimRackRolesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDcimRackRolesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['rack-roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['rack-roles']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['rack-roles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimRackRolesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['rack-roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDcimRackRolesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDcimRackRolesIndexMutationKey() {
  return ['dcim', '/dcim/rack-roles/', 'POST'] as const
}

export function getPostDcimRackRolesIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['rack-roles']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['rack-roles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.dcim)['rack-roles']['post']>[0]
      options?: Parameters<(typeof client.dcim)['rack-roles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDcimRackRolesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['rack-roles'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDcimRackRolesIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['rack-roles']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['rack-roles']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.dcim)['rack-roles']['post']>[0]
          options?: Parameters<(typeof client.dcim)['rack-roles']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDcimRackRolesIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDcimRackRolesIdIndexQueryKey(
  params: Parameters<(typeof client.dcim)['rack-roles']>[0],
) {
  return ['dcim', '/dcim/rack-roles/{id}/', params] as const
}

export function getDcimRackRolesIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-roles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-roles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['rack-roles']>[0],
  options?: Parameters<ReturnType<(typeof client.dcim)['rack-roles']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-roles']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimRackRolesIdIndexQueryKey>
  >({
    queryKey: getDcimRackRolesIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['rack-roles'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimRackRolesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-roles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-roles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['rack-roles']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-roles']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimRackRolesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['rack-roles']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimRackRolesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimRackRolesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-roles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-roles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['rack-roles']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-roles']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimRackRolesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['rack-roles']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimRackRolesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDcimRackRolesIdIndexMutationKey() {
  return ['dcim', '/dcim/rack-roles/{id}/', 'PUT'] as const
}

export function getPutDcimRackRolesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-roles']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['rack-roles']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-roles']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['rack-roles']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['rack-roles']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDcimRackRolesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['rack-roles'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDcimRackRolesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-roles']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['rack-roles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-roles']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['rack-roles']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['rack-roles']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDcimRackRolesIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteDcimRackRolesIdIndexMutationKey() {
  return ['dcim', '/dcim/rack-roles/{id}/', 'DELETE'] as const
}

export function getDeleteDcimRackRolesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-roles']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['rack-roles']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-roles']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.dcim)['rack-roles']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['rack-roles']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDcimRackRolesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['rack-roles'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDcimRackRolesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-roles']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['rack-roles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-roles']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.dcim)['rack-roles']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['rack-roles']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDcimRackRolesIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPatchDcimRackRolesIdIndexMutationKey() {
  return ['dcim', '/dcim/rack-roles/{id}/', 'PATCH'] as const
}

export function getPatchDcimRackRolesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-roles']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['rack-roles']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-roles']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['rack-roles']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['rack-roles']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDcimRackRolesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['rack-roles'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDcimRackRolesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-roles']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['rack-roles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-roles']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['rack-roles']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['rack-roles']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDcimRackRolesIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDcimRacksIndexQueryKey(options?: Parameters<typeof client.dcim.racks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/racks/', keyArgs] as const
}

export function getDcimRacksIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.dcim.racks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.racks.get>>['error'], null>,
>(options?: Parameters<typeof client.dcim.racks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dcim.racks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDcimRacksIndexQueryKey>
  >({
    queryKey: getDcimRacksIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim.racks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimRacksIndex<
  TData = Extract<Awaited<ReturnType<typeof client.dcim.racks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.racks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dcim.racks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDcimRacksIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dcim.racks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDcimRacksIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDcimRacksIndex<
  TData = Extract<Awaited<ReturnType<typeof client.dcim.racks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.racks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dcim.racks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDcimRacksIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dcim.racks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDcimRacksIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDcimRacksIndexMutationKey() {
  return ['dcim', '/dcim/racks/', 'POST'] as const
}

export function getPostDcimRacksIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.racks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dcim.racks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.dcim.racks.post>[0]
      options?: Parameters<typeof client.dcim.racks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDcimRacksIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim.racks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDcimRacksIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.racks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.dcim.racks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.dcim.racks.post>[0]
          options?: Parameters<typeof client.dcim.racks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDcimRacksIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDcimRacksIdIndexQueryKey(params: Parameters<typeof client.dcim.racks>[0]) {
  return ['dcim', '/dcim/racks/{id}/', params] as const
}

export function getDcimRacksIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dcim.racks>[0],
  options?: Parameters<ReturnType<typeof client.dcim.racks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimRacksIdIndexQueryKey>
  >({
    queryKey: getDcimRacksIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim
        .racks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDcimRacksIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dcim.racks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimRacksIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dcim.racks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDcimRacksIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDcimRacksIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dcim.racks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimRacksIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dcim.racks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDcimRacksIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutDcimRacksIdIndexMutationKey() {
  return ['dcim', '/dcim/racks/{id}/', 'PUT'] as const
}

export function getPutDcimRacksIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dcim.racks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.dcim.racks>['put']>[0]
      options?: Parameters<ReturnType<typeof client.dcim.racks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDcimRacksIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim.racks(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDcimRacksIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dcim.racks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.dcim.racks>['put']>[0]
          options?: Parameters<ReturnType<typeof client.dcim.racks>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDcimRacksIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDcimRacksIdIndexMutationKey() {
  return ['dcim', '/dcim/racks/{id}/', 'DELETE'] as const
}

export function getDeleteDcimRacksIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dcim.racks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.dcim.racks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.dcim.racks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDcimRacksIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim.racks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDcimRacksIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dcim.racks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.dcim.racks>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.dcim.racks>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDcimRacksIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchDcimRacksIdIndexMutationKey() {
  return ['dcim', '/dcim/racks/{id}/', 'PATCH'] as const
}

export function getPatchDcimRacksIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dcim.racks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.dcim.racks>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.dcim.racks>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDcimRacksIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim.racks(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDcimRacksIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dcim.racks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.dcim.racks>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.dcim.racks>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDcimRacksIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDcimRacksIdElevationIndexQueryKey(
  params: Parameters<typeof client.dcim.racks>[0],
  options?: Parameters<ReturnType<typeof client.dcim.racks>['elevation']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/racks/{id}/elevation/', params, keyArgs] as const
}

export function getDcimRacksIdElevationIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['elevation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['elevation']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.racks>[0],
  options?: Parameters<ReturnType<typeof client.dcim.racks>['elevation']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['elevation']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimRacksIdElevationIndexQueryKey>
  >({
    queryKey: getDcimRacksIdElevationIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim
        .racks(params)
        .elevation.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDcimRacksIdElevationIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['elevation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['elevation']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.racks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['elevation']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimRacksIdElevationIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dcim.racks>['elevation']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimRacksIdElevationIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimRacksIdElevationIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['elevation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['elevation']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.racks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['elevation']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimRacksIdElevationIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dcim.racks>['elevation']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimRacksIdElevationIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDcimRearPortTemplatesIndexQueryKey(
  options?: Parameters<(typeof client.dcim)['rear-port-templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/rear-port-templates/', keyArgs] as const
}

export function getDcimRearPortTemplatesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['rear-port-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['rear-port-templates']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.dcim)['rear-port-templates']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['rear-port-templates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimRearPortTemplatesIndexQueryKey>
  >({
    queryKey: getDcimRearPortTemplatesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['rear-port-templates'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimRearPortTemplatesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['rear-port-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['rear-port-templates']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['rear-port-templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimRearPortTemplatesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['rear-port-templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDcimRearPortTemplatesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDcimRearPortTemplatesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['rear-port-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['rear-port-templates']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['rear-port-templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimRearPortTemplatesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['rear-port-templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDcimRearPortTemplatesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDcimRearPortTemplatesIndexMutationKey() {
  return ['dcim', '/dcim/rear-port-templates/', 'POST'] as const
}

export function getPostDcimRearPortTemplatesIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['rear-port-templates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['rear-port-templates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.dcim)['rear-port-templates']['post']>[0]
      options?: Parameters<(typeof client.dcim)['rear-port-templates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDcimRearPortTemplatesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['rear-port-templates'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDcimRearPortTemplatesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['rear-port-templates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['rear-port-templates']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.dcim)['rear-port-templates']['post']>[0]
          options?: Parameters<(typeof client.dcim)['rear-port-templates']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDcimRearPortTemplatesIndexMutationOptions<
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

export function getDcimRearPortTemplatesIdIndexQueryKey(
  params: Parameters<(typeof client.dcim)['rear-port-templates']>[0],
) {
  return ['dcim', '/dcim/rear-port-templates/{id}/', params] as const
}

export function getDcimRearPortTemplatesIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-port-templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-port-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['rear-port-templates']>[0],
  options?: Parameters<ReturnType<(typeof client.dcim)['rear-port-templates']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-port-templates']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimRearPortTemplatesIdIndexQueryKey>
  >({
    queryKey: getDcimRearPortTemplatesIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['rear-port-templates'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimRearPortTemplatesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-port-templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-port-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['rear-port-templates']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-port-templates']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimRearPortTemplatesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['rear-port-templates']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimRearPortTemplatesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimRearPortTemplatesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-port-templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-port-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['rear-port-templates']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-port-templates']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimRearPortTemplatesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['rear-port-templates']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimRearPortTemplatesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDcimRearPortTemplatesIdIndexMutationKey() {
  return ['dcim', '/dcim/rear-port-templates/{id}/', 'PUT'] as const
}

export function getPutDcimRearPortTemplatesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-port-templates']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['rear-port-templates']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-port-templates']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['rear-port-templates']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['rear-port-templates']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDcimRearPortTemplatesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['rear-port-templates'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDcimRearPortTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-port-templates']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['rear-port-templates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-port-templates']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['rear-port-templates']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['rear-port-templates']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDcimRearPortTemplatesIdIndexMutationOptions<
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

export function getDeleteDcimRearPortTemplatesIdIndexMutationKey() {
  return ['dcim', '/dcim/rear-port-templates/{id}/', 'DELETE'] as const
}

export function getDeleteDcimRearPortTemplatesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-port-templates']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['rear-port-templates']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-port-templates']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.dcim)['rear-port-templates']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['rear-port-templates']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDcimRearPortTemplatesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['rear-port-templates'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDcimRearPortTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-port-templates']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['rear-port-templates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-port-templates']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.dcim)['rear-port-templates']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['rear-port-templates']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDcimRearPortTemplatesIdIndexMutationOptions<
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

export function getPatchDcimRearPortTemplatesIdIndexMutationKey() {
  return ['dcim', '/dcim/rear-port-templates/{id}/', 'PATCH'] as const
}

export function getPatchDcimRearPortTemplatesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-port-templates']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['rear-port-templates']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-port-templates']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['rear-port-templates']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['rear-port-templates']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDcimRearPortTemplatesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['rear-port-templates'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDcimRearPortTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-port-templates']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['rear-port-templates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-port-templates']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['rear-port-templates']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['rear-port-templates']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDcimRearPortTemplatesIdIndexMutationOptions<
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

export function getDcimRearPortsIndexQueryKey(
  options?: Parameters<(typeof client.dcim)['rear-ports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/rear-ports/', keyArgs] as const
}

export function getDcimRearPortsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['rear-ports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['rear-ports']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.dcim)['rear-ports']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['rear-ports']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimRearPortsIndexQueryKey>
  >({
    queryKey: getDcimRearPortsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['rear-ports'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimRearPortsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['rear-ports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['rear-ports']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['rear-ports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimRearPortsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['rear-ports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDcimRearPortsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDcimRearPortsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['rear-ports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['rear-ports']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['rear-ports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimRearPortsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['rear-ports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDcimRearPortsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDcimRearPortsIndexMutationKey() {
  return ['dcim', '/dcim/rear-ports/', 'POST'] as const
}

export function getPostDcimRearPortsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['rear-ports']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['rear-ports']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.dcim)['rear-ports']['post']>[0]
      options?: Parameters<(typeof client.dcim)['rear-ports']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDcimRearPortsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['rear-ports'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDcimRearPortsIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['rear-ports']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['rear-ports']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.dcim)['rear-ports']['post']>[0]
          options?: Parameters<(typeof client.dcim)['rear-ports']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDcimRearPortsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDcimRearPortsIdIndexQueryKey(
  params: Parameters<(typeof client.dcim)['rear-ports']>[0],
) {
  return ['dcim', '/dcim/rear-ports/{id}/', params] as const
}

export function getDcimRearPortsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['rear-ports']>[0],
  options?: Parameters<ReturnType<(typeof client.dcim)['rear-ports']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimRearPortsIdIndexQueryKey>
  >({
    queryKey: getDcimRearPortsIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['rear-ports'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimRearPortsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['rear-ports']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimRearPortsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['rear-ports']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimRearPortsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimRearPortsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['rear-ports']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimRearPortsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['rear-ports']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimRearPortsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDcimRearPortsIdIndexMutationKey() {
  return ['dcim', '/dcim/rear-ports/{id}/', 'PUT'] as const
}

export function getPutDcimRearPortsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['rear-ports']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['rear-ports']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['rear-ports']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDcimRearPortsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['rear-ports'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDcimRearPortsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['rear-ports']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['rear-ports']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['rear-ports']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDcimRearPortsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteDcimRearPortsIdIndexMutationKey() {
  return ['dcim', '/dcim/rear-ports/{id}/', 'DELETE'] as const
}

export function getDeleteDcimRearPortsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['rear-ports']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.dcim)['rear-ports']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['rear-ports']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDcimRearPortsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['rear-ports'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDcimRearPortsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['rear-ports']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.dcim)['rear-ports']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['rear-ports']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDcimRearPortsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPatchDcimRearPortsIdIndexMutationKey() {
  return ['dcim', '/dcim/rear-ports/{id}/', 'PATCH'] as const
}

export function getPatchDcimRearPortsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['rear-ports']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['rear-ports']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['rear-ports']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDcimRearPortsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['rear-ports'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDcimRearPortsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['rear-ports']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['rear-ports']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['rear-ports']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDcimRearPortsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDcimRearPortsIdTraceIndexQueryKey(
  params: Parameters<(typeof client.dcim)['rear-ports']>[0],
) {
  return ['dcim', '/dcim/rear-ports/{id}/trace/', params] as const
}

export function getDcimRearPortsIdTraceIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['trace']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['trace']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['rear-ports']>[0],
  options?: Parameters<ReturnType<(typeof client.dcim)['rear-ports']>['trace']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['trace']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimRearPortsIdTraceIndexQueryKey>
  >({
    queryKey: getDcimRearPortsIdTraceIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['rear-ports'](params).trace.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimRearPortsIdTraceIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['trace']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['trace']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['rear-ports']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['trace']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimRearPortsIdTraceIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['rear-ports']>['trace']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimRearPortsIdTraceIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimRearPortsIdTraceIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['trace']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['trace']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['rear-ports']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['trace']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimRearPortsIdTraceIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['rear-ports']>['trace']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimRearPortsIdTraceIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDcimRegionsIndexQueryKey(
  options?: Parameters<typeof client.dcim.regions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/regions/', keyArgs] as const
}

export function getDcimRegionsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.dcim.regions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.regions.get>>['error'], null>,
>(options?: Parameters<typeof client.dcim.regions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dcim.regions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDcimRegionsIndexQueryKey>
  >({
    queryKey: getDcimRegionsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim.regions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimRegionsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.dcim.regions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.regions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dcim.regions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDcimRegionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dcim.regions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDcimRegionsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDcimRegionsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.dcim.regions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.regions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dcim.regions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDcimRegionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dcim.regions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDcimRegionsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDcimRegionsIndexMutationKey() {
  return ['dcim', '/dcim/regions/', 'POST'] as const
}

export function getPostDcimRegionsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.regions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dcim.regions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.dcim.regions.post>[0]
      options?: Parameters<typeof client.dcim.regions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDcimRegionsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim.regions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDcimRegionsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.regions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.dcim.regions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.dcim.regions.post>[0]
          options?: Parameters<typeof client.dcim.regions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDcimRegionsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDcimRegionsIdIndexQueryKey(params: Parameters<typeof client.dcim.regions>[0]) {
  return ['dcim', '/dcim/regions/{id}/', params] as const
}

export function getDcimRegionsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dcim.regions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.regions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.regions>[0],
  options?: Parameters<ReturnType<typeof client.dcim.regions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dcim.regions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimRegionsIdIndexQueryKey>
  >({
    queryKey: getDcimRegionsIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim
        .regions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDcimRegionsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dcim.regions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.regions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.regions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.regions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimRegionsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dcim.regions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDcimRegionsIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDcimRegionsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dcim.regions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.regions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.regions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.regions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimRegionsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dcim.regions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDcimRegionsIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutDcimRegionsIdIndexMutationKey() {
  return ['dcim', '/dcim/regions/{id}/', 'PUT'] as const
}

export function getPutDcimRegionsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.regions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dcim.regions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dcim.regions>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.dcim.regions>['put']>[0]
      options?: Parameters<ReturnType<typeof client.dcim.regions>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDcimRegionsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim.regions(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDcimRegionsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.regions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dcim.regions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.regions>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.dcim.regions>['put']>[0]
          options?: Parameters<ReturnType<typeof client.dcim.regions>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDcimRegionsIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDcimRegionsIdIndexMutationKey() {
  return ['dcim', '/dcim/regions/{id}/', 'DELETE'] as const
}

export function getDeleteDcimRegionsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.regions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dcim.regions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dcim.regions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.dcim.regions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.dcim.regions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDcimRegionsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim.regions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDcimRegionsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.regions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dcim.regions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.regions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.dcim.regions>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.dcim.regions>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDcimRegionsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPatchDcimRegionsIdIndexMutationKey() {
  return ['dcim', '/dcim/regions/{id}/', 'PATCH'] as const
}

export function getPatchDcimRegionsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.regions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dcim.regions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dcim.regions>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.dcim.regions>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.dcim.regions>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDcimRegionsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim.regions(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDcimRegionsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.regions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dcim.regions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.regions>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.dcim.regions>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.dcim.regions>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDcimRegionsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDcimSitesIndexQueryKey(options?: Parameters<typeof client.dcim.sites.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/sites/', keyArgs] as const
}

export function getDcimSitesIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.dcim.sites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.sites.get>>['error'], null>,
>(options?: Parameters<typeof client.dcim.sites.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dcim.sites.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDcimSitesIndexQueryKey>
  >({
    queryKey: getDcimSitesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim.sites.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimSitesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.dcim.sites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.sites.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dcim.sites.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDcimSitesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dcim.sites.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDcimSitesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDcimSitesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.dcim.sites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.sites.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dcim.sites.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDcimSitesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dcim.sites.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDcimSitesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDcimSitesIndexMutationKey() {
  return ['dcim', '/dcim/sites/', 'POST'] as const
}

export function getPostDcimSitesIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.sites.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dcim.sites.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.dcim.sites.post>[0]
      options?: Parameters<typeof client.dcim.sites.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDcimSitesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim.sites.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDcimSitesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.sites.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.dcim.sites.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.dcim.sites.post>[0]
          options?: Parameters<typeof client.dcim.sites.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDcimSitesIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDcimSitesIdIndexQueryKey(params: Parameters<typeof client.dcim.sites>[0]) {
  return ['dcim', '/dcim/sites/{id}/', params] as const
}

export function getDcimSitesIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dcim.sites>[0],
  options?: Parameters<ReturnType<typeof client.dcim.sites>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimSitesIdIndexQueryKey>
  >({
    queryKey: getDcimSitesIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim
        .sites(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDcimSitesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dcim.sites>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimSitesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dcim.sites>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDcimSitesIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDcimSitesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dcim.sites>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimSitesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dcim.sites>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDcimSitesIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutDcimSitesIdIndexMutationKey() {
  return ['dcim', '/dcim/sites/{id}/', 'PUT'] as const
}

export function getPutDcimSitesIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dcim.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.dcim.sites>['put']>[0]
      options?: Parameters<ReturnType<typeof client.dcim.sites>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDcimSitesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim.sites(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDcimSitesIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dcim.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.dcim.sites>['put']>[0]
          options?: Parameters<ReturnType<typeof client.dcim.sites>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDcimSitesIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDcimSitesIdIndexMutationKey() {
  return ['dcim', '/dcim/sites/{id}/', 'DELETE'] as const
}

export function getDeleteDcimSitesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dcim.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.dcim.sites>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.dcim.sites>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDcimSitesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim.sites(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDcimSitesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dcim.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.dcim.sites>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.dcim.sites>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDcimSitesIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchDcimSitesIdIndexMutationKey() {
  return ['dcim', '/dcim/sites/{id}/', 'PATCH'] as const
}

export function getPatchDcimSitesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dcim.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.dcim.sites>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.dcim.sites>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDcimSitesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim.sites(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDcimSitesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dcim.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.dcim.sites>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.dcim.sites>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDcimSitesIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDcimSitesIdGraphsIndexQueryKey(params: Parameters<typeof client.dcim.sites>[0]) {
  return ['dcim', '/dcim/sites/{id}/graphs/', params] as const
}

export function getDcimSitesIdGraphsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['graphs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['graphs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.sites>[0],
  options?: Parameters<ReturnType<typeof client.dcim.sites>['graphs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['graphs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimSitesIdGraphsIndexQueryKey>
  >({
    queryKey: getDcimSitesIdGraphsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim
        .sites(params)
        .graphs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDcimSitesIdGraphsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['graphs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['graphs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.sites>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['graphs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimSitesIdGraphsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dcim.sites>['graphs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimSitesIdGraphsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimSitesIdGraphsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['graphs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['graphs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.sites>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['graphs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimSitesIdGraphsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dcim.sites>['graphs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimSitesIdGraphsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDcimVirtualChassisIndexQueryKey(
  options?: Parameters<(typeof client.dcim)['virtual-chassis']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/virtual-chassis/', keyArgs] as const
}

export function getDcimVirtualChassisIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['virtual-chassis']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['virtual-chassis']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.dcim)['virtual-chassis']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['virtual-chassis']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimVirtualChassisIndexQueryKey>
  >({
    queryKey: getDcimVirtualChassisIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['virtual-chassis'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimVirtualChassisIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['virtual-chassis']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['virtual-chassis']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['virtual-chassis']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimVirtualChassisIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['virtual-chassis']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDcimVirtualChassisIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDcimVirtualChassisIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dcim)['virtual-chassis']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['virtual-chassis']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['virtual-chassis']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimVirtualChassisIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['virtual-chassis']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDcimVirtualChassisIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDcimVirtualChassisIndexMutationKey() {
  return ['dcim', '/dcim/virtual-chassis/', 'POST'] as const
}

export function getPostDcimVirtualChassisIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['virtual-chassis']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['virtual-chassis']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.dcim)['virtual-chassis']['post']>[0]
      options?: Parameters<(typeof client.dcim)['virtual-chassis']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDcimVirtualChassisIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['virtual-chassis'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDcimVirtualChassisIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['virtual-chassis']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dcim)['virtual-chassis']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.dcim)['virtual-chassis']['post']>[0]
          options?: Parameters<(typeof client.dcim)['virtual-chassis']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDcimVirtualChassisIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDcimVirtualChassisIdIndexQueryKey(
  params: Parameters<(typeof client.dcim)['virtual-chassis']>[0],
) {
  return ['dcim', '/dcim/virtual-chassis/{id}/', params] as const
}

export function getDcimVirtualChassisIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['virtual-chassis']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['virtual-chassis']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['virtual-chassis']>[0],
  options?: Parameters<ReturnType<(typeof client.dcim)['virtual-chassis']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['virtual-chassis']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDcimVirtualChassisIdIndexQueryKey>
  >({
    queryKey: getDcimVirtualChassisIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dcim['virtual-chassis'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDcimVirtualChassisIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['virtual-chassis']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['virtual-chassis']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['virtual-chassis']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['virtual-chassis']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimVirtualChassisIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['virtual-chassis']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDcimVirtualChassisIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDcimVirtualChassisIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['virtual-chassis']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['virtual-chassis']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['virtual-chassis']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['virtual-chassis']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDcimVirtualChassisIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dcim)['virtual-chassis']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDcimVirtualChassisIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDcimVirtualChassisIdIndexMutationKey() {
  return ['dcim', '/dcim/virtual-chassis/{id}/', 'PUT'] as const
}

export function getPutDcimVirtualChassisIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['virtual-chassis']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['virtual-chassis']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['virtual-chassis']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['virtual-chassis']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['virtual-chassis']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDcimVirtualChassisIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['virtual-chassis'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDcimVirtualChassisIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['virtual-chassis']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['virtual-chassis']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['virtual-chassis']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['virtual-chassis']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['virtual-chassis']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDcimVirtualChassisIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteDcimVirtualChassisIdIndexMutationKey() {
  return ['dcim', '/dcim/virtual-chassis/{id}/', 'DELETE'] as const
}

export function getDeleteDcimVirtualChassisIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['virtual-chassis']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['virtual-chassis']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['virtual-chassis']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.dcim)['virtual-chassis']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['virtual-chassis']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDcimVirtualChassisIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['virtual-chassis'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDcimVirtualChassisIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['virtual-chassis']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['virtual-chassis']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['virtual-chassis']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.dcim)['virtual-chassis']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['virtual-chassis']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDcimVirtualChassisIdIndexMutationOptions<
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

export function getPatchDcimVirtualChassisIdIndexMutationKey() {
  return ['dcim', '/dcim/virtual-chassis/{id}/', 'PATCH'] as const
}

export function getPatchDcimVirtualChassisIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['virtual-chassis']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.dcim)['virtual-chassis']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dcim)['virtual-chassis']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.dcim)['virtual-chassis']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.dcim)['virtual-chassis']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDcimVirtualChassisIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dcim['virtual-chassis'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDcimVirtualChassisIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['virtual-chassis']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.dcim)['virtual-chassis']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.dcim)['virtual-chassis']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.dcim)['virtual-chassis']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client.dcim)['virtual-chassis']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDcimVirtualChassisIdIndexMutationOptions<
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

export function getExtrasCustomFieldChoicesIndexQueryKey() {
  return ['extras', '/extras/_custom_field_choices/'] as const
}

export function getExtrasCustomFieldChoicesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.extras._custom_field_choices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.extras._custom_field_choices.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.extras._custom_field_choices.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.extras._custom_field_choices.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExtrasCustomFieldChoicesIndexQueryKey>
  >({
    queryKey: getExtrasCustomFieldChoicesIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.extras._custom_field_choices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExtrasCustomFieldChoicesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.extras._custom_field_choices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.extras._custom_field_choices.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.extras._custom_field_choices.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExtrasCustomFieldChoicesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.extras._custom_field_choices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getExtrasCustomFieldChoicesIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseExtrasCustomFieldChoicesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.extras._custom_field_choices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.extras._custom_field_choices.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.extras._custom_field_choices.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExtrasCustomFieldChoicesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.extras._custom_field_choices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getExtrasCustomFieldChoicesIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getExtrasCustomFieldChoicesIdIndexQueryKey(
  params: Parameters<typeof client.extras._custom_field_choices>[0],
) {
  return ['extras', '/extras/_custom_field_choices/{id}/', params] as const
}

export function getExtrasCustomFieldChoicesIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.extras._custom_field_choices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras._custom_field_choices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.extras._custom_field_choices>[0],
  options?: Parameters<ReturnType<typeof client.extras._custom_field_choices>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.extras._custom_field_choices>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExtrasCustomFieldChoicesIdIndexQueryKey>
  >({
    queryKey: getExtrasCustomFieldChoicesIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.extras
        ._custom_field_choices(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useExtrasCustomFieldChoicesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.extras._custom_field_choices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras._custom_field_choices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.extras._custom_field_choices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.extras._custom_field_choices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExtrasCustomFieldChoicesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.extras._custom_field_choices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getExtrasCustomFieldChoicesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseExtrasCustomFieldChoicesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.extras._custom_field_choices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras._custom_field_choices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.extras._custom_field_choices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.extras._custom_field_choices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExtrasCustomFieldChoicesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.extras._custom_field_choices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getExtrasCustomFieldChoicesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getExtrasConfigContextsIndexQueryKey(
  options?: Parameters<(typeof client.extras)['config-contexts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['extras', '/extras/config-contexts/', keyArgs] as const
}

export function getExtrasConfigContextsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.extras)['config-contexts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.extras)['config-contexts']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.extras)['config-contexts']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.extras)['config-contexts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExtrasConfigContextsIndexQueryKey>
  >({
    queryKey: getExtrasConfigContextsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.extras['config-contexts'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExtrasConfigContextsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.extras)['config-contexts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.extras)['config-contexts']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.extras)['config-contexts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExtrasConfigContextsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.extras)['config-contexts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getExtrasConfigContextsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseExtrasConfigContextsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.extras)['config-contexts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.extras)['config-contexts']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.extras)['config-contexts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExtrasConfigContextsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.extras)['config-contexts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getExtrasConfigContextsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostExtrasConfigContextsIndexMutationKey() {
  return ['extras', '/extras/config-contexts/', 'POST'] as const
}

export function getPostExtrasConfigContextsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.extras)['config-contexts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.extras)['config-contexts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.extras)['config-contexts']['post']>[0]
      options?: Parameters<(typeof client.extras)['config-contexts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExtrasConfigContextsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.extras['config-contexts'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostExtrasConfigContextsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.extras)['config-contexts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.extras)['config-contexts']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.extras)['config-contexts']['post']>[0]
          options?: Parameters<(typeof client.extras)['config-contexts']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostExtrasConfigContextsIndexMutationOptions<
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

export function getExtrasConfigContextsIdIndexQueryKey(
  params: Parameters<(typeof client.extras)['config-contexts']>[0],
) {
  return ['extras', '/extras/config-contexts/{id}/', params] as const
}

export function getExtrasConfigContextsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['config-contexts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['config-contexts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.extras)['config-contexts']>[0],
  options?: Parameters<ReturnType<(typeof client.extras)['config-contexts']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.extras)['config-contexts']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExtrasConfigContextsIdIndexQueryKey>
  >({
    queryKey: getExtrasConfigContextsIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.extras['config-contexts'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExtrasConfigContextsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['config-contexts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['config-contexts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.extras)['config-contexts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.extras)['config-contexts']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExtrasConfigContextsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.extras)['config-contexts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getExtrasConfigContextsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseExtrasConfigContextsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['config-contexts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['config-contexts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.extras)['config-contexts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.extras)['config-contexts']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExtrasConfigContextsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.extras)['config-contexts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getExtrasConfigContextsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutExtrasConfigContextsIdIndexMutationKey() {
  return ['extras', '/extras/config-contexts/{id}/', 'PUT'] as const
}

export function getPutExtrasConfigContextsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['config-contexts']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.extras)['config-contexts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.extras)['config-contexts']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.extras)['config-contexts']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.extras)['config-contexts']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutExtrasConfigContextsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.extras['config-contexts'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutExtrasConfigContextsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['config-contexts']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.extras)['config-contexts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.extras)['config-contexts']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.extras)['config-contexts']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.extras)['config-contexts']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutExtrasConfigContextsIdIndexMutationOptions<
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

export function getDeleteExtrasConfigContextsIdIndexMutationKey() {
  return ['extras', '/extras/config-contexts/{id}/', 'DELETE'] as const
}

export function getDeleteExtrasConfigContextsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['config-contexts']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.extras)['config-contexts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.extras)['config-contexts']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.extras)['config-contexts']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.extras)['config-contexts']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteExtrasConfigContextsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.extras['config-contexts'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteExtrasConfigContextsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['config-contexts']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.extras)['config-contexts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.extras)['config-contexts']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.extras)['config-contexts']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.extras)['config-contexts']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteExtrasConfigContextsIdIndexMutationOptions<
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

export function getPatchExtrasConfigContextsIdIndexMutationKey() {
  return ['extras', '/extras/config-contexts/{id}/', 'PATCH'] as const
}

export function getPatchExtrasConfigContextsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['config-contexts']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.extras)['config-contexts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.extras)['config-contexts']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.extras)['config-contexts']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.extras)['config-contexts']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchExtrasConfigContextsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.extras['config-contexts'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchExtrasConfigContextsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['config-contexts']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.extras)['config-contexts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.extras)['config-contexts']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.extras)['config-contexts']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client.extras)['config-contexts']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchExtrasConfigContextsIdIndexMutationOptions<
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

export function getExtrasExportTemplatesIndexQueryKey(
  options?: Parameters<(typeof client.extras)['export-templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['extras', '/extras/export-templates/', keyArgs] as const
}

export function getExtrasExportTemplatesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.extras)['export-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.extras)['export-templates']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.extras)['export-templates']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.extras)['export-templates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExtrasExportTemplatesIndexQueryKey>
  >({
    queryKey: getExtrasExportTemplatesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.extras['export-templates'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExtrasExportTemplatesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.extras)['export-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.extras)['export-templates']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.extras)['export-templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExtrasExportTemplatesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.extras)['export-templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getExtrasExportTemplatesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseExtrasExportTemplatesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.extras)['export-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.extras)['export-templates']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.extras)['export-templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExtrasExportTemplatesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.extras)['export-templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getExtrasExportTemplatesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostExtrasExportTemplatesIndexMutationKey() {
  return ['extras', '/extras/export-templates/', 'POST'] as const
}

export function getPostExtrasExportTemplatesIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.extras)['export-templates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.extras)['export-templates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.extras)['export-templates']['post']>[0]
      options?: Parameters<(typeof client.extras)['export-templates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExtrasExportTemplatesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.extras['export-templates'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostExtrasExportTemplatesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.extras)['export-templates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.extras)['export-templates']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.extras)['export-templates']['post']>[0]
          options?: Parameters<(typeof client.extras)['export-templates']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostExtrasExportTemplatesIndexMutationOptions<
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

export function getExtrasExportTemplatesIdIndexQueryKey(
  params: Parameters<(typeof client.extras)['export-templates']>[0],
) {
  return ['extras', '/extras/export-templates/{id}/', params] as const
}

export function getExtrasExportTemplatesIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['export-templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['export-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.extras)['export-templates']>[0],
  options?: Parameters<ReturnType<(typeof client.extras)['export-templates']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.extras)['export-templates']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExtrasExportTemplatesIdIndexQueryKey>
  >({
    queryKey: getExtrasExportTemplatesIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.extras['export-templates'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExtrasExportTemplatesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['export-templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['export-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.extras)['export-templates']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.extras)['export-templates']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExtrasExportTemplatesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.extras)['export-templates']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getExtrasExportTemplatesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseExtrasExportTemplatesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['export-templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['export-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.extras)['export-templates']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.extras)['export-templates']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExtrasExportTemplatesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.extras)['export-templates']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getExtrasExportTemplatesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutExtrasExportTemplatesIdIndexMutationKey() {
  return ['extras', '/extras/export-templates/{id}/', 'PUT'] as const
}

export function getPutExtrasExportTemplatesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['export-templates']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.extras)['export-templates']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.extras)['export-templates']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.extras)['export-templates']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.extras)['export-templates']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutExtrasExportTemplatesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.extras['export-templates'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutExtrasExportTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['export-templates']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.extras)['export-templates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.extras)['export-templates']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.extras)['export-templates']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.extras)['export-templates']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutExtrasExportTemplatesIdIndexMutationOptions<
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

export function getDeleteExtrasExportTemplatesIdIndexMutationKey() {
  return ['extras', '/extras/export-templates/{id}/', 'DELETE'] as const
}

export function getDeleteExtrasExportTemplatesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['export-templates']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.extras)['export-templates']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.extras)['export-templates']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.extras)['export-templates']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.extras)['export-templates']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteExtrasExportTemplatesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.extras['export-templates'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteExtrasExportTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['export-templates']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.extras)['export-templates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.extras)['export-templates']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.extras)['export-templates']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.extras)['export-templates']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteExtrasExportTemplatesIdIndexMutationOptions<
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

export function getPatchExtrasExportTemplatesIdIndexMutationKey() {
  return ['extras', '/extras/export-templates/{id}/', 'PATCH'] as const
}

export function getPatchExtrasExportTemplatesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['export-templates']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.extras)['export-templates']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.extras)['export-templates']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.extras)['export-templates']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.extras)['export-templates']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchExtrasExportTemplatesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.extras['export-templates'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchExtrasExportTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['export-templates']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.extras)['export-templates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.extras)['export-templates']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.extras)['export-templates']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client.extras)['export-templates']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchExtrasExportTemplatesIdIndexMutationOptions<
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

export function getExtrasGraphsIndexQueryKey(
  options?: Parameters<typeof client.extras.graphs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['extras', '/extras/graphs/', keyArgs] as const
}

export function getExtrasGraphsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.extras.graphs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.extras.graphs.get>>['error'], null>,
>(options?: Parameters<typeof client.extras.graphs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.extras.graphs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getExtrasGraphsIndexQueryKey>
  >({
    queryKey: getExtrasGraphsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.extras.graphs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExtrasGraphsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.extras.graphs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.extras.graphs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.extras.graphs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getExtrasGraphsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.extras.graphs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getExtrasGraphsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseExtrasGraphsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.extras.graphs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.extras.graphs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.extras.graphs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getExtrasGraphsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.extras.graphs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getExtrasGraphsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostExtrasGraphsIndexMutationKey() {
  return ['extras', '/extras/graphs/', 'POST'] as const
}

export function getPostExtrasGraphsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.extras.graphs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.extras.graphs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.extras.graphs.post>[0]
      options?: Parameters<typeof client.extras.graphs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExtrasGraphsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.extras.graphs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostExtrasGraphsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.extras.graphs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.extras.graphs.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.extras.graphs.post>[0]
          options?: Parameters<typeof client.extras.graphs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostExtrasGraphsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getExtrasGraphsIdIndexQueryKey(params: Parameters<typeof client.extras.graphs>[0]) {
  return ['extras', '/extras/graphs/{id}/', params] as const
}

export function getExtrasGraphsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.extras.graphs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras.graphs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.extras.graphs>[0],
  options?: Parameters<ReturnType<typeof client.extras.graphs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.extras.graphs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExtrasGraphsIdIndexQueryKey>
  >({
    queryKey: getExtrasGraphsIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.extras
        .graphs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useExtrasGraphsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.extras.graphs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras.graphs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.extras.graphs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.extras.graphs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExtrasGraphsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.extras.graphs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getExtrasGraphsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseExtrasGraphsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.extras.graphs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras.graphs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.extras.graphs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.extras.graphs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExtrasGraphsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.extras.graphs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getExtrasGraphsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutExtrasGraphsIdIndexMutationKey() {
  return ['extras', '/extras/graphs/{id}/', 'PUT'] as const
}

export function getPutExtrasGraphsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras.graphs>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.extras.graphs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.extras.graphs>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.extras.graphs>['put']>[0]
      options?: Parameters<ReturnType<typeof client.extras.graphs>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutExtrasGraphsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.extras.graphs(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutExtrasGraphsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras.graphs>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.extras.graphs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.extras.graphs>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.extras.graphs>['put']>[0]
          options?: Parameters<ReturnType<typeof client.extras.graphs>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutExtrasGraphsIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteExtrasGraphsIdIndexMutationKey() {
  return ['extras', '/extras/graphs/{id}/', 'DELETE'] as const
}

export function getDeleteExtrasGraphsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras.graphs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.extras.graphs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.extras.graphs>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.extras.graphs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.extras.graphs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteExtrasGraphsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.extras.graphs(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteExtrasGraphsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras.graphs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.extras.graphs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.extras.graphs>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.extras.graphs>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.extras.graphs>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteExtrasGraphsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPatchExtrasGraphsIdIndexMutationKey() {
  return ['extras', '/extras/graphs/{id}/', 'PATCH'] as const
}

export function getPatchExtrasGraphsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras.graphs>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.extras.graphs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.extras.graphs>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.extras.graphs>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.extras.graphs>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchExtrasGraphsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.extras.graphs(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchExtrasGraphsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras.graphs>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.extras.graphs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.extras.graphs>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.extras.graphs>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.extras.graphs>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchExtrasGraphsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getExtrasImageAttachmentsIndexQueryKey(
  options?: Parameters<(typeof client.extras)['image-attachments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['extras', '/extras/image-attachments/', keyArgs] as const
}

export function getExtrasImageAttachmentsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.extras)['image-attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.extras)['image-attachments']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.extras)['image-attachments']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.extras)['image-attachments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExtrasImageAttachmentsIndexQueryKey>
  >({
    queryKey: getExtrasImageAttachmentsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.extras['image-attachments'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExtrasImageAttachmentsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.extras)['image-attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.extras)['image-attachments']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.extras)['image-attachments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExtrasImageAttachmentsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.extras)['image-attachments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getExtrasImageAttachmentsIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseExtrasImageAttachmentsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.extras)['image-attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.extras)['image-attachments']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.extras)['image-attachments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExtrasImageAttachmentsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.extras)['image-attachments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getExtrasImageAttachmentsIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostExtrasImageAttachmentsIndexMutationKey() {
  return ['extras', '/extras/image-attachments/', 'POST'] as const
}

export function getPostExtrasImageAttachmentsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.extras)['image-attachments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.extras)['image-attachments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.extras)['image-attachments']['post']>[0]
      options?: Parameters<(typeof client.extras)['image-attachments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExtrasImageAttachmentsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.extras['image-attachments'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostExtrasImageAttachmentsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.extras)['image-attachments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.extras)['image-attachments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.extras)['image-attachments']['post']>[0]
          options?: Parameters<(typeof client.extras)['image-attachments']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostExtrasImageAttachmentsIndexMutationOptions<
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

export function getExtrasImageAttachmentsIdIndexQueryKey(
  params: Parameters<(typeof client.extras)['image-attachments']>[0],
) {
  return ['extras', '/extras/image-attachments/{id}/', params] as const
}

export function getExtrasImageAttachmentsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['image-attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['image-attachments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.extras)['image-attachments']>[0],
  options?: Parameters<ReturnType<(typeof client.extras)['image-attachments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.extras)['image-attachments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExtrasImageAttachmentsIdIndexQueryKey>
  >({
    queryKey: getExtrasImageAttachmentsIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.extras['image-attachments'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExtrasImageAttachmentsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['image-attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['image-attachments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.extras)['image-attachments']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.extras)['image-attachments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExtrasImageAttachmentsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.extras)['image-attachments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getExtrasImageAttachmentsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseExtrasImageAttachmentsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['image-attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['image-attachments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.extras)['image-attachments']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.extras)['image-attachments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExtrasImageAttachmentsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.extras)['image-attachments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getExtrasImageAttachmentsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutExtrasImageAttachmentsIdIndexMutationKey() {
  return ['extras', '/extras/image-attachments/{id}/', 'PUT'] as const
}

export function getPutExtrasImageAttachmentsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['image-attachments']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.extras)['image-attachments']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.extras)['image-attachments']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.extras)['image-attachments']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.extras)['image-attachments']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutExtrasImageAttachmentsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.extras['image-attachments'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutExtrasImageAttachmentsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['image-attachments']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.extras)['image-attachments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.extras)['image-attachments']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.extras)['image-attachments']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.extras)['image-attachments']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutExtrasImageAttachmentsIdIndexMutationOptions<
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

export function getDeleteExtrasImageAttachmentsIdIndexMutationKey() {
  return ['extras', '/extras/image-attachments/{id}/', 'DELETE'] as const
}

export function getDeleteExtrasImageAttachmentsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['image-attachments']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.extras)['image-attachments']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.extras)['image-attachments']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.extras)['image-attachments']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.extras)['image-attachments']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteExtrasImageAttachmentsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.extras['image-attachments'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteExtrasImageAttachmentsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['image-attachments']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.extras)['image-attachments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.extras)['image-attachments']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.extras)['image-attachments']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.extras)['image-attachments']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteExtrasImageAttachmentsIdIndexMutationOptions<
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

export function getPatchExtrasImageAttachmentsIdIndexMutationKey() {
  return ['extras', '/extras/image-attachments/{id}/', 'PATCH'] as const
}

export function getPatchExtrasImageAttachmentsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['image-attachments']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.extras)['image-attachments']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.extras)['image-attachments']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.extras)['image-attachments']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.extras)['image-attachments']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchExtrasImageAttachmentsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.extras['image-attachments'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchExtrasImageAttachmentsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['image-attachments']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.extras)['image-attachments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.extras)['image-attachments']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.extras)['image-attachments']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client.extras)['image-attachments']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchExtrasImageAttachmentsIdIndexMutationOptions<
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

export function getExtrasObjectChangesIndexQueryKey(
  options?: Parameters<(typeof client.extras)['object-changes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['extras', '/extras/object-changes/', keyArgs] as const
}

export function getExtrasObjectChangesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.extras)['object-changes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.extras)['object-changes']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.extras)['object-changes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.extras)['object-changes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExtrasObjectChangesIndexQueryKey>
  >({
    queryKey: getExtrasObjectChangesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.extras['object-changes'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExtrasObjectChangesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.extras)['object-changes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.extras)['object-changes']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.extras)['object-changes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExtrasObjectChangesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.extras)['object-changes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getExtrasObjectChangesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseExtrasObjectChangesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.extras)['object-changes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.extras)['object-changes']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.extras)['object-changes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExtrasObjectChangesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.extras)['object-changes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getExtrasObjectChangesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getExtrasObjectChangesIdIndexQueryKey(
  params: Parameters<(typeof client.extras)['object-changes']>[0],
) {
  return ['extras', '/extras/object-changes/{id}/', params] as const
}

export function getExtrasObjectChangesIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['object-changes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['object-changes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.extras)['object-changes']>[0],
  options?: Parameters<ReturnType<(typeof client.extras)['object-changes']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.extras)['object-changes']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExtrasObjectChangesIdIndexQueryKey>
  >({
    queryKey: getExtrasObjectChangesIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.extras['object-changes'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExtrasObjectChangesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['object-changes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['object-changes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.extras)['object-changes']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.extras)['object-changes']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExtrasObjectChangesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.extras)['object-changes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getExtrasObjectChangesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseExtrasObjectChangesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['object-changes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['object-changes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.extras)['object-changes']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.extras)['object-changes']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExtrasObjectChangesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.extras)['object-changes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getExtrasObjectChangesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getExtrasReportsIndexQueryKey() {
  return ['extras', '/extras/reports/'] as const
}

export function getExtrasReportsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.extras.reports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.extras.reports.get>>['error'], null>,
>(options?: Parameters<typeof client.extras.reports.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.extras.reports.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getExtrasReportsIndexQueryKey>
  >({
    queryKey: getExtrasReportsIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.extras.reports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExtrasReportsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.extras.reports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.extras.reports.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.extras.reports.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getExtrasReportsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.extras.reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getExtrasReportsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseExtrasReportsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.extras.reports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.extras.reports.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.extras.reports.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getExtrasReportsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.extras.reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getExtrasReportsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getExtrasReportsIdIndexQueryKey(
  params: Parameters<typeof client.extras.reports>[0],
) {
  return ['extras', '/extras/reports/{id}/', params] as const
}

export function getExtrasReportsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.extras.reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras.reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.extras.reports>[0],
  options?: Parameters<ReturnType<typeof client.extras.reports>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.extras.reports>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExtrasReportsIdIndexQueryKey>
  >({
    queryKey: getExtrasReportsIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.extras
        .reports(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useExtrasReportsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.extras.reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras.reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.extras.reports>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.extras.reports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExtrasReportsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.extras.reports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getExtrasReportsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseExtrasReportsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.extras.reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras.reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.extras.reports>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.extras.reports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExtrasReportsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.extras.reports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getExtrasReportsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostExtrasReportsIdRunIndexMutationKey() {
  return ['extras', '/extras/reports/{id}/run/', 'POST'] as const
}

export function getPostExtrasReportsIdRunIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras.reports>['run']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.extras.reports>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.extras.reports>['run']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.extras.reports>['run']['post']>[0]
      options?: Parameters<ReturnType<typeof client.extras.reports>['run']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExtrasReportsIdRunIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.extras.reports(params).run.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostExtrasReportsIdRunIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras.reports>['run']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.extras.reports>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.extras.reports>['run']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.extras.reports>['run']['post']>[0]
          options?: Parameters<ReturnType<typeof client.extras.reports>['run']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostExtrasReportsIdRunIndexMutationOptions<TError, TOnMutateResult>(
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

export function getExtrasScriptsIndexQueryKey() {
  return ['extras', '/extras/scripts/'] as const
}

export function getExtrasScriptsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.extras.scripts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.extras.scripts.get>>['error'], null>,
>(options?: Parameters<typeof client.extras.scripts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.extras.scripts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getExtrasScriptsIndexQueryKey>
  >({
    queryKey: getExtrasScriptsIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.extras.scripts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExtrasScriptsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.extras.scripts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.extras.scripts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.extras.scripts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getExtrasScriptsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.extras.scripts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getExtrasScriptsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseExtrasScriptsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.extras.scripts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.extras.scripts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.extras.scripts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getExtrasScriptsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.extras.scripts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getExtrasScriptsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getExtrasScriptsIdIndexQueryKey(
  params: Parameters<typeof client.extras.scripts>[0],
) {
  return ['extras', '/extras/scripts/{id}/', params] as const
}

export function getExtrasScriptsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.extras.scripts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras.scripts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.extras.scripts>[0],
  options?: Parameters<ReturnType<typeof client.extras.scripts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.extras.scripts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExtrasScriptsIdIndexQueryKey>
  >({
    queryKey: getExtrasScriptsIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.extras
        .scripts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useExtrasScriptsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.extras.scripts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras.scripts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.extras.scripts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.extras.scripts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExtrasScriptsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.extras.scripts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getExtrasScriptsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseExtrasScriptsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.extras.scripts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras.scripts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.extras.scripts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.extras.scripts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExtrasScriptsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.extras.scripts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getExtrasScriptsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getExtrasTagsIndexQueryKey(options?: Parameters<typeof client.extras.tags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['extras', '/extras/tags/', keyArgs] as const
}

export function getExtrasTagsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.extras.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.extras.tags.get>>['error'], null>,
>(options?: Parameters<typeof client.extras.tags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.extras.tags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getExtrasTagsIndexQueryKey>
  >({
    queryKey: getExtrasTagsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.extras.tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExtrasTagsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.extras.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.extras.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.extras.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getExtrasTagsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.extras.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getExtrasTagsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseExtrasTagsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.extras.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.extras.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.extras.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getExtrasTagsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.extras.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getExtrasTagsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostExtrasTagsIndexMutationKey() {
  return ['extras', '/extras/tags/', 'POST'] as const
}

export function getPostExtrasTagsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.extras.tags.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.extras.tags.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.extras.tags.post>[0]
      options?: Parameters<typeof client.extras.tags.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExtrasTagsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.extras.tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostExtrasTagsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.extras.tags.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.extras.tags.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.extras.tags.post>[0]
          options?: Parameters<typeof client.extras.tags.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostExtrasTagsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getExtrasTagsIdIndexQueryKey(params: Parameters<typeof client.extras.tags>[0]) {
  return ['extras', '/extras/tags/{id}/', params] as const
}

export function getExtrasTagsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.extras.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras.tags>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.extras.tags>[0],
  options?: Parameters<ReturnType<typeof client.extras.tags>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.extras.tags>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExtrasTagsIdIndexQueryKey>
  >({
    queryKey: getExtrasTagsIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.extras
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useExtrasTagsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.extras.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras.tags>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.extras.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.extras.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExtrasTagsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.extras.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getExtrasTagsIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseExtrasTagsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.extras.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras.tags>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.extras.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.extras.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExtrasTagsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.extras.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getExtrasTagsIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutExtrasTagsIdIndexMutationKey() {
  return ['extras', '/extras/tags/{id}/', 'PUT'] as const
}

export function getPutExtrasTagsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras.tags>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.extras.tags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.extras.tags>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.extras.tags>['put']>[0]
      options?: Parameters<ReturnType<typeof client.extras.tags>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutExtrasTagsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.extras.tags(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutExtrasTagsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras.tags>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.extras.tags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.extras.tags>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.extras.tags>['put']>[0]
          options?: Parameters<ReturnType<typeof client.extras.tags>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutExtrasTagsIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteExtrasTagsIdIndexMutationKey() {
  return ['extras', '/extras/tags/{id}/', 'DELETE'] as const
}

export function getDeleteExtrasTagsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras.tags>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.extras.tags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.extras.tags>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.extras.tags>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.extras.tags>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteExtrasTagsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.extras.tags(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteExtrasTagsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras.tags>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.extras.tags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.extras.tags>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.extras.tags>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.extras.tags>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteExtrasTagsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPatchExtrasTagsIdIndexMutationKey() {
  return ['extras', '/extras/tags/{id}/', 'PATCH'] as const
}

export function getPatchExtrasTagsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras.tags>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.extras.tags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.extras.tags>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.extras.tags>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.extras.tags>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchExtrasTagsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.extras.tags(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchExtrasTagsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras.tags>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.extras.tags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.extras.tags>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.extras.tags>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.extras.tags>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchExtrasTagsIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIpamAggregatesIndexQueryKey(
  options?: Parameters<typeof client.ipam.aggregates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ipam', '/ipam/aggregates/', keyArgs] as const
}

export function getIpamAggregatesIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ipam.aggregates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.aggregates.get>>['error'], null>,
>(options?: Parameters<typeof client.ipam.aggregates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ipam.aggregates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIpamAggregatesIndexQueryKey>
  >({
    queryKey: getIpamAggregatesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ipam.aggregates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIpamAggregatesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.ipam.aggregates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.aggregates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ipam.aggregates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpamAggregatesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ipam.aggregates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIpamAggregatesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIpamAggregatesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.ipam.aggregates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.aggregates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ipam.aggregates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpamAggregatesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ipam.aggregates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIpamAggregatesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostIpamAggregatesIndexMutationKey() {
  return ['ipam', '/ipam/aggregates/', 'POST'] as const
}

export function getPostIpamAggregatesIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.aggregates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ipam.aggregates.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ipam.aggregates.post>[0]
      options?: Parameters<typeof client.ipam.aggregates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIpamAggregatesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ipam.aggregates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIpamAggregatesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.aggregates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ipam.aggregates.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ipam.aggregates.post>[0]
          options?: Parameters<typeof client.ipam.aggregates.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIpamAggregatesIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIpamAggregatesIdIndexQueryKey(
  params: Parameters<typeof client.ipam.aggregates>[0],
) {
  return ['ipam', '/ipam/aggregates/{id}/', params] as const
}

export function getIpamAggregatesIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ipam.aggregates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.aggregates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipam.aggregates>[0],
  options?: Parameters<ReturnType<typeof client.ipam.aggregates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ipam.aggregates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIpamAggregatesIdIndexQueryKey>
  >({
    queryKey: getIpamAggregatesIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ipam
        .aggregates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIpamAggregatesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ipam.aggregates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.aggregates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipam.aggregates>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipam.aggregates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIpamAggregatesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ipam.aggregates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIpamAggregatesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIpamAggregatesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ipam.aggregates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.aggregates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipam.aggregates>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipam.aggregates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIpamAggregatesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ipam.aggregates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIpamAggregatesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutIpamAggregatesIdIndexMutationKey() {
  return ['ipam', '/ipam/aggregates/{id}/', 'PUT'] as const
}

export function getPutIpamAggregatesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.aggregates>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ipam.aggregates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ipam.aggregates>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ipam.aggregates>['put']>[0]
      options?: Parameters<ReturnType<typeof client.ipam.aggregates>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIpamAggregatesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ipam.aggregates(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIpamAggregatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.aggregates>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ipam.aggregates>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipam.aggregates>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ipam.aggregates>['put']>[0]
          options?: Parameters<ReturnType<typeof client.ipam.aggregates>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutIpamAggregatesIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteIpamAggregatesIdIndexMutationKey() {
  return ['ipam', '/ipam/aggregates/{id}/', 'DELETE'] as const
}

export function getDeleteIpamAggregatesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.aggregates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ipam.aggregates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ipam.aggregates>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ipam.aggregates>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.ipam.aggregates>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIpamAggregatesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ipam.aggregates(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIpamAggregatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.aggregates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ipam.aggregates>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipam.aggregates>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.ipam.aggregates>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.ipam.aggregates>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIpamAggregatesIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPatchIpamAggregatesIdIndexMutationKey() {
  return ['ipam', '/ipam/aggregates/{id}/', 'PATCH'] as const
}

export function getPatchIpamAggregatesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.aggregates>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ipam.aggregates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ipam.aggregates>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ipam.aggregates>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.ipam.aggregates>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchIpamAggregatesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ipam.aggregates(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchIpamAggregatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.aggregates>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ipam.aggregates>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipam.aggregates>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ipam.aggregates>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.ipam.aggregates>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchIpamAggregatesIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getIpamIpAddressesIndexQueryKey(
  options?: Parameters<(typeof client.ipam)['ip-addresses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ipam', '/ipam/ip-addresses/', keyArgs] as const
}

export function getIpamIpAddressesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ipam)['ip-addresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.ipam)['ip-addresses']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.ipam)['ip-addresses']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ipam)['ip-addresses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIpamIpAddressesIndexQueryKey>
  >({
    queryKey: getIpamIpAddressesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ipam['ip-addresses'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIpamIpAddressesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ipam)['ip-addresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.ipam)['ip-addresses']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.ipam)['ip-addresses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIpamIpAddressesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.ipam)['ip-addresses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIpamIpAddressesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIpamIpAddressesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ipam)['ip-addresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.ipam)['ip-addresses']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.ipam)['ip-addresses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIpamIpAddressesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.ipam)['ip-addresses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIpamIpAddressesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostIpamIpAddressesIndexMutationKey() {
  return ['ipam', '/ipam/ip-addresses/', 'POST'] as const
}

export function getPostIpamIpAddressesIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ipam)['ip-addresses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ipam)['ip-addresses']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.ipam)['ip-addresses']['post']>[0]
      options?: Parameters<(typeof client.ipam)['ip-addresses']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIpamIpAddressesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ipam['ip-addresses'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIpamIpAddressesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ipam)['ip-addresses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.ipam)['ip-addresses']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.ipam)['ip-addresses']['post']>[0]
          options?: Parameters<(typeof client.ipam)['ip-addresses']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIpamIpAddressesIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIpamIpAddressesIdIndexQueryKey(
  params: Parameters<(typeof client.ipam)['ip-addresses']>[0],
) {
  return ['ipam', '/ipam/ip-addresses/{id}/', params] as const
}

export function getIpamIpAddressesIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.ipam)['ip-addresses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ipam)['ip-addresses']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ipam)['ip-addresses']>[0],
  options?: Parameters<ReturnType<(typeof client.ipam)['ip-addresses']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.ipam)['ip-addresses']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIpamIpAddressesIdIndexQueryKey>
  >({
    queryKey: getIpamIpAddressesIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ipam['ip-addresses'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIpamIpAddressesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.ipam)['ip-addresses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ipam)['ip-addresses']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ipam)['ip-addresses']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.ipam)['ip-addresses']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIpamIpAddressesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.ipam)['ip-addresses']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIpamIpAddressesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIpamIpAddressesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.ipam)['ip-addresses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ipam)['ip-addresses']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ipam)['ip-addresses']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.ipam)['ip-addresses']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIpamIpAddressesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.ipam)['ip-addresses']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIpamIpAddressesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutIpamIpAddressesIdIndexMutationKey() {
  return ['ipam', '/ipam/ip-addresses/{id}/', 'PUT'] as const
}

export function getPutIpamIpAddressesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ipam)['ip-addresses']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ipam)['ip-addresses']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.ipam)['ip-addresses']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.ipam)['ip-addresses']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.ipam)['ip-addresses']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIpamIpAddressesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ipam['ip-addresses'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIpamIpAddressesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ipam)['ip-addresses']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ipam)['ip-addresses']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.ipam)['ip-addresses']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.ipam)['ip-addresses']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.ipam)['ip-addresses']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutIpamIpAddressesIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteIpamIpAddressesIdIndexMutationKey() {
  return ['ipam', '/ipam/ip-addresses/{id}/', 'DELETE'] as const
}

export function getDeleteIpamIpAddressesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ipam)['ip-addresses']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ipam)['ip-addresses']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.ipam)['ip-addresses']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.ipam)['ip-addresses']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.ipam)['ip-addresses']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIpamIpAddressesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ipam['ip-addresses'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIpamIpAddressesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ipam)['ip-addresses']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ipam)['ip-addresses']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.ipam)['ip-addresses']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.ipam)['ip-addresses']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.ipam)['ip-addresses']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIpamIpAddressesIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPatchIpamIpAddressesIdIndexMutationKey() {
  return ['ipam', '/ipam/ip-addresses/{id}/', 'PATCH'] as const
}

export function getPatchIpamIpAddressesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ipam)['ip-addresses']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ipam)['ip-addresses']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.ipam)['ip-addresses']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.ipam)['ip-addresses']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.ipam)['ip-addresses']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchIpamIpAddressesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ipam['ip-addresses'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchIpamIpAddressesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ipam)['ip-addresses']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ipam)['ip-addresses']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.ipam)['ip-addresses']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.ipam)['ip-addresses']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client.ipam)['ip-addresses']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchIpamIpAddressesIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getIpamPrefixesIndexQueryKey(
  options?: Parameters<typeof client.ipam.prefixes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ipam', '/ipam/prefixes/', keyArgs] as const
}

export function getIpamPrefixesIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ipam.prefixes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.prefixes.get>>['error'], null>,
>(options?: Parameters<typeof client.ipam.prefixes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ipam.prefixes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIpamPrefixesIndexQueryKey>
  >({
    queryKey: getIpamPrefixesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ipam.prefixes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIpamPrefixesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.ipam.prefixes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.prefixes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ipam.prefixes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpamPrefixesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ipam.prefixes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIpamPrefixesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIpamPrefixesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.ipam.prefixes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.prefixes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ipam.prefixes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpamPrefixesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ipam.prefixes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIpamPrefixesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostIpamPrefixesIndexMutationKey() {
  return ['ipam', '/ipam/prefixes/', 'POST'] as const
}

export function getPostIpamPrefixesIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.prefixes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ipam.prefixes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ipam.prefixes.post>[0]
      options?: Parameters<typeof client.ipam.prefixes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIpamPrefixesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ipam.prefixes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIpamPrefixesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.prefixes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ipam.prefixes.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ipam.prefixes.post>[0]
          options?: Parameters<typeof client.ipam.prefixes.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIpamPrefixesIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIpamPrefixesIdIndexQueryKey(params: Parameters<typeof client.ipam.prefixes>[0]) {
  return ['ipam', '/ipam/prefixes/{id}/', params] as const
}

export function getIpamPrefixesIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipam.prefixes>[0],
  options?: Parameters<ReturnType<typeof client.ipam.prefixes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIpamPrefixesIdIndexQueryKey>
  >({
    queryKey: getIpamPrefixesIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ipam
        .prefixes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIpamPrefixesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipam.prefixes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIpamPrefixesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ipam.prefixes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIpamPrefixesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIpamPrefixesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipam.prefixes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIpamPrefixesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ipam.prefixes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIpamPrefixesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutIpamPrefixesIdIndexMutationKey() {
  return ['ipam', '/ipam/prefixes/{id}/', 'PUT'] as const
}

export function getPutIpamPrefixesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ipam.prefixes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ipam.prefixes>['put']>[0]
      options?: Parameters<ReturnType<typeof client.ipam.prefixes>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIpamPrefixesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ipam.prefixes(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIpamPrefixesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ipam.prefixes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ipam.prefixes>['put']>[0]
          options?: Parameters<ReturnType<typeof client.ipam.prefixes>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutIpamPrefixesIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteIpamPrefixesIdIndexMutationKey() {
  return ['ipam', '/ipam/prefixes/{id}/', 'DELETE'] as const
}

export function getDeleteIpamPrefixesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ipam.prefixes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ipam.prefixes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.ipam.prefixes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIpamPrefixesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ipam.prefixes(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIpamPrefixesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ipam.prefixes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.ipam.prefixes>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.ipam.prefixes>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIpamPrefixesIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPatchIpamPrefixesIdIndexMutationKey() {
  return ['ipam', '/ipam/prefixes/{id}/', 'PATCH'] as const
}

export function getPatchIpamPrefixesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ipam.prefixes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ipam.prefixes>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.ipam.prefixes>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchIpamPrefixesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ipam.prefixes(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchIpamPrefixesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ipam.prefixes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ipam.prefixes>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.ipam.prefixes>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchIpamPrefixesIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getIpamPrefixesIdAvailableIpsIndexQueryKey(
  params: Parameters<typeof client.ipam.prefixes>[0],
) {
  return ['ipam', '/ipam/prefixes/{id}/available-ips/', params] as const
}

export function getIpamPrefixesIdAvailableIpsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['available-ips']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['available-ips']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipam.prefixes>[0],
  options?: Parameters<ReturnType<typeof client.ipam.prefixes>['available-ips']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['available-ips']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIpamPrefixesIdAvailableIpsIndexQueryKey>
  >({
    queryKey: getIpamPrefixesIdAvailableIpsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ipam
        .prefixes(params)
        ['available-ips'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIpamPrefixesIdAvailableIpsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['available-ips']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['available-ips']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipam.prefixes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['available-ips']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIpamPrefixesIdAvailableIpsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ipam.prefixes>['available-ips']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIpamPrefixesIdAvailableIpsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIpamPrefixesIdAvailableIpsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['available-ips']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['available-ips']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipam.prefixes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['available-ips']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIpamPrefixesIdAvailableIpsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ipam.prefixes>['available-ips']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIpamPrefixesIdAvailableIpsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostIpamPrefixesIdAvailableIpsIndexMutationKey() {
  return ['ipam', '/ipam/prefixes/{id}/available-ips/', 'POST'] as const
}

export function getPostIpamPrefixesIdAvailableIpsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['available-ips']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ipam.prefixes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['available-ips']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ipam.prefixes>['available-ips']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ipam.prefixes>['available-ips']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIpamPrefixesIdAvailableIpsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ipam
        .prefixes(params)
        ['available-ips'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIpamPrefixesIdAvailableIpsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['available-ips']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ipam.prefixes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['available-ips']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ipam.prefixes>['available-ips']['post']>[0]
          options?: Parameters<ReturnType<typeof client.ipam.prefixes>['available-ips']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIpamPrefixesIdAvailableIpsIndexMutationOptions<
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

export function getIpamPrefixesIdAvailablePrefixesIndexQueryKey(
  params: Parameters<typeof client.ipam.prefixes>[0],
) {
  return ['ipam', '/ipam/prefixes/{id}/available-prefixes/', params] as const
}

export function getIpamPrefixesIdAvailablePrefixesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['available-prefixes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ipam.prefixes>['available-prefixes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipam.prefixes>[0],
  options?: Parameters<ReturnType<typeof client.ipam.prefixes>['available-prefixes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['available-prefixes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIpamPrefixesIdAvailablePrefixesIndexQueryKey>
  >({
    queryKey: getIpamPrefixesIdAvailablePrefixesIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ipam
        .prefixes(params)
        ['available-prefixes'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIpamPrefixesIdAvailablePrefixesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['available-prefixes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ipam.prefixes>['available-prefixes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipam.prefixes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['available-prefixes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIpamPrefixesIdAvailablePrefixesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ipam.prefixes>['available-prefixes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIpamPrefixesIdAvailablePrefixesIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIpamPrefixesIdAvailablePrefixesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['available-prefixes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ipam.prefixes>['available-prefixes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipam.prefixes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['available-prefixes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIpamPrefixesIdAvailablePrefixesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ipam.prefixes>['available-prefixes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIpamPrefixesIdAvailablePrefixesIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostIpamPrefixesIdAvailablePrefixesIndexMutationKey() {
  return ['ipam', '/ipam/prefixes/{id}/available-prefixes/', 'POST'] as const
}

export function getPostIpamPrefixesIdAvailablePrefixesIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ipam.prefixes>['available-prefixes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ipam.prefixes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['available-prefixes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ipam.prefixes>['available-prefixes']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ipam.prefixes>['available-prefixes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIpamPrefixesIdAvailablePrefixesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ipam
        .prefixes(params)
        ['available-prefixes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIpamPrefixesIdAvailablePrefixesIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ipam.prefixes>['available-prefixes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ipam.prefixes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.ipam.prefixes>['available-prefixes']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ipam.prefixes>['available-prefixes']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.ipam.prefixes>['available-prefixes']['post']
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
  const mutationDefaults = getPostIpamPrefixesIdAvailablePrefixesIndexMutationOptions<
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

export function getIpamRirsIndexQueryKey(options?: Parameters<typeof client.ipam.rirs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ipam', '/ipam/rirs/', keyArgs] as const
}

export function getIpamRirsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ipam.rirs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.rirs.get>>['error'], null>,
>(options?: Parameters<typeof client.ipam.rirs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ipam.rirs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIpamRirsIndexQueryKey>
  >({
    queryKey: getIpamRirsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ipam.rirs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIpamRirsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.ipam.rirs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.rirs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ipam.rirs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpamRirsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ipam.rirs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIpamRirsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIpamRirsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.ipam.rirs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.rirs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ipam.rirs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpamRirsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ipam.rirs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIpamRirsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostIpamRirsIndexMutationKey() {
  return ['ipam', '/ipam/rirs/', 'POST'] as const
}

export function getPostIpamRirsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.rirs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ipam.rirs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ipam.rirs.post>[0]
      options?: Parameters<typeof client.ipam.rirs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIpamRirsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ipam.rirs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIpamRirsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.rirs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ipam.rirs.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ipam.rirs.post>[0]
          options?: Parameters<typeof client.ipam.rirs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIpamRirsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIpamRirsIdIndexQueryKey(params: Parameters<typeof client.ipam.rirs>[0]) {
  return ['ipam', '/ipam/rirs/{id}/', params] as const
}

export function getIpamRirsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ipam.rirs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipam.rirs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ipam.rirs>[0],
  options?: Parameters<ReturnType<typeof client.ipam.rirs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ipam.rirs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIpamRirsIdIndexQueryKey>
  >({
    queryKey: getIpamRirsIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ipam
        .rirs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIpamRirsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ipam.rirs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipam.rirs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ipam.rirs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipam.rirs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIpamRirsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ipam.rirs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIpamRirsIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIpamRirsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ipam.rirs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipam.rirs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ipam.rirs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipam.rirs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIpamRirsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ipam.rirs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIpamRirsIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutIpamRirsIdIndexMutationKey() {
  return ['ipam', '/ipam/rirs/{id}/', 'PUT'] as const
}

export function getPutIpamRirsIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipam.rirs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ipam.rirs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ipam.rirs>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ipam.rirs>['put']>[0]
      options?: Parameters<ReturnType<typeof client.ipam.rirs>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIpamRirsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ipam.rirs(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIpamRirsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipam.rirs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ipam.rirs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipam.rirs>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ipam.rirs>['put']>[0]
          options?: Parameters<ReturnType<typeof client.ipam.rirs>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutIpamRirsIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteIpamRirsIdIndexMutationKey() {
  return ['ipam', '/ipam/rirs/{id}/', 'DELETE'] as const
}

export function getDeleteIpamRirsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.rirs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ipam.rirs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ipam.rirs>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ipam.rirs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.ipam.rirs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIpamRirsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ipam.rirs(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIpamRirsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.rirs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ipam.rirs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipam.rirs>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.ipam.rirs>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.ipam.rirs>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIpamRirsIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchIpamRirsIdIndexMutationKey() {
  return ['ipam', '/ipam/rirs/{id}/', 'PATCH'] as const
}

export function getPatchIpamRirsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.rirs>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ipam.rirs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ipam.rirs>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ipam.rirs>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.ipam.rirs>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchIpamRirsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ipam.rirs(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchIpamRirsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.rirs>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ipam.rirs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipam.rirs>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ipam.rirs>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.ipam.rirs>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchIpamRirsIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIpamRolesIndexQueryKey(options?: Parameters<typeof client.ipam.roles.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ipam', '/ipam/roles/', keyArgs] as const
}

export function getIpamRolesIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ipam.roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.roles.get>>['error'], null>,
>(options?: Parameters<typeof client.ipam.roles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ipam.roles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIpamRolesIndexQueryKey>
  >({
    queryKey: getIpamRolesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ipam.roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIpamRolesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.ipam.roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ipam.roles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpamRolesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ipam.roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIpamRolesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIpamRolesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.ipam.roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ipam.roles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpamRolesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ipam.roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIpamRolesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostIpamRolesIndexMutationKey() {
  return ['ipam', '/ipam/roles/', 'POST'] as const
}

export function getPostIpamRolesIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.roles.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ipam.roles.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ipam.roles.post>[0]
      options?: Parameters<typeof client.ipam.roles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIpamRolesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ipam.roles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIpamRolesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.roles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ipam.roles.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ipam.roles.post>[0]
          options?: Parameters<typeof client.ipam.roles.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIpamRolesIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIpamRolesIdIndexQueryKey(params: Parameters<typeof client.ipam.roles>[0]) {
  return ['ipam', '/ipam/roles/{id}/', params] as const
}

export function getIpamRolesIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ipam.roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipam.roles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ipam.roles>[0],
  options?: Parameters<ReturnType<typeof client.ipam.roles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ipam.roles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIpamRolesIdIndexQueryKey>
  >({
    queryKey: getIpamRolesIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ipam
        .roles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIpamRolesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ipam.roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipam.roles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ipam.roles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipam.roles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIpamRolesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ipam.roles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIpamRolesIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIpamRolesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ipam.roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipam.roles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ipam.roles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipam.roles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIpamRolesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ipam.roles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIpamRolesIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutIpamRolesIdIndexMutationKey() {
  return ['ipam', '/ipam/roles/{id}/', 'PUT'] as const
}

export function getPutIpamRolesIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipam.roles>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ipam.roles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ipam.roles>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ipam.roles>['put']>[0]
      options?: Parameters<ReturnType<typeof client.ipam.roles>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIpamRolesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ipam.roles(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIpamRolesIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipam.roles>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ipam.roles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipam.roles>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ipam.roles>['put']>[0]
          options?: Parameters<ReturnType<typeof client.ipam.roles>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutIpamRolesIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteIpamRolesIdIndexMutationKey() {
  return ['ipam', '/ipam/roles/{id}/', 'DELETE'] as const
}

export function getDeleteIpamRolesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.roles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ipam.roles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ipam.roles>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ipam.roles>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.ipam.roles>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIpamRolesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ipam.roles(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIpamRolesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.roles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ipam.roles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipam.roles>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.ipam.roles>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.ipam.roles>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIpamRolesIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchIpamRolesIdIndexMutationKey() {
  return ['ipam', '/ipam/roles/{id}/', 'PATCH'] as const
}

export function getPatchIpamRolesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.roles>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ipam.roles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ipam.roles>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ipam.roles>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.ipam.roles>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchIpamRolesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ipam.roles(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchIpamRolesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.roles>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ipam.roles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipam.roles>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ipam.roles>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.ipam.roles>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchIpamRolesIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIpamServicesIndexQueryKey(
  options?: Parameters<typeof client.ipam.services.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ipam', '/ipam/services/', keyArgs] as const
}

export function getIpamServicesIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ipam.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.services.get>>['error'], null>,
>(options?: Parameters<typeof client.ipam.services.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ipam.services.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIpamServicesIndexQueryKey>
  >({
    queryKey: getIpamServicesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ipam.services.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIpamServicesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.ipam.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.services.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ipam.services.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpamServicesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ipam.services.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIpamServicesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIpamServicesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.ipam.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.services.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ipam.services.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpamServicesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ipam.services.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIpamServicesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostIpamServicesIndexMutationKey() {
  return ['ipam', '/ipam/services/', 'POST'] as const
}

export function getPostIpamServicesIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.services.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ipam.services.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ipam.services.post>[0]
      options?: Parameters<typeof client.ipam.services.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIpamServicesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ipam.services.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIpamServicesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.services.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ipam.services.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ipam.services.post>[0]
          options?: Parameters<typeof client.ipam.services.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIpamServicesIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIpamServicesIdIndexQueryKey(params: Parameters<typeof client.ipam.services>[0]) {
  return ['ipam', '/ipam/services/{id}/', params] as const
}

export function getIpamServicesIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ipam.services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.services>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipam.services>[0],
  options?: Parameters<ReturnType<typeof client.ipam.services>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ipam.services>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIpamServicesIdIndexQueryKey>
  >({
    queryKey: getIpamServicesIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ipam
        .services(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIpamServicesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ipam.services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.services>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipam.services>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipam.services>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIpamServicesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ipam.services>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIpamServicesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIpamServicesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ipam.services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.services>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipam.services>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipam.services>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIpamServicesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ipam.services>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIpamServicesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutIpamServicesIdIndexMutationKey() {
  return ['ipam', '/ipam/services/{id}/', 'PUT'] as const
}

export function getPutIpamServicesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.services>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ipam.services>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ipam.services>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ipam.services>['put']>[0]
      options?: Parameters<ReturnType<typeof client.ipam.services>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIpamServicesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ipam.services(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIpamServicesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.services>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ipam.services>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipam.services>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ipam.services>['put']>[0]
          options?: Parameters<ReturnType<typeof client.ipam.services>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutIpamServicesIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteIpamServicesIdIndexMutationKey() {
  return ['ipam', '/ipam/services/{id}/', 'DELETE'] as const
}

export function getDeleteIpamServicesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.services>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ipam.services>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ipam.services>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ipam.services>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.ipam.services>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIpamServicesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ipam.services(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIpamServicesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.services>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ipam.services>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipam.services>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.ipam.services>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.ipam.services>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIpamServicesIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPatchIpamServicesIdIndexMutationKey() {
  return ['ipam', '/ipam/services/{id}/', 'PATCH'] as const
}

export function getPatchIpamServicesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.services>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ipam.services>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ipam.services>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ipam.services>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.ipam.services>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchIpamServicesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ipam.services(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchIpamServicesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.services>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ipam.services>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipam.services>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ipam.services>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.ipam.services>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchIpamServicesIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getIpamVlanGroupsIndexQueryKey(
  options?: Parameters<(typeof client.ipam)['vlan-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ipam', '/ipam/vlan-groups/', keyArgs] as const
}

export function getIpamVlanGroupsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ipam)['vlan-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.ipam)['vlan-groups']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.ipam)['vlan-groups']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ipam)['vlan-groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIpamVlanGroupsIndexQueryKey>
  >({
    queryKey: getIpamVlanGroupsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ipam['vlan-groups'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIpamVlanGroupsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ipam)['vlan-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.ipam)['vlan-groups']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.ipam)['vlan-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIpamVlanGroupsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.ipam)['vlan-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIpamVlanGroupsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIpamVlanGroupsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ipam)['vlan-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.ipam)['vlan-groups']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.ipam)['vlan-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIpamVlanGroupsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.ipam)['vlan-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIpamVlanGroupsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostIpamVlanGroupsIndexMutationKey() {
  return ['ipam', '/ipam/vlan-groups/', 'POST'] as const
}

export function getPostIpamVlanGroupsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.ipam)['vlan-groups']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ipam)['vlan-groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.ipam)['vlan-groups']['post']>[0]
      options?: Parameters<(typeof client.ipam)['vlan-groups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIpamVlanGroupsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ipam['vlan-groups'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIpamVlanGroupsIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client.ipam)['vlan-groups']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.ipam)['vlan-groups']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.ipam)['vlan-groups']['post']>[0]
          options?: Parameters<(typeof client.ipam)['vlan-groups']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIpamVlanGroupsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIpamVlanGroupsIdIndexQueryKey(
  params: Parameters<(typeof client.ipam)['vlan-groups']>[0],
) {
  return ['ipam', '/ipam/vlan-groups/{id}/', params] as const
}

export function getIpamVlanGroupsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.ipam)['vlan-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ipam)['vlan-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ipam)['vlan-groups']>[0],
  options?: Parameters<ReturnType<(typeof client.ipam)['vlan-groups']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.ipam)['vlan-groups']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIpamVlanGroupsIdIndexQueryKey>
  >({
    queryKey: getIpamVlanGroupsIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ipam['vlan-groups'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIpamVlanGroupsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.ipam)['vlan-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ipam)['vlan-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ipam)['vlan-groups']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.ipam)['vlan-groups']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIpamVlanGroupsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.ipam)['vlan-groups']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIpamVlanGroupsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIpamVlanGroupsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.ipam)['vlan-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ipam)['vlan-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ipam)['vlan-groups']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.ipam)['vlan-groups']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIpamVlanGroupsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.ipam)['vlan-groups']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIpamVlanGroupsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutIpamVlanGroupsIdIndexMutationKey() {
  return ['ipam', '/ipam/vlan-groups/{id}/', 'PUT'] as const
}

export function getPutIpamVlanGroupsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ipam)['vlan-groups']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ipam)['vlan-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.ipam)['vlan-groups']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.ipam)['vlan-groups']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.ipam)['vlan-groups']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIpamVlanGroupsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ipam['vlan-groups'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIpamVlanGroupsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ipam)['vlan-groups']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ipam)['vlan-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.ipam)['vlan-groups']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.ipam)['vlan-groups']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.ipam)['vlan-groups']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutIpamVlanGroupsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteIpamVlanGroupsIdIndexMutationKey() {
  return ['ipam', '/ipam/vlan-groups/{id}/', 'DELETE'] as const
}

export function getDeleteIpamVlanGroupsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ipam)['vlan-groups']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ipam)['vlan-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.ipam)['vlan-groups']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.ipam)['vlan-groups']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.ipam)['vlan-groups']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIpamVlanGroupsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ipam['vlan-groups'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIpamVlanGroupsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ipam)['vlan-groups']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ipam)['vlan-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.ipam)['vlan-groups']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.ipam)['vlan-groups']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.ipam)['vlan-groups']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIpamVlanGroupsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPatchIpamVlanGroupsIdIndexMutationKey() {
  return ['ipam', '/ipam/vlan-groups/{id}/', 'PATCH'] as const
}

export function getPatchIpamVlanGroupsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ipam)['vlan-groups']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ipam)['vlan-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.ipam)['vlan-groups']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.ipam)['vlan-groups']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.ipam)['vlan-groups']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchIpamVlanGroupsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ipam['vlan-groups'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchIpamVlanGroupsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ipam)['vlan-groups']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ipam)['vlan-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.ipam)['vlan-groups']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.ipam)['vlan-groups']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client.ipam)['vlan-groups']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchIpamVlanGroupsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getIpamVlansIndexQueryKey(options?: Parameters<typeof client.ipam.vlans.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ipam', '/ipam/vlans/', keyArgs] as const
}

export function getIpamVlansIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ipam.vlans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.vlans.get>>['error'], null>,
>(options?: Parameters<typeof client.ipam.vlans.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ipam.vlans.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIpamVlansIndexQueryKey>
  >({
    queryKey: getIpamVlansIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ipam.vlans.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIpamVlansIndex<
  TData = Extract<Awaited<ReturnType<typeof client.ipam.vlans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.vlans.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ipam.vlans.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpamVlansIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ipam.vlans.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIpamVlansIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIpamVlansIndex<
  TData = Extract<Awaited<ReturnType<typeof client.ipam.vlans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.vlans.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ipam.vlans.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpamVlansIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ipam.vlans.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIpamVlansIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostIpamVlansIndexMutationKey() {
  return ['ipam', '/ipam/vlans/', 'POST'] as const
}

export function getPostIpamVlansIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.vlans.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ipam.vlans.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ipam.vlans.post>[0]
      options?: Parameters<typeof client.ipam.vlans.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIpamVlansIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ipam.vlans.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIpamVlansIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.vlans.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ipam.vlans.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ipam.vlans.post>[0]
          options?: Parameters<typeof client.ipam.vlans.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIpamVlansIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIpamVlansIdIndexQueryKey(params: Parameters<typeof client.ipam.vlans>[0]) {
  return ['ipam', '/ipam/vlans/{id}/', params] as const
}

export function getIpamVlansIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ipam.vlans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipam.vlans>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ipam.vlans>[0],
  options?: Parameters<ReturnType<typeof client.ipam.vlans>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ipam.vlans>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIpamVlansIdIndexQueryKey>
  >({
    queryKey: getIpamVlansIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ipam
        .vlans(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIpamVlansIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ipam.vlans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipam.vlans>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ipam.vlans>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipam.vlans>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIpamVlansIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ipam.vlans>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIpamVlansIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIpamVlansIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ipam.vlans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipam.vlans>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ipam.vlans>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipam.vlans>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIpamVlansIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ipam.vlans>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIpamVlansIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutIpamVlansIdIndexMutationKey() {
  return ['ipam', '/ipam/vlans/{id}/', 'PUT'] as const
}

export function getPutIpamVlansIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipam.vlans>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ipam.vlans>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ipam.vlans>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ipam.vlans>['put']>[0]
      options?: Parameters<ReturnType<typeof client.ipam.vlans>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIpamVlansIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ipam.vlans(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIpamVlansIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipam.vlans>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ipam.vlans>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipam.vlans>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ipam.vlans>['put']>[0]
          options?: Parameters<ReturnType<typeof client.ipam.vlans>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutIpamVlansIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteIpamVlansIdIndexMutationKey() {
  return ['ipam', '/ipam/vlans/{id}/', 'DELETE'] as const
}

export function getDeleteIpamVlansIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.vlans>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ipam.vlans>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ipam.vlans>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ipam.vlans>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.ipam.vlans>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIpamVlansIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ipam.vlans(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIpamVlansIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.vlans>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ipam.vlans>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipam.vlans>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.ipam.vlans>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.ipam.vlans>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIpamVlansIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchIpamVlansIdIndexMutationKey() {
  return ['ipam', '/ipam/vlans/{id}/', 'PATCH'] as const
}

export function getPatchIpamVlansIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.vlans>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ipam.vlans>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ipam.vlans>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ipam.vlans>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.ipam.vlans>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchIpamVlansIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ipam.vlans(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchIpamVlansIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.vlans>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ipam.vlans>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipam.vlans>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ipam.vlans>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.ipam.vlans>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchIpamVlansIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIpamVrfsIndexQueryKey(options?: Parameters<typeof client.ipam.vrfs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ipam', '/ipam/vrfs/', keyArgs] as const
}

export function getIpamVrfsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ipam.vrfs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.vrfs.get>>['error'], null>,
>(options?: Parameters<typeof client.ipam.vrfs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ipam.vrfs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIpamVrfsIndexQueryKey>
  >({
    queryKey: getIpamVrfsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ipam.vrfs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIpamVrfsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.ipam.vrfs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.vrfs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ipam.vrfs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpamVrfsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ipam.vrfs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIpamVrfsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIpamVrfsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.ipam.vrfs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.vrfs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ipam.vrfs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpamVrfsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ipam.vrfs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIpamVrfsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostIpamVrfsIndexMutationKey() {
  return ['ipam', '/ipam/vrfs/', 'POST'] as const
}

export function getPostIpamVrfsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.vrfs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ipam.vrfs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ipam.vrfs.post>[0]
      options?: Parameters<typeof client.ipam.vrfs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIpamVrfsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ipam.vrfs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIpamVrfsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.vrfs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ipam.vrfs.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ipam.vrfs.post>[0]
          options?: Parameters<typeof client.ipam.vrfs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIpamVrfsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIpamVrfsIdIndexQueryKey(params: Parameters<typeof client.ipam.vrfs>[0]) {
  return ['ipam', '/ipam/vrfs/{id}/', params] as const
}

export function getIpamVrfsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ipam.vrfs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipam.vrfs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ipam.vrfs>[0],
  options?: Parameters<ReturnType<typeof client.ipam.vrfs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ipam.vrfs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIpamVrfsIdIndexQueryKey>
  >({
    queryKey: getIpamVrfsIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ipam
        .vrfs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIpamVrfsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ipam.vrfs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipam.vrfs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ipam.vrfs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipam.vrfs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIpamVrfsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ipam.vrfs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIpamVrfsIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIpamVrfsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ipam.vrfs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipam.vrfs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ipam.vrfs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipam.vrfs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIpamVrfsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ipam.vrfs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIpamVrfsIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutIpamVrfsIdIndexMutationKey() {
  return ['ipam', '/ipam/vrfs/{id}/', 'PUT'] as const
}

export function getPutIpamVrfsIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipam.vrfs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ipam.vrfs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ipam.vrfs>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ipam.vrfs>['put']>[0]
      options?: Parameters<ReturnType<typeof client.ipam.vrfs>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIpamVrfsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ipam.vrfs(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIpamVrfsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipam.vrfs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ipam.vrfs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipam.vrfs>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ipam.vrfs>['put']>[0]
          options?: Parameters<ReturnType<typeof client.ipam.vrfs>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutIpamVrfsIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteIpamVrfsIdIndexMutationKey() {
  return ['ipam', '/ipam/vrfs/{id}/', 'DELETE'] as const
}

export function getDeleteIpamVrfsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.vrfs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ipam.vrfs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ipam.vrfs>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ipam.vrfs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.ipam.vrfs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIpamVrfsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ipam.vrfs(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIpamVrfsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.vrfs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ipam.vrfs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipam.vrfs>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.ipam.vrfs>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.ipam.vrfs>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIpamVrfsIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchIpamVrfsIdIndexMutationKey() {
  return ['ipam', '/ipam/vrfs/{id}/', 'PATCH'] as const
}

export function getPatchIpamVrfsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.vrfs>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ipam.vrfs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ipam.vrfs>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ipam.vrfs>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.ipam.vrfs>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchIpamVrfsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ipam.vrfs(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchIpamVrfsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.vrfs>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ipam.vrfs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipam.vrfs>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ipam.vrfs>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.ipam.vrfs>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchIpamVrfsIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSecretsGenerateRsaKeyPairIndexQueryKey() {
  return ['secrets', '/secrets/generate-rsa-key-pair/'] as const
}

export function getSecretsGenerateRsaKeyPairIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.secrets)['generate-rsa-key-pair']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.secrets)['generate-rsa-key-pair']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.secrets)['generate-rsa-key-pair']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.secrets)['generate-rsa-key-pair']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSecretsGenerateRsaKeyPairIndexQueryKey>
  >({
    queryKey: getSecretsGenerateRsaKeyPairIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.secrets['generate-rsa-key-pair'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSecretsGenerateRsaKeyPairIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.secrets)['generate-rsa-key-pair']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.secrets)['generate-rsa-key-pair']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.secrets)['generate-rsa-key-pair']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSecretsGenerateRsaKeyPairIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.secrets)['generate-rsa-key-pair']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSecretsGenerateRsaKeyPairIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSecretsGenerateRsaKeyPairIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.secrets)['generate-rsa-key-pair']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.secrets)['generate-rsa-key-pair']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.secrets)['generate-rsa-key-pair']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSecretsGenerateRsaKeyPairIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.secrets)['generate-rsa-key-pair']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSecretsGenerateRsaKeyPairIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSecretsGetSessionKeyIndexMutationKey() {
  return ['secrets', '/secrets/get-session-key/', 'POST'] as const
}

export function getPostSecretsGetSessionKeyIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.secrets)['get-session-key']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.secrets)['get-session-key']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.secrets)['get-session-key']['post']>[0]
      options?: Parameters<(typeof client.secrets)['get-session-key']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSecretsGetSessionKeyIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.secrets['get-session-key'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSecretsGetSessionKeyIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.secrets)['get-session-key']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.secrets)['get-session-key']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.secrets)['get-session-key']['post']>[0]
          options?: Parameters<(typeof client.secrets)['get-session-key']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSecretsGetSessionKeyIndexMutationOptions<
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

export function getSecretsSecretRolesIndexQueryKey(
  options?: Parameters<(typeof client.secrets)['secret-roles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['secrets', '/secrets/secret-roles/', keyArgs] as const
}

export function getSecretsSecretRolesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.secrets)['secret-roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.secrets)['secret-roles']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.secrets)['secret-roles']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.secrets)['secret-roles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSecretsSecretRolesIndexQueryKey>
  >({
    queryKey: getSecretsSecretRolesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.secrets['secret-roles'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSecretsSecretRolesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.secrets)['secret-roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.secrets)['secret-roles']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.secrets)['secret-roles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSecretsSecretRolesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.secrets)['secret-roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSecretsSecretRolesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSecretsSecretRolesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.secrets)['secret-roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.secrets)['secret-roles']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.secrets)['secret-roles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSecretsSecretRolesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.secrets)['secret-roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSecretsSecretRolesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSecretsSecretRolesIndexMutationKey() {
  return ['secrets', '/secrets/secret-roles/', 'POST'] as const
}

export function getPostSecretsSecretRolesIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.secrets)['secret-roles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.secrets)['secret-roles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.secrets)['secret-roles']['post']>[0]
      options?: Parameters<(typeof client.secrets)['secret-roles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSecretsSecretRolesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.secrets['secret-roles'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSecretsSecretRolesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.secrets)['secret-roles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.secrets)['secret-roles']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.secrets)['secret-roles']['post']>[0]
          options?: Parameters<(typeof client.secrets)['secret-roles']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSecretsSecretRolesIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSecretsSecretRolesIdIndexQueryKey(
  params: Parameters<(typeof client.secrets)['secret-roles']>[0],
) {
  return ['secrets', '/secrets/secret-roles/{id}/', params] as const
}

export function getSecretsSecretRolesIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.secrets)['secret-roles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.secrets)['secret-roles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.secrets)['secret-roles']>[0],
  options?: Parameters<ReturnType<(typeof client.secrets)['secret-roles']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.secrets)['secret-roles']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSecretsSecretRolesIdIndexQueryKey>
  >({
    queryKey: getSecretsSecretRolesIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.secrets['secret-roles'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSecretsSecretRolesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.secrets)['secret-roles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.secrets)['secret-roles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.secrets)['secret-roles']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.secrets)['secret-roles']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSecretsSecretRolesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.secrets)['secret-roles']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSecretsSecretRolesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSecretsSecretRolesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.secrets)['secret-roles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.secrets)['secret-roles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.secrets)['secret-roles']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.secrets)['secret-roles']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSecretsSecretRolesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.secrets)['secret-roles']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSecretsSecretRolesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutSecretsSecretRolesIdIndexMutationKey() {
  return ['secrets', '/secrets/secret-roles/{id}/', 'PUT'] as const
}

export function getPutSecretsSecretRolesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.secrets)['secret-roles']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.secrets)['secret-roles']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.secrets)['secret-roles']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.secrets)['secret-roles']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.secrets)['secret-roles']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSecretsSecretRolesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.secrets['secret-roles'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSecretsSecretRolesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.secrets)['secret-roles']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.secrets)['secret-roles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.secrets)['secret-roles']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.secrets)['secret-roles']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.secrets)['secret-roles']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSecretsSecretRolesIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteSecretsSecretRolesIdIndexMutationKey() {
  return ['secrets', '/secrets/secret-roles/{id}/', 'DELETE'] as const
}

export function getDeleteSecretsSecretRolesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.secrets)['secret-roles']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.secrets)['secret-roles']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.secrets)['secret-roles']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.secrets)['secret-roles']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.secrets)['secret-roles']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSecretsSecretRolesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.secrets['secret-roles'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSecretsSecretRolesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.secrets)['secret-roles']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.secrets)['secret-roles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.secrets)['secret-roles']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.secrets)['secret-roles']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.secrets)['secret-roles']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSecretsSecretRolesIdIndexMutationOptions<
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

export function getPatchSecretsSecretRolesIdIndexMutationKey() {
  return ['secrets', '/secrets/secret-roles/{id}/', 'PATCH'] as const
}

export function getPatchSecretsSecretRolesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.secrets)['secret-roles']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.secrets)['secret-roles']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.secrets)['secret-roles']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.secrets)['secret-roles']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.secrets)['secret-roles']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSecretsSecretRolesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.secrets['secret-roles'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSecretsSecretRolesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.secrets)['secret-roles']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.secrets)['secret-roles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.secrets)['secret-roles']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.secrets)['secret-roles']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client.secrets)['secret-roles']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSecretsSecretRolesIdIndexMutationOptions<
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

export function getSecretsSecretsIndexQueryKey(
  options?: Parameters<typeof client.secrets.secrets.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['secrets', '/secrets/secrets/', keyArgs] as const
}

export function getSecretsSecretsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.secrets.secrets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.secrets.secrets.get>>['error'], null>,
>(options?: Parameters<typeof client.secrets.secrets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.secrets.secrets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSecretsSecretsIndexQueryKey>
  >({
    queryKey: getSecretsSecretsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.secrets.secrets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSecretsSecretsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.secrets.secrets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.secrets.secrets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.secrets.secrets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSecretsSecretsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.secrets.secrets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSecretsSecretsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSecretsSecretsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.secrets.secrets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.secrets.secrets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.secrets.secrets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSecretsSecretsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.secrets.secrets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSecretsSecretsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSecretsSecretsIndexMutationKey() {
  return ['secrets', '/secrets/secrets/', 'POST'] as const
}

export function getPostSecretsSecretsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.secrets.secrets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.secrets.secrets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.secrets.secrets.post>[0]
      options?: Parameters<typeof client.secrets.secrets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSecretsSecretsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.secrets.secrets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSecretsSecretsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.secrets.secrets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.secrets.secrets.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.secrets.secrets.post>[0]
          options?: Parameters<typeof client.secrets.secrets.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSecretsSecretsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSecretsSecretsIdIndexQueryKey(
  params: Parameters<typeof client.secrets.secrets>[0],
) {
  return ['secrets', '/secrets/secrets/{id}/', params] as const
}

export function getSecretsSecretsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.secrets.secrets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.secrets.secrets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.secrets.secrets>[0],
  options?: Parameters<ReturnType<typeof client.secrets.secrets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.secrets.secrets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSecretsSecretsIdIndexQueryKey>
  >({
    queryKey: getSecretsSecretsIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.secrets
        .secrets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSecretsSecretsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.secrets.secrets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.secrets.secrets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.secrets.secrets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.secrets.secrets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSecretsSecretsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.secrets.secrets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSecretsSecretsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSecretsSecretsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.secrets.secrets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.secrets.secrets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.secrets.secrets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.secrets.secrets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSecretsSecretsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.secrets.secrets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSecretsSecretsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutSecretsSecretsIdIndexMutationKey() {
  return ['secrets', '/secrets/secrets/{id}/', 'PUT'] as const
}

export function getPutSecretsSecretsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.secrets.secrets>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.secrets.secrets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.secrets.secrets>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.secrets.secrets>['put']>[0]
      options?: Parameters<ReturnType<typeof client.secrets.secrets>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSecretsSecretsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.secrets.secrets(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSecretsSecretsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.secrets.secrets>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.secrets.secrets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.secrets.secrets>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.secrets.secrets>['put']>[0]
          options?: Parameters<ReturnType<typeof client.secrets.secrets>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSecretsSecretsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteSecretsSecretsIdIndexMutationKey() {
  return ['secrets', '/secrets/secrets/{id}/', 'DELETE'] as const
}

export function getDeleteSecretsSecretsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.secrets.secrets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.secrets.secrets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.secrets.secrets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.secrets.secrets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.secrets.secrets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSecretsSecretsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.secrets.secrets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSecretsSecretsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.secrets.secrets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.secrets.secrets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.secrets.secrets>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.secrets.secrets>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.secrets.secrets>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSecretsSecretsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPatchSecretsSecretsIdIndexMutationKey() {
  return ['secrets', '/secrets/secrets/{id}/', 'PATCH'] as const
}

export function getPatchSecretsSecretsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.secrets.secrets>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.secrets.secrets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.secrets.secrets>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.secrets.secrets>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.secrets.secrets>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSecretsSecretsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.secrets.secrets(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSecretsSecretsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.secrets.secrets>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.secrets.secrets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.secrets.secrets>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.secrets.secrets>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.secrets.secrets>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSecretsSecretsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getTenancyTenantGroupsIndexQueryKey(
  options?: Parameters<(typeof client.tenancy)['tenant-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tenancy', '/tenancy/tenant-groups/', keyArgs] as const
}

export function getTenancyTenantGroupsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tenancy)['tenant-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tenancy)['tenant-groups']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.tenancy)['tenant-groups']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tenancy)['tenant-groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTenancyTenantGroupsIndexQueryKey>
  >({
    queryKey: getTenancyTenantGroupsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tenancy['tenant-groups'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTenancyTenantGroupsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tenancy)['tenant-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tenancy)['tenant-groups']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.tenancy)['tenant-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTenancyTenantGroupsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.tenancy)['tenant-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTenancyTenantGroupsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTenancyTenantGroupsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tenancy)['tenant-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tenancy)['tenant-groups']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.tenancy)['tenant-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTenancyTenantGroupsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.tenancy)['tenant-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTenancyTenantGroupsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTenancyTenantGroupsIndexMutationKey() {
  return ['tenancy', '/tenancy/tenant-groups/', 'POST'] as const
}

export function getPostTenancyTenantGroupsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tenancy)['tenant-groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tenancy)['tenant-groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.tenancy)['tenant-groups']['post']>[0]
      options?: Parameters<(typeof client.tenancy)['tenant-groups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTenancyTenantGroupsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tenancy['tenant-groups'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTenancyTenantGroupsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tenancy)['tenant-groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.tenancy)['tenant-groups']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.tenancy)['tenant-groups']['post']>[0]
          options?: Parameters<(typeof client.tenancy)['tenant-groups']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTenancyTenantGroupsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTenancyTenantGroupsIdIndexQueryKey(
  params: Parameters<(typeof client.tenancy)['tenant-groups']>[0],
) {
  return ['tenancy', '/tenancy/tenant-groups/{id}/', params] as const
}

export function getTenancyTenantGroupsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.tenancy)['tenant-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.tenancy)['tenant-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.tenancy)['tenant-groups']>[0],
  options?: Parameters<ReturnType<(typeof client.tenancy)['tenant-groups']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.tenancy)['tenant-groups']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTenancyTenantGroupsIdIndexQueryKey>
  >({
    queryKey: getTenancyTenantGroupsIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tenancy['tenant-groups'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTenancyTenantGroupsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.tenancy)['tenant-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.tenancy)['tenant-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.tenancy)['tenant-groups']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.tenancy)['tenant-groups']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTenancyTenantGroupsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.tenancy)['tenant-groups']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTenancyTenantGroupsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTenancyTenantGroupsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.tenancy)['tenant-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.tenancy)['tenant-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.tenancy)['tenant-groups']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.tenancy)['tenant-groups']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTenancyTenantGroupsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.tenancy)['tenant-groups']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTenancyTenantGroupsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutTenancyTenantGroupsIdIndexMutationKey() {
  return ['tenancy', '/tenancy/tenant-groups/{id}/', 'PUT'] as const
}

export function getPutTenancyTenantGroupsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.tenancy)['tenant-groups']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.tenancy)['tenant-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.tenancy)['tenant-groups']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.tenancy)['tenant-groups']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.tenancy)['tenant-groups']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTenancyTenantGroupsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tenancy['tenant-groups'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTenancyTenantGroupsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.tenancy)['tenant-groups']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.tenancy)['tenant-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.tenancy)['tenant-groups']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.tenancy)['tenant-groups']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.tenancy)['tenant-groups']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTenancyTenantGroupsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteTenancyTenantGroupsIdIndexMutationKey() {
  return ['tenancy', '/tenancy/tenant-groups/{id}/', 'DELETE'] as const
}

export function getDeleteTenancyTenantGroupsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.tenancy)['tenant-groups']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.tenancy)['tenant-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.tenancy)['tenant-groups']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.tenancy)['tenant-groups']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.tenancy)['tenant-groups']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTenancyTenantGroupsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tenancy['tenant-groups'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTenancyTenantGroupsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.tenancy)['tenant-groups']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.tenancy)['tenant-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.tenancy)['tenant-groups']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.tenancy)['tenant-groups']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.tenancy)['tenant-groups']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTenancyTenantGroupsIdIndexMutationOptions<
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

export function getPatchTenancyTenantGroupsIdIndexMutationKey() {
  return ['tenancy', '/tenancy/tenant-groups/{id}/', 'PATCH'] as const
}

export function getPatchTenancyTenantGroupsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.tenancy)['tenant-groups']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.tenancy)['tenant-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.tenancy)['tenant-groups']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.tenancy)['tenant-groups']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.tenancy)['tenant-groups']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTenancyTenantGroupsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tenancy['tenant-groups'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTenancyTenantGroupsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.tenancy)['tenant-groups']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.tenancy)['tenant-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.tenancy)['tenant-groups']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.tenancy)['tenant-groups']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client.tenancy)['tenant-groups']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchTenancyTenantGroupsIdIndexMutationOptions<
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

export function getTenancyTenantsIndexQueryKey(
  options?: Parameters<typeof client.tenancy.tenants.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tenancy', '/tenancy/tenants/', keyArgs] as const
}

export function getTenancyTenantsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tenancy.tenants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tenancy.tenants.get>>['error'], null>,
>(options?: Parameters<typeof client.tenancy.tenants.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tenancy.tenants.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTenancyTenantsIndexQueryKey>
  >({
    queryKey: getTenancyTenantsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tenancy.tenants.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTenancyTenantsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.tenancy.tenants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tenancy.tenants.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tenancy.tenants.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTenancyTenantsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tenancy.tenants.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTenancyTenantsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTenancyTenantsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.tenancy.tenants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tenancy.tenants.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tenancy.tenants.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTenancyTenantsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tenancy.tenants.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTenancyTenantsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTenancyTenantsIndexMutationKey() {
  return ['tenancy', '/tenancy/tenants/', 'POST'] as const
}

export function getPostTenancyTenantsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tenancy.tenants.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tenancy.tenants.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tenancy.tenants.post>[0]
      options?: Parameters<typeof client.tenancy.tenants.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTenancyTenantsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tenancy.tenants.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTenancyTenantsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.tenancy.tenants.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.tenancy.tenants.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.tenancy.tenants.post>[0]
          options?: Parameters<typeof client.tenancy.tenants.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTenancyTenantsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTenancyTenantsIdIndexQueryKey(
  params: Parameters<typeof client.tenancy.tenants>[0],
) {
  return ['tenancy', '/tenancy/tenants/{id}/', params] as const
}

export function getTenancyTenantsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tenancy.tenants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tenancy.tenants>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tenancy.tenants>[0],
  options?: Parameters<ReturnType<typeof client.tenancy.tenants>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tenancy.tenants>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTenancyTenantsIdIndexQueryKey>
  >({
    queryKey: getTenancyTenantsIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tenancy
        .tenants(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTenancyTenantsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tenancy.tenants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tenancy.tenants>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tenancy.tenants>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tenancy.tenants>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTenancyTenantsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tenancy.tenants>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTenancyTenantsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTenancyTenantsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tenancy.tenants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tenancy.tenants>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tenancy.tenants>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tenancy.tenants>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTenancyTenantsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tenancy.tenants>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTenancyTenantsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutTenancyTenantsIdIndexMutationKey() {
  return ['tenancy', '/tenancy/tenants/{id}/', 'PUT'] as const
}

export function getPutTenancyTenantsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tenancy.tenants>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tenancy.tenants>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tenancy.tenants>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tenancy.tenants>['put']>[0]
      options?: Parameters<ReturnType<typeof client.tenancy.tenants>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTenancyTenantsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tenancy.tenants(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTenancyTenantsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tenancy.tenants>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tenancy.tenants>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tenancy.tenants>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tenancy.tenants>['put']>[0]
          options?: Parameters<ReturnType<typeof client.tenancy.tenants>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTenancyTenantsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteTenancyTenantsIdIndexMutationKey() {
  return ['tenancy', '/tenancy/tenants/{id}/', 'DELETE'] as const
}

export function getDeleteTenancyTenantsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tenancy.tenants>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tenancy.tenants>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tenancy.tenants>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tenancy.tenants>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.tenancy.tenants>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTenancyTenantsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tenancy.tenants(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTenancyTenantsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tenancy.tenants>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tenancy.tenants>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tenancy.tenants>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.tenancy.tenants>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.tenancy.tenants>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTenancyTenantsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPatchTenancyTenantsIdIndexMutationKey() {
  return ['tenancy', '/tenancy/tenants/{id}/', 'PATCH'] as const
}

export function getPatchTenancyTenantsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tenancy.tenants>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tenancy.tenants>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tenancy.tenants>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tenancy.tenants>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.tenancy.tenants>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTenancyTenantsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tenancy.tenants(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTenancyTenantsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tenancy.tenants>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tenancy.tenants>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tenancy.tenants>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tenancy.tenants>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.tenancy.tenants>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchTenancyTenantsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getVirtualizationClusterGroupsIndexQueryKey(
  options?: Parameters<(typeof client.virtualization)['cluster-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['virtualization', '/virtualization/cluster-groups/', keyArgs] as const
}

export function getVirtualizationClusterGroupsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.virtualization)['cluster-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.virtualization)['cluster-groups']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.virtualization)['cluster-groups']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.virtualization)['cluster-groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVirtualizationClusterGroupsIndexQueryKey>
  >({
    queryKey: getVirtualizationClusterGroupsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.virtualization['cluster-groups'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVirtualizationClusterGroupsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.virtualization)['cluster-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.virtualization)['cluster-groups']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.virtualization)['cluster-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVirtualizationClusterGroupsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.virtualization)['cluster-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVirtualizationClusterGroupsIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVirtualizationClusterGroupsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.virtualization)['cluster-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.virtualization)['cluster-groups']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.virtualization)['cluster-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVirtualizationClusterGroupsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.virtualization)['cluster-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVirtualizationClusterGroupsIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVirtualizationClusterGroupsIndexMutationKey() {
  return ['virtualization', '/virtualization/cluster-groups/', 'POST'] as const
}

export function getPostVirtualizationClusterGroupsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.virtualization)['cluster-groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.virtualization)['cluster-groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.virtualization)['cluster-groups']['post']>[0]
      options?: Parameters<(typeof client.virtualization)['cluster-groups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVirtualizationClusterGroupsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.virtualization['cluster-groups'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVirtualizationClusterGroupsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.virtualization)['cluster-groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.virtualization)['cluster-groups']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.virtualization)['cluster-groups']['post']>[0]
          options?: Parameters<(typeof client.virtualization)['cluster-groups']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVirtualizationClusterGroupsIndexMutationOptions<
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

export function getVirtualizationClusterGroupsIdIndexQueryKey(
  params: Parameters<(typeof client.virtualization)['cluster-groups']>[0],
) {
  return ['virtualization', '/virtualization/cluster-groups/{id}/', params] as const
}

export function getVirtualizationClusterGroupsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.virtualization)['cluster-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.virtualization)['cluster-groups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.virtualization)['cluster-groups']>[0],
  options?: Parameters<ReturnType<(typeof client.virtualization)['cluster-groups']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.virtualization)['cluster-groups']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVirtualizationClusterGroupsIdIndexQueryKey>
  >({
    queryKey: getVirtualizationClusterGroupsIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.virtualization['cluster-groups'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVirtualizationClusterGroupsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.virtualization)['cluster-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.virtualization)['cluster-groups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.virtualization)['cluster-groups']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.virtualization)['cluster-groups']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVirtualizationClusterGroupsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.virtualization)['cluster-groups']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVirtualizationClusterGroupsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVirtualizationClusterGroupsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.virtualization)['cluster-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.virtualization)['cluster-groups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.virtualization)['cluster-groups']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.virtualization)['cluster-groups']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVirtualizationClusterGroupsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.virtualization)['cluster-groups']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVirtualizationClusterGroupsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutVirtualizationClusterGroupsIdIndexMutationKey() {
  return ['virtualization', '/virtualization/cluster-groups/{id}/', 'PUT'] as const
}

export function getPutVirtualizationClusterGroupsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.virtualization)['cluster-groups']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.virtualization)['cluster-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.virtualization)['cluster-groups']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.virtualization)['cluster-groups']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.virtualization)['cluster-groups']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVirtualizationClusterGroupsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.virtualization['cluster-groups'](params).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutVirtualizationClusterGroupsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.virtualization)['cluster-groups']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.virtualization)['cluster-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.virtualization)['cluster-groups']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.virtualization)['cluster-groups']>['put']>[0]
          options?: Parameters<
            ReturnType<(typeof client.virtualization)['cluster-groups']>['put']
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
  const mutationDefaults = getPutVirtualizationClusterGroupsIdIndexMutationOptions<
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

export function getDeleteVirtualizationClusterGroupsIdIndexMutationKey() {
  return ['virtualization', '/virtualization/cluster-groups/{id}/', 'DELETE'] as const
}

export function getDeleteVirtualizationClusterGroupsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.virtualization)['cluster-groups']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.virtualization)['cluster-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.virtualization)['cluster-groups']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.virtualization)['cluster-groups']>['delete']>[0]
      options?: Parameters<
        ReturnType<(typeof client.virtualization)['cluster-groups']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVirtualizationClusterGroupsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.virtualization['cluster-groups'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVirtualizationClusterGroupsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.virtualization)['cluster-groups']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.virtualization)['cluster-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.virtualization)['cluster-groups']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.virtualization)['cluster-groups']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.virtualization)['cluster-groups']>['delete']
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
  const mutationDefaults = getDeleteVirtualizationClusterGroupsIdIndexMutationOptions<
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

export function getPatchVirtualizationClusterGroupsIdIndexMutationKey() {
  return ['virtualization', '/virtualization/cluster-groups/{id}/', 'PATCH'] as const
}

export function getPatchVirtualizationClusterGroupsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.virtualization)['cluster-groups']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.virtualization)['cluster-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.virtualization)['cluster-groups']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.virtualization)['cluster-groups']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.virtualization)['cluster-groups']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchVirtualizationClusterGroupsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.virtualization['cluster-groups'](params).patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchVirtualizationClusterGroupsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.virtualization)['cluster-groups']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.virtualization)['cluster-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.virtualization)['cluster-groups']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.virtualization)['cluster-groups']>['patch']>[0]
          options?: Parameters<
            ReturnType<(typeof client.virtualization)['cluster-groups']>['patch']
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
  const mutationDefaults = getPatchVirtualizationClusterGroupsIdIndexMutationOptions<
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

export function getVirtualizationClusterTypesIndexQueryKey(
  options?: Parameters<(typeof client.virtualization)['cluster-types']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['virtualization', '/virtualization/cluster-types/', keyArgs] as const
}

export function getVirtualizationClusterTypesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.virtualization)['cluster-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.virtualization)['cluster-types']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.virtualization)['cluster-types']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.virtualization)['cluster-types']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVirtualizationClusterTypesIndexQueryKey>
  >({
    queryKey: getVirtualizationClusterTypesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.virtualization['cluster-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVirtualizationClusterTypesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.virtualization)['cluster-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.virtualization)['cluster-types']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.virtualization)['cluster-types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVirtualizationClusterTypesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.virtualization)['cluster-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVirtualizationClusterTypesIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVirtualizationClusterTypesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.virtualization)['cluster-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.virtualization)['cluster-types']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.virtualization)['cluster-types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVirtualizationClusterTypesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.virtualization)['cluster-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVirtualizationClusterTypesIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVirtualizationClusterTypesIndexMutationKey() {
  return ['virtualization', '/virtualization/cluster-types/', 'POST'] as const
}

export function getPostVirtualizationClusterTypesIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.virtualization)['cluster-types']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.virtualization)['cluster-types']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.virtualization)['cluster-types']['post']>[0]
      options?: Parameters<(typeof client.virtualization)['cluster-types']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVirtualizationClusterTypesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.virtualization['cluster-types'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVirtualizationClusterTypesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.virtualization)['cluster-types']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.virtualization)['cluster-types']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.virtualization)['cluster-types']['post']>[0]
          options?: Parameters<(typeof client.virtualization)['cluster-types']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVirtualizationClusterTypesIndexMutationOptions<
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

export function getVirtualizationClusterTypesIdIndexQueryKey(
  params: Parameters<(typeof client.virtualization)['cluster-types']>[0],
) {
  return ['virtualization', '/virtualization/cluster-types/{id}/', params] as const
}

export function getVirtualizationClusterTypesIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.virtualization)['cluster-types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.virtualization)['cluster-types']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.virtualization)['cluster-types']>[0],
  options?: Parameters<ReturnType<(typeof client.virtualization)['cluster-types']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.virtualization)['cluster-types']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVirtualizationClusterTypesIdIndexQueryKey>
  >({
    queryKey: getVirtualizationClusterTypesIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.virtualization['cluster-types'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVirtualizationClusterTypesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.virtualization)['cluster-types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.virtualization)['cluster-types']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.virtualization)['cluster-types']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.virtualization)['cluster-types']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVirtualizationClusterTypesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.virtualization)['cluster-types']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVirtualizationClusterTypesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVirtualizationClusterTypesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.virtualization)['cluster-types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.virtualization)['cluster-types']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.virtualization)['cluster-types']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.virtualization)['cluster-types']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVirtualizationClusterTypesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.virtualization)['cluster-types']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVirtualizationClusterTypesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutVirtualizationClusterTypesIdIndexMutationKey() {
  return ['virtualization', '/virtualization/cluster-types/{id}/', 'PUT'] as const
}

export function getPutVirtualizationClusterTypesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.virtualization)['cluster-types']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.virtualization)['cluster-types']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.virtualization)['cluster-types']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.virtualization)['cluster-types']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.virtualization)['cluster-types']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVirtualizationClusterTypesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.virtualization['cluster-types'](params).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutVirtualizationClusterTypesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.virtualization)['cluster-types']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.virtualization)['cluster-types']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.virtualization)['cluster-types']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.virtualization)['cluster-types']>['put']>[0]
          options?: Parameters<
            ReturnType<(typeof client.virtualization)['cluster-types']>['put']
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
  const mutationDefaults = getPutVirtualizationClusterTypesIdIndexMutationOptions<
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

export function getDeleteVirtualizationClusterTypesIdIndexMutationKey() {
  return ['virtualization', '/virtualization/cluster-types/{id}/', 'DELETE'] as const
}

export function getDeleteVirtualizationClusterTypesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.virtualization)['cluster-types']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.virtualization)['cluster-types']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.virtualization)['cluster-types']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.virtualization)['cluster-types']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.virtualization)['cluster-types']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVirtualizationClusterTypesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.virtualization['cluster-types'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVirtualizationClusterTypesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.virtualization)['cluster-types']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.virtualization)['cluster-types']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.virtualization)['cluster-types']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.virtualization)['cluster-types']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.virtualization)['cluster-types']>['delete']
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
  const mutationDefaults = getDeleteVirtualizationClusterTypesIdIndexMutationOptions<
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

export function getPatchVirtualizationClusterTypesIdIndexMutationKey() {
  return ['virtualization', '/virtualization/cluster-types/{id}/', 'PATCH'] as const
}

export function getPatchVirtualizationClusterTypesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.virtualization)['cluster-types']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.virtualization)['cluster-types']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.virtualization)['cluster-types']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.virtualization)['cluster-types']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.virtualization)['cluster-types']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchVirtualizationClusterTypesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.virtualization['cluster-types'](params).patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchVirtualizationClusterTypesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.virtualization)['cluster-types']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.virtualization)['cluster-types']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.virtualization)['cluster-types']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.virtualization)['cluster-types']>['patch']>[0]
          options?: Parameters<
            ReturnType<(typeof client.virtualization)['cluster-types']>['patch']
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
  const mutationDefaults = getPatchVirtualizationClusterTypesIdIndexMutationOptions<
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

export function getVirtualizationClustersIndexQueryKey(
  options?: Parameters<typeof client.virtualization.clusters.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['virtualization', '/virtualization/clusters/', keyArgs] as const
}

export function getVirtualizationClustersIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.virtualization.clusters.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.virtualization.clusters.get>>['error'], null>,
>(options?: Parameters<typeof client.virtualization.clusters.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.virtualization.clusters.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVirtualizationClustersIndexQueryKey>
  >({
    queryKey: getVirtualizationClustersIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.virtualization.clusters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVirtualizationClustersIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.virtualization.clusters.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.virtualization.clusters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.virtualization.clusters.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVirtualizationClustersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.virtualization.clusters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVirtualizationClustersIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVirtualizationClustersIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.virtualization.clusters.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.virtualization.clusters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.virtualization.clusters.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVirtualizationClustersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.virtualization.clusters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVirtualizationClustersIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVirtualizationClustersIndexMutationKey() {
  return ['virtualization', '/virtualization/clusters/', 'POST'] as const
}

export function getPostVirtualizationClustersIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.virtualization.clusters.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.virtualization.clusters.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.virtualization.clusters.post>[0]
      options?: Parameters<typeof client.virtualization.clusters.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVirtualizationClustersIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.virtualization.clusters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVirtualizationClustersIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.virtualization.clusters.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.virtualization.clusters.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.virtualization.clusters.post>[0]
          options?: Parameters<typeof client.virtualization.clusters.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVirtualizationClustersIndexMutationOptions<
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

export function getVirtualizationClustersIdIndexQueryKey(
  params: Parameters<typeof client.virtualization.clusters>[0],
) {
  return ['virtualization', '/virtualization/clusters/{id}/', params] as const
}

export function getVirtualizationClustersIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.virtualization.clusters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualization.clusters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.virtualization.clusters>[0],
  options?: Parameters<ReturnType<typeof client.virtualization.clusters>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.virtualization.clusters>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVirtualizationClustersIdIndexQueryKey>
  >({
    queryKey: getVirtualizationClustersIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.virtualization
        .clusters(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVirtualizationClustersIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.virtualization.clusters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualization.clusters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.virtualization.clusters>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.virtualization.clusters>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVirtualizationClustersIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.virtualization.clusters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVirtualizationClustersIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVirtualizationClustersIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.virtualization.clusters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualization.clusters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.virtualization.clusters>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.virtualization.clusters>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVirtualizationClustersIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.virtualization.clusters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVirtualizationClustersIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutVirtualizationClustersIdIndexMutationKey() {
  return ['virtualization', '/virtualization/clusters/{id}/', 'PUT'] as const
}

export function getPutVirtualizationClustersIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualization.clusters>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.virtualization.clusters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.virtualization.clusters>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.virtualization.clusters>['put']>[0]
      options?: Parameters<ReturnType<typeof client.virtualization.clusters>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVirtualizationClustersIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.virtualization.clusters(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVirtualizationClustersIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualization.clusters>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.virtualization.clusters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.virtualization.clusters>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.virtualization.clusters>['put']>[0]
          options?: Parameters<ReturnType<typeof client.virtualization.clusters>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVirtualizationClustersIdIndexMutationOptions<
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

export function getDeleteVirtualizationClustersIdIndexMutationKey() {
  return ['virtualization', '/virtualization/clusters/{id}/', 'DELETE'] as const
}

export function getDeleteVirtualizationClustersIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualization.clusters>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.virtualization.clusters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.virtualization.clusters>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.virtualization.clusters>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.virtualization.clusters>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVirtualizationClustersIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.virtualization.clusters(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVirtualizationClustersIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualization.clusters>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.virtualization.clusters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.virtualization.clusters>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.virtualization.clusters>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.virtualization.clusters>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVirtualizationClustersIdIndexMutationOptions<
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

export function getPatchVirtualizationClustersIdIndexMutationKey() {
  return ['virtualization', '/virtualization/clusters/{id}/', 'PATCH'] as const
}

export function getPatchVirtualizationClustersIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualization.clusters>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.virtualization.clusters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.virtualization.clusters>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.virtualization.clusters>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.virtualization.clusters>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchVirtualizationClustersIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.virtualization.clusters(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchVirtualizationClustersIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualization.clusters>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.virtualization.clusters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.virtualization.clusters>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.virtualization.clusters>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.virtualization.clusters>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchVirtualizationClustersIdIndexMutationOptions<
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

export function getVirtualizationInterfacesIndexQueryKey(
  options?: Parameters<typeof client.virtualization.interfaces.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['virtualization', '/virtualization/interfaces/', keyArgs] as const
}

export function getVirtualizationInterfacesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.virtualization.interfaces.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.virtualization.interfaces.get>>['error'], null>,
>(options?: Parameters<typeof client.virtualization.interfaces.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.virtualization.interfaces.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVirtualizationInterfacesIndexQueryKey>
  >({
    queryKey: getVirtualizationInterfacesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.virtualization.interfaces.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVirtualizationInterfacesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.virtualization.interfaces.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.virtualization.interfaces.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.virtualization.interfaces.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVirtualizationInterfacesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.virtualization.interfaces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVirtualizationInterfacesIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVirtualizationInterfacesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.virtualization.interfaces.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.virtualization.interfaces.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.virtualization.interfaces.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVirtualizationInterfacesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.virtualization.interfaces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVirtualizationInterfacesIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVirtualizationInterfacesIndexMutationKey() {
  return ['virtualization', '/virtualization/interfaces/', 'POST'] as const
}

export function getPostVirtualizationInterfacesIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.virtualization.interfaces.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.virtualization.interfaces.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.virtualization.interfaces.post>[0]
      options?: Parameters<typeof client.virtualization.interfaces.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVirtualizationInterfacesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.virtualization.interfaces.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVirtualizationInterfacesIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.virtualization.interfaces.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.virtualization.interfaces.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.virtualization.interfaces.post>[0]
          options?: Parameters<typeof client.virtualization.interfaces.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVirtualizationInterfacesIndexMutationOptions<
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

export function getVirtualizationInterfacesIdIndexQueryKey(
  params: Parameters<typeof client.virtualization.interfaces>[0],
) {
  return ['virtualization', '/virtualization/interfaces/{id}/', params] as const
}

export function getVirtualizationInterfacesIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.virtualization.interfaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualization.interfaces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.virtualization.interfaces>[0],
  options?: Parameters<ReturnType<typeof client.virtualization.interfaces>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.virtualization.interfaces>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVirtualizationInterfacesIdIndexQueryKey>
  >({
    queryKey: getVirtualizationInterfacesIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.virtualization
        .interfaces(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVirtualizationInterfacesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.virtualization.interfaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualization.interfaces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.virtualization.interfaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.virtualization.interfaces>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVirtualizationInterfacesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.virtualization.interfaces>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVirtualizationInterfacesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVirtualizationInterfacesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.virtualization.interfaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualization.interfaces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.virtualization.interfaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.virtualization.interfaces>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVirtualizationInterfacesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.virtualization.interfaces>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVirtualizationInterfacesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutVirtualizationInterfacesIdIndexMutationKey() {
  return ['virtualization', '/virtualization/interfaces/{id}/', 'PUT'] as const
}

export function getPutVirtualizationInterfacesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualization.interfaces>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.virtualization.interfaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.virtualization.interfaces>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.virtualization.interfaces>['put']>[0]
      options?: Parameters<ReturnType<typeof client.virtualization.interfaces>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVirtualizationInterfacesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.virtualization.interfaces(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVirtualizationInterfacesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualization.interfaces>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.virtualization.interfaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.virtualization.interfaces>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.virtualization.interfaces>['put']>[0]
          options?: Parameters<ReturnType<typeof client.virtualization.interfaces>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVirtualizationInterfacesIdIndexMutationOptions<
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

export function getDeleteVirtualizationInterfacesIdIndexMutationKey() {
  return ['virtualization', '/virtualization/interfaces/{id}/', 'DELETE'] as const
}

export function getDeleteVirtualizationInterfacesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualization.interfaces>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.virtualization.interfaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.virtualization.interfaces>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.virtualization.interfaces>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.virtualization.interfaces>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVirtualizationInterfacesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.virtualization.interfaces(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVirtualizationInterfacesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualization.interfaces>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.virtualization.interfaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.virtualization.interfaces>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.virtualization.interfaces>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.virtualization.interfaces>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVirtualizationInterfacesIdIndexMutationOptions<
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

export function getPatchVirtualizationInterfacesIdIndexMutationKey() {
  return ['virtualization', '/virtualization/interfaces/{id}/', 'PATCH'] as const
}

export function getPatchVirtualizationInterfacesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualization.interfaces>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.virtualization.interfaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.virtualization.interfaces>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.virtualization.interfaces>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.virtualization.interfaces>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchVirtualizationInterfacesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.virtualization.interfaces(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchVirtualizationInterfacesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualization.interfaces>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.virtualization.interfaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.virtualization.interfaces>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.virtualization.interfaces>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.virtualization.interfaces>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchVirtualizationInterfacesIdIndexMutationOptions<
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

export function getVirtualizationVirtualMachinesIndexQueryKey(
  options?: Parameters<(typeof client.virtualization)['virtual-machines']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['virtualization', '/virtualization/virtual-machines/', keyArgs] as const
}

export function getVirtualizationVirtualMachinesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.virtualization)['virtual-machines']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.virtualization)['virtual-machines']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.virtualization)['virtual-machines']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.virtualization)['virtual-machines']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVirtualizationVirtualMachinesIndexQueryKey>
  >({
    queryKey: getVirtualizationVirtualMachinesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.virtualization['virtual-machines'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVirtualizationVirtualMachinesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.virtualization)['virtual-machines']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.virtualization)['virtual-machines']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.virtualization)['virtual-machines']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVirtualizationVirtualMachinesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.virtualization)['virtual-machines']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVirtualizationVirtualMachinesIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVirtualizationVirtualMachinesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.virtualization)['virtual-machines']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.virtualization)['virtual-machines']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.virtualization)['virtual-machines']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVirtualizationVirtualMachinesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.virtualization)['virtual-machines']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVirtualizationVirtualMachinesIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVirtualizationVirtualMachinesIndexMutationKey() {
  return ['virtualization', '/virtualization/virtual-machines/', 'POST'] as const
}

export function getPostVirtualizationVirtualMachinesIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.virtualization)['virtual-machines']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.virtualization)['virtual-machines']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.virtualization)['virtual-machines']['post']>[0]
      options?: Parameters<(typeof client.virtualization)['virtual-machines']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVirtualizationVirtualMachinesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.virtualization['virtual-machines'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVirtualizationVirtualMachinesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.virtualization)['virtual-machines']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.virtualization)['virtual-machines']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.virtualization)['virtual-machines']['post']>[0]
          options?: Parameters<(typeof client.virtualization)['virtual-machines']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVirtualizationVirtualMachinesIndexMutationOptions<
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

export function getVirtualizationVirtualMachinesIdIndexQueryKey(
  params: Parameters<(typeof client.virtualization)['virtual-machines']>[0],
) {
  return ['virtualization', '/virtualization/virtual-machines/{id}/', params] as const
}

export function getVirtualizationVirtualMachinesIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.virtualization)['virtual-machines']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.virtualization)['virtual-machines']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.virtualization)['virtual-machines']>[0],
  options?: Parameters<ReturnType<(typeof client.virtualization)['virtual-machines']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.virtualization)['virtual-machines']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVirtualizationVirtualMachinesIdIndexQueryKey>
  >({
    queryKey: getVirtualizationVirtualMachinesIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.virtualization['virtual-machines'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVirtualizationVirtualMachinesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.virtualization)['virtual-machines']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.virtualization)['virtual-machines']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.virtualization)['virtual-machines']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.virtualization)['virtual-machines']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVirtualizationVirtualMachinesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.virtualization)['virtual-machines']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVirtualizationVirtualMachinesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVirtualizationVirtualMachinesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.virtualization)['virtual-machines']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.virtualization)['virtual-machines']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.virtualization)['virtual-machines']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.virtualization)['virtual-machines']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVirtualizationVirtualMachinesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.virtualization)['virtual-machines']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVirtualizationVirtualMachinesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutVirtualizationVirtualMachinesIdIndexMutationKey() {
  return ['virtualization', '/virtualization/virtual-machines/{id}/', 'PUT'] as const
}

export function getPutVirtualizationVirtualMachinesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.virtualization)['virtual-machines']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.virtualization)['virtual-machines']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.virtualization)['virtual-machines']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.virtualization)['virtual-machines']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.virtualization)['virtual-machines']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVirtualizationVirtualMachinesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.virtualization['virtual-machines'](params).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutVirtualizationVirtualMachinesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.virtualization)['virtual-machines']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.virtualization)['virtual-machines']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.virtualization)['virtual-machines']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.virtualization)['virtual-machines']>['put']>[0]
          options?: Parameters<
            ReturnType<(typeof client.virtualization)['virtual-machines']>['put']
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
  const mutationDefaults = getPutVirtualizationVirtualMachinesIdIndexMutationOptions<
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

export function getDeleteVirtualizationVirtualMachinesIdIndexMutationKey() {
  return ['virtualization', '/virtualization/virtual-machines/{id}/', 'DELETE'] as const
}

export function getDeleteVirtualizationVirtualMachinesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.virtualization)['virtual-machines']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.virtualization)['virtual-machines']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.virtualization)['virtual-machines']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.virtualization)['virtual-machines']>['delete']>[0]
      options?: Parameters<
        ReturnType<(typeof client.virtualization)['virtual-machines']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVirtualizationVirtualMachinesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.virtualization['virtual-machines'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVirtualizationVirtualMachinesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.virtualization)['virtual-machines']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.virtualization)['virtual-machines']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.virtualization)['virtual-machines']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.virtualization)['virtual-machines']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.virtualization)['virtual-machines']>['delete']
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
  const mutationDefaults = getDeleteVirtualizationVirtualMachinesIdIndexMutationOptions<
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

export function getPatchVirtualizationVirtualMachinesIdIndexMutationKey() {
  return ['virtualization', '/virtualization/virtual-machines/{id}/', 'PATCH'] as const
}

export function getPatchVirtualizationVirtualMachinesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.virtualization)['virtual-machines']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.virtualization)['virtual-machines']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.virtualization)['virtual-machines']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.virtualization)['virtual-machines']>['patch']>[0]
      options?: Parameters<
        ReturnType<(typeof client.virtualization)['virtual-machines']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchVirtualizationVirtualMachinesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.virtualization['virtual-machines'](params).patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchVirtualizationVirtualMachinesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.virtualization)['virtual-machines']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.virtualization)['virtual-machines']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.virtualization)['virtual-machines']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.virtualization)['virtual-machines']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.virtualization)['virtual-machines']>['patch']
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
  const mutationDefaults = getPatchVirtualizationVirtualMachinesIdIndexMutationOptions<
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
