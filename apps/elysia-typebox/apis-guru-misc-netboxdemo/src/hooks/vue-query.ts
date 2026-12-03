import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getCircuitsCircuitTerminationsIndexQueryOptions(
  options?: Parameters<(typeof client.circuits)['circuit-terminations']['get']>[0],
) {
  return {
    queryKey: getCircuitsCircuitTerminationsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.circuits['circuit-terminations'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.circuits)['circuit-terminations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.circuits)['circuit-terminations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCircuitsCircuitTerminationsIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getCircuitsCircuitTerminationsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.circuits['circuit-terminations'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.circuits)['circuit-terminations']>[0]>,
) {
  return ['circuits', '/circuits/circuit-terminations/{id}/', toValue(params)] as const
}

export function getCircuitsCircuitTerminationsIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.circuits)['circuit-terminations']>[0]>,
  options?: Parameters<ReturnType<(typeof client.circuits)['circuit-terminations']>['get']>[0],
) {
  return {
    queryKey: computed(() => getCircuitsCircuitTerminationsIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.circuits['circuit-terminations'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.circuits)['circuit-terminations']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.circuits)['circuit-terminations']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.circuits)['circuit-terminations']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCircuitsCircuitTerminationsIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCircuitsCircuitTerminationsIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.circuits['circuit-terminations'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.circuits)['circuit-terminations']>[0]>) {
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
      const { data, error } = await client.circuits['circuit-terminations'](toValue(params)).put(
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
  params: MaybeRefOrGetter<Parameters<(typeof client.circuits)['circuit-terminations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.circuits)['circuit-terminations']>['put']>
            >,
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.circuits)['circuit-terminations']>[0]>) {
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
      const { data, error } = await client.circuits['circuit-terminations'](toValue(params)).delete(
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
  params: MaybeRefOrGetter<Parameters<(typeof client.circuits)['circuit-terminations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.circuits)['circuit-terminations']>[0]>) {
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
      const { data, error } = await client.circuits['circuit-terminations'](toValue(params)).patch(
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
  params: MaybeRefOrGetter<Parameters<(typeof client.circuits)['circuit-terminations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.circuits)['circuit-terminations']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.circuits)['circuit-terminations']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.circuits)['circuit-terminations']>['patch']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getCircuitsCircuitTypesIndexQueryOptions(
  options?: Parameters<(typeof client.circuits)['circuit-types']['get']>[0],
) {
  return {
    queryKey: getCircuitsCircuitTypesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.circuits['circuit-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.circuits)['circuit-types']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.circuits)['circuit-types']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCircuitsCircuitTypesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.circuits)['circuit-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCircuitsCircuitTypesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.circuits['circuit-types'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.circuits)['circuit-types']>[0]>,
) {
  return ['circuits', '/circuits/circuit-types/{id}/', toValue(params)] as const
}

export function getCircuitsCircuitTypesIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.circuits)['circuit-types']>[0]>,
  options?: Parameters<ReturnType<(typeof client.circuits)['circuit-types']>['get']>[0],
) {
  return {
    queryKey: computed(() => getCircuitsCircuitTypesIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.circuits['circuit-types'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.circuits)['circuit-types']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-types']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-types']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCircuitsCircuitTypesIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCircuitsCircuitTypesIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.circuits['circuit-types'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.circuits)['circuit-types']>[0]>) {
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
      const { data, error } = await client.circuits['circuit-types'](toValue(params)).put(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.circuits)['circuit-types']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.circuits)['circuit-types']>[0]>) {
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
      const { data, error } = await client.circuits['circuit-types'](toValue(params)).delete(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.circuits)['circuit-types']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.circuits)['circuit-types']>[0]>) {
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
      const { data, error } = await client.circuits['circuit-types'](toValue(params)).patch(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.circuits)['circuit-types']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getCircuitsCircuitsIndexQueryOptions(
  options?: Parameters<typeof client.circuits.circuits.get>[0],
) {
  return {
    queryKey: getCircuitsCircuitsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.circuits.circuits.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.circuits.circuits.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.circuits.circuits.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCircuitsCircuitsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.circuits.circuits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCircuitsCircuitsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.circuits.circuits.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.circuits.circuits.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.circuits.circuits.post>[0]
            options?: Parameters<typeof client.circuits.circuits.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.circuits.circuits>[0]>,
) {
  return ['circuits', '/circuits/circuits/{id}/', toValue(params)] as const
}

export function getCircuitsCircuitsIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.circuits.circuits>[0]>,
  options?: Parameters<ReturnType<typeof client.circuits.circuits>['get']>[0],
) {
  return {
    queryKey: computed(() => getCircuitsCircuitsIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.circuits
        .circuits(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.circuits.circuits>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.circuits.circuits>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.circuits.circuits>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCircuitsCircuitsIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCircuitsCircuitsIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.circuits
          .circuits(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.circuits.circuits>[0]>) {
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
      const { data, error } = await client.circuits.circuits(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.circuits.circuits>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.circuits.circuits>[0]>) {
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
      const { data, error } = await client.circuits.circuits(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.circuits.circuits>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.circuits.circuits>[0]>) {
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
      const { data, error } = await client.circuits.circuits(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.circuits.circuits>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getCircuitsProvidersIndexQueryOptions(
  options?: Parameters<typeof client.circuits.providers.get>[0],
) {
  return {
    queryKey: getCircuitsProvidersIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.circuits.providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.circuits.providers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.circuits.providers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCircuitsProvidersIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.circuits.providers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCircuitsProvidersIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.circuits.providers.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.circuits.providers>[0]>,
) {
  return ['circuits', '/circuits/providers/{id}/', toValue(params)] as const
}

export function getCircuitsProvidersIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.circuits.providers>[0]>,
  options?: Parameters<ReturnType<typeof client.circuits.providers>['get']>[0],
) {
  return {
    queryKey: computed(() => getCircuitsProvidersIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.circuits
        .providers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.circuits.providers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCircuitsProvidersIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCircuitsProvidersIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.circuits
          .providers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.circuits.providers>[0]>) {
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
      const { data, error } = await client.circuits.providers(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.circuits.providers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.circuits.providers>[0]>) {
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
      const { data, error } = await client.circuits.providers(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.circuits.providers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.circuits.providers>[0]>) {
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
      const { data, error } = await client.circuits.providers(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.circuits.providers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.circuits.providers>[0]>,
) {
  return ['circuits', '/circuits/providers/{id}/graphs/', toValue(params)] as const
}

export function getCircuitsProvidersIdGraphsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.circuits.providers>[0]>,
  options?: Parameters<ReturnType<typeof client.circuits.providers>['graphs']['get']>[0],
) {
  return {
    queryKey: computed(() => getCircuitsProvidersIdGraphsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.circuits
        .providers(toValue(params))
        .graphs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.circuits.providers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['graphs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['graphs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCircuitsProvidersIdGraphsIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCircuitsProvidersIdGraphsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.circuits
          .providers(toValue(params))
          .graphs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDcimCablesIndexQueryKey(options?: Parameters<typeof client.dcim.cables.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/cables/', keyArgs] as const
}

export function getDcimCablesIndexQueryOptions(
  options?: Parameters<typeof client.dcim.cables.get>[0],
) {
  return {
    queryKey: getDcimCablesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim.cables.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDcimCablesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.dcim.cables.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.cables.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.dcim.cables.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.dcim.cables.get>>, { error: null }>['data'],
          ReturnType<typeof getDcimCablesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dcim.cables.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDcimCablesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim.cables.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.dcim.cables.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.dcim.cables.post>[0]
            options?: Parameters<typeof client.dcim.cables.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getDcimCablesIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.cables>[0]>,
) {
  return ['dcim', '/dcim/cables/{id}/', toValue(params)] as const
}

export function getDcimCablesIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.cables>[0]>,
  options?: Parameters<ReturnType<typeof client.dcim.cables>['get']>[0],
) {
  return {
    queryKey: computed(() => getDcimCablesIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim
        .cables(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.cables>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dcim.cables>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dcim.cables>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimCablesIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dcim.cables>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDcimCablesIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim
          .cables(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.dcim.cables>[0]>) {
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
      const { data, error } = await client.dcim.cables(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.cables>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.dcim.cables>[0]>) {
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
      const { data, error } = await client.dcim.cables(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.cables>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.dcim.cables>[0]>) {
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
      const { data, error } = await client.dcim.cables(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.cables>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getDcimConnectedDeviceIndexQueryOptions(
  options: Parameters<(typeof client.dcim)['connected-device']['get']>[0],
) {
  return {
    queryKey: getDcimConnectedDeviceIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['connected-device'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['connected-device']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['connected-device']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimConnectedDeviceIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.dcim)['connected-device']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDcimConnectedDeviceIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['connected-device'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDcimConsoleConnectionsIndexQueryKey(
  options?: Parameters<(typeof client.dcim)['console-connections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/console-connections/', keyArgs] as const
}

export function getDcimConsoleConnectionsIndexQueryOptions(
  options?: Parameters<(typeof client.dcim)['console-connections']['get']>[0],
) {
  return {
    queryKey: getDcimConsoleConnectionsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['console-connections'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['console-connections']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['console-connections']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimConsoleConnectionsIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getDcimConsoleConnectionsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['console-connections'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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

export function getDcimConsolePortTemplatesIndexQueryOptions(
  options?: Parameters<(typeof client.dcim)['console-port-templates']['get']>[0],
) {
  return {
    queryKey: getDcimConsolePortTemplatesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['console-port-templates'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['console-port-templates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['console-port-templates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimConsolePortTemplatesIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getDcimConsolePortTemplatesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['console-port-templates'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['console-port-templates']>[0]>,
) {
  return ['dcim', '/dcim/console-port-templates/{id}/', toValue(params)] as const
}

export function getDcimConsolePortTemplatesIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['console-port-templates']>[0]>,
  options?: Parameters<ReturnType<(typeof client.dcim)['console-port-templates']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDcimConsolePortTemplatesIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['console-port-templates'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['console-port-templates']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-port-templates']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-port-templates']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimConsolePortTemplatesIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDcimConsolePortTemplatesIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['console-port-templates'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['console-port-templates']>[0]>) {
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
      const { data, error } = await client.dcim['console-port-templates'](toValue(params)).put(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['console-port-templates']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-port-templates']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.dcim)['console-port-templates']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client.dcim)['console-port-templates']>['put']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['console-port-templates']>[0]>) {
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
      const { data, error } = await client.dcim['console-port-templates'](toValue(params)).delete(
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['console-port-templates']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.dcim)['console-port-templates']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.dcim)['console-port-templates']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.dcim)['console-port-templates']>['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['console-port-templates']>[0]>) {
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
      const { data, error } = await client.dcim['console-port-templates'](toValue(params)).patch(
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['console-port-templates']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.dcim)['console-port-templates']>['patch']>
            >,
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
        { mutationFn?: unknown }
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

export function getDcimConsolePortsIndexQueryOptions(
  options?: Parameters<(typeof client.dcim)['console-ports']['get']>[0],
) {
  return {
    queryKey: getDcimConsolePortsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['console-ports'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['console-ports']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['console-ports']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimConsolePortsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['console-ports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDcimConsolePortsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['console-ports'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['console-ports']>[0]>,
) {
  return ['dcim', '/dcim/console-ports/{id}/', toValue(params)] as const
}

export function getDcimConsolePortsIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['console-ports']>[0]>,
  options?: Parameters<ReturnType<(typeof client.dcim)['console-ports']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDcimConsolePortsIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['console-ports'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['console-ports']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimConsolePortsIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDcimConsolePortsIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['console-ports'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['console-ports']>[0]>) {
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
      const { data, error } = await client.dcim['console-ports'](toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['console-ports']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['console-ports']>[0]>) {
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
      const { data, error } = await client.dcim['console-ports'](toValue(params)).delete(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['console-ports']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['console-ports']>[0]>) {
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
      const { data, error } = await client.dcim['console-ports'](toValue(params)).patch(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['console-ports']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['console-ports']>[0]>,
) {
  return ['dcim', '/dcim/console-ports/{id}/trace/', toValue(params)] as const
}

export function getDcimConsolePortsIdTraceIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['console-ports']>[0]>,
  options?: Parameters<ReturnType<(typeof client.dcim)['console-ports']>['trace']['get']>[0],
) {
  return {
    queryKey: computed(() => getDcimConsolePortsIdTraceIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['console-ports'](toValue(params)).trace.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['console-ports']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['trace']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['trace']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimConsolePortsIdTraceIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDcimConsolePortsIdTraceIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['console-ports'](toValue(params)).trace.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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

export function getDcimConsoleServerPortTemplatesIndexQueryOptions(
  options?: Parameters<(typeof client.dcim)['console-server-port-templates']['get']>[0],
) {
  return {
    queryKey: getDcimConsoleServerPortTemplatesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['console-server-port-templates'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['console-server-port-templates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['console-server-port-templates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimConsoleServerPortTemplatesIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getDcimConsoleServerPortTemplatesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['console-server-port-templates'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['console-server-port-templates']>[0]>,
) {
  return ['dcim', '/dcim/console-server-port-templates/{id}/', toValue(params)] as const
}

export function getDcimConsoleServerPortTemplatesIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['console-server-port-templates']>[0]>,
  options?: Parameters<ReturnType<(typeof client.dcim)['console-server-port-templates']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDcimConsoleServerPortTemplatesIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['console-server-port-templates'](
        toValue(params),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['console-server-port-templates']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.dcim)['console-server-port-templates']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.dcim)['console-server-port-templates']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimConsoleServerPortTemplatesIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDcimConsoleServerPortTemplatesIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['console-server-port-templates'](
          toValue(params),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['console-server-port-templates']>[0]>) {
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
      const { data, error } = await client.dcim['console-server-port-templates'](
        toValue(params),
      ).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['console-server-port-templates']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['console-server-port-templates']>[0]>) {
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
      const { data, error } = await client.dcim['console-server-port-templates'](
        toValue(params),
      ).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['console-server-port-templates']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.dcim)['console-server-port-templates']>['delete']
              >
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['console-server-port-templates']>[0]>) {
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
      const { data, error } = await client.dcim['console-server-port-templates'](
        toValue(params),
      ).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['console-server-port-templates']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getDcimConsoleServerPortsIndexQueryOptions(
  options?: Parameters<(typeof client.dcim)['console-server-ports']['get']>[0],
) {
  return {
    queryKey: getDcimConsoleServerPortsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['console-server-ports'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['console-server-ports']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['console-server-ports']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimConsoleServerPortsIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getDcimConsoleServerPortsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['console-server-ports'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['console-server-ports']>[0]>,
) {
  return ['dcim', '/dcim/console-server-ports/{id}/', toValue(params)] as const
}

export function getDcimConsoleServerPortsIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['console-server-ports']>[0]>,
  options?: Parameters<ReturnType<(typeof client.dcim)['console-server-ports']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDcimConsoleServerPortsIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['console-server-ports'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['console-server-ports']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimConsoleServerPortsIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDcimConsoleServerPortsIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['console-server-ports'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['console-server-ports']>[0]>) {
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
      const { data, error } = await client.dcim['console-server-ports'](toValue(params)).put(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['console-server-ports']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['console-server-ports']>[0]>) {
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
      const { data, error } = await client.dcim['console-server-ports'](toValue(params)).delete(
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['console-server-ports']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['console-server-ports']>[0]>) {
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
      const { data, error } = await client.dcim['console-server-ports'](toValue(params)).patch(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['console-server-ports']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.dcim)['console-server-ports']>['patch']>[0]
            options?: Parameters<
              ReturnType<(typeof client.dcim)['console-server-ports']>['patch']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['console-server-ports']>[0]>,
) {
  return ['dcim', '/dcim/console-server-ports/{id}/trace/', toValue(params)] as const
}

export function getDcimConsoleServerPortsIdTraceIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['console-server-ports']>[0]>,
  options?: Parameters<ReturnType<(typeof client.dcim)['console-server-ports']>['trace']['get']>[0],
) {
  return {
    queryKey: computed(() => getDcimConsoleServerPortsIdTraceIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['console-server-ports'](toValue(params)).trace.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['console-server-ports']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['trace']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['trace']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimConsoleServerPortsIdTraceIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDcimConsoleServerPortsIdTraceIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['console-server-ports'](
          toValue(params),
        ).trace.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getDcimDeviceBayTemplatesIndexQueryOptions(
  options?: Parameters<(typeof client.dcim)['device-bay-templates']['get']>[0],
) {
  return {
    queryKey: getDcimDeviceBayTemplatesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['device-bay-templates'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['device-bay-templates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['device-bay-templates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimDeviceBayTemplatesIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getDcimDeviceBayTemplatesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['device-bay-templates'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['device-bay-templates']>[0]>,
) {
  return ['dcim', '/dcim/device-bay-templates/{id}/', toValue(params)] as const
}

export function getDcimDeviceBayTemplatesIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['device-bay-templates']>[0]>,
  options?: Parameters<ReturnType<(typeof client.dcim)['device-bay-templates']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDcimDeviceBayTemplatesIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['device-bay-templates'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['device-bay-templates']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bay-templates']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bay-templates']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimDeviceBayTemplatesIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDcimDeviceBayTemplatesIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['device-bay-templates'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['device-bay-templates']>[0]>) {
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
      const { data, error } = await client.dcim['device-bay-templates'](toValue(params)).put(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['device-bay-templates']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['device-bay-templates']>[0]>) {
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
      const { data, error } = await client.dcim['device-bay-templates'](toValue(params)).delete(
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['device-bay-templates']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['device-bay-templates']>[0]>) {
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
      const { data, error } = await client.dcim['device-bay-templates'](toValue(params)).patch(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['device-bay-templates']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bay-templates']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.dcim)['device-bay-templates']>['patch']>[0]
            options?: Parameters<
              ReturnType<(typeof client.dcim)['device-bay-templates']>['patch']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getDcimDeviceBaysIndexQueryOptions(
  options?: Parameters<(typeof client.dcim)['device-bays']['get']>[0],
) {
  return {
    queryKey: getDcimDeviceBaysIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['device-bays'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['device-bays']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['device-bays']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimDeviceBaysIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['device-bays']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDcimDeviceBaysIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['device-bays'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['device-bays']>[0]>,
) {
  return ['dcim', '/dcim/device-bays/{id}/', toValue(params)] as const
}

export function getDcimDeviceBaysIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['device-bays']>[0]>,
  options?: Parameters<ReturnType<(typeof client.dcim)['device-bays']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDcimDeviceBaysIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['device-bays'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['device-bays']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bays']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bays']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimDeviceBaysIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDcimDeviceBaysIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['device-bays'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['device-bays']>[0]>) {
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
      const { data, error } = await client.dcim['device-bays'](toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['device-bays']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['device-bays']>[0]>) {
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
      const { data, error } = await client.dcim['device-bays'](toValue(params)).delete(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['device-bays']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['device-bays']>[0]>) {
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
      const { data, error } = await client.dcim['device-bays'](toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['device-bays']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getDcimDeviceRolesIndexQueryOptions(
  options?: Parameters<(typeof client.dcim)['device-roles']['get']>[0],
) {
  return {
    queryKey: getDcimDeviceRolesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['device-roles'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['device-roles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['device-roles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimDeviceRolesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['device-roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDcimDeviceRolesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['device-roles'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['device-roles']>[0]>,
) {
  return ['dcim', '/dcim/device-roles/{id}/', toValue(params)] as const
}

export function getDcimDeviceRolesIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['device-roles']>[0]>,
  options?: Parameters<ReturnType<(typeof client.dcim)['device-roles']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDcimDeviceRolesIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['device-roles'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['device-roles']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-roles']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-roles']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimDeviceRolesIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDcimDeviceRolesIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['device-roles'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['device-roles']>[0]>) {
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
      const { data, error } = await client.dcim['device-roles'](toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['device-roles']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['device-roles']>[0]>) {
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
      const { data, error } = await client.dcim['device-roles'](toValue(params)).delete(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['device-roles']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['device-roles']>[0]>) {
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
      const { data, error } = await client.dcim['device-roles'](toValue(params)).patch(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['device-roles']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getDcimDeviceTypesIndexQueryOptions(
  options?: Parameters<(typeof client.dcim)['device-types']['get']>[0],
) {
  return {
    queryKey: getDcimDeviceTypesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['device-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['device-types']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['device-types']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimDeviceTypesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['device-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDcimDeviceTypesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['device-types'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['device-types']>[0]>,
) {
  return ['dcim', '/dcim/device-types/{id}/', toValue(params)] as const
}

export function getDcimDeviceTypesIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['device-types']>[0]>,
  options?: Parameters<ReturnType<(typeof client.dcim)['device-types']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDcimDeviceTypesIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['device-types'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['device-types']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-types']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-types']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimDeviceTypesIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDcimDeviceTypesIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['device-types'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['device-types']>[0]>) {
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
      const { data, error } = await client.dcim['device-types'](toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['device-types']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['device-types']>[0]>) {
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
      const { data, error } = await client.dcim['device-types'](toValue(params)).delete(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['device-types']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['device-types']>[0]>) {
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
      const { data, error } = await client.dcim['device-types'](toValue(params)).patch(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['device-types']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getDcimDevicesIndexQueryOptions(
  options?: Parameters<typeof client.dcim.devices.get>[0],
) {
  return {
    queryKey: getDcimDevicesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim.devices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDcimDevicesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.dcim.devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.devices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.dcim.devices.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.dcim.devices.get>>, { error: null }>['data'],
          ReturnType<typeof getDcimDevicesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dcim.devices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDcimDevicesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim.devices.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.dcim.devices.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.dcim.devices.post>[0]
            options?: Parameters<typeof client.dcim.devices.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getDcimDevicesIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.devices>[0]>,
) {
  return ['dcim', '/dcim/devices/{id}/', toValue(params)] as const
}

export function getDcimDevicesIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.devices>[0]>,
  options?: Parameters<ReturnType<typeof client.dcim.devices>['get']>[0],
) {
  return {
    queryKey: computed(() => getDcimDevicesIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim
        .devices(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.devices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimDevicesIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dcim.devices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDcimDevicesIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim
          .devices(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.dcim.devices>[0]>) {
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
      const { data, error } = await client.dcim.devices(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.devices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.dcim.devices>[0]>) {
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
      const { data, error } = await client.dcim.devices(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.devices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.dcim.devices>[0]>) {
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
      const { data, error } = await client.dcim.devices(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.devices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.devices>[0]>,
) {
  return ['dcim', '/dcim/devices/{id}/graphs/', toValue(params)] as const
}

export function getDcimDevicesIdGraphsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.devices>[0]>,
  options?: Parameters<ReturnType<typeof client.dcim.devices>['graphs']['get']>[0],
) {
  return {
    queryKey: computed(() => getDcimDevicesIdGraphsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim
        .devices(toValue(params))
        .graphs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.devices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['graphs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['graphs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimDevicesIdGraphsIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDcimDevicesIdGraphsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim
          .devices(toValue(params))
          .graphs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDcimDevicesIdNapalmIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.devices>[0]>,
  options: Parameters<ReturnType<typeof client.dcim.devices>['napalm']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/devices/{id}/napalm/', toValue(params), keyArgs] as const
}

export function getDcimDevicesIdNapalmIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.devices>[0]>,
  options: Parameters<ReturnType<typeof client.dcim.devices>['napalm']['get']>[0],
) {
  return {
    queryKey: computed(() => getDcimDevicesIdNapalmIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim
        .devices(toValue(params))
        .napalm.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.devices>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['napalm']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['napalm']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimDevicesIdNapalmIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDcimDevicesIdNapalmIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim
          .devices(toValue(params))
          .napalm.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getDcimFrontPortTemplatesIndexQueryOptions(
  options?: Parameters<(typeof client.dcim)['front-port-templates']['get']>[0],
) {
  return {
    queryKey: getDcimFrontPortTemplatesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['front-port-templates'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['front-port-templates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['front-port-templates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimFrontPortTemplatesIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getDcimFrontPortTemplatesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['front-port-templates'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['front-port-templates']>[0]>,
) {
  return ['dcim', '/dcim/front-port-templates/{id}/', toValue(params)] as const
}

export function getDcimFrontPortTemplatesIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['front-port-templates']>[0]>,
  options?: Parameters<ReturnType<(typeof client.dcim)['front-port-templates']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDcimFrontPortTemplatesIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['front-port-templates'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['front-port-templates']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-port-templates']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-port-templates']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimFrontPortTemplatesIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDcimFrontPortTemplatesIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['front-port-templates'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['front-port-templates']>[0]>) {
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
      const { data, error } = await client.dcim['front-port-templates'](toValue(params)).put(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['front-port-templates']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['front-port-templates']>[0]>) {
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
      const { data, error } = await client.dcim['front-port-templates'](toValue(params)).delete(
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['front-port-templates']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['front-port-templates']>[0]>) {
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
      const { data, error } = await client.dcim['front-port-templates'](toValue(params)).patch(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['front-port-templates']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-port-templates']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.dcim)['front-port-templates']>['patch']>[0]
            options?: Parameters<
              ReturnType<(typeof client.dcim)['front-port-templates']>['patch']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getDcimFrontPortsIndexQueryOptions(
  options?: Parameters<(typeof client.dcim)['front-ports']['get']>[0],
) {
  return {
    queryKey: getDcimFrontPortsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['front-ports'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['front-ports']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['front-ports']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimFrontPortsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['front-ports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDcimFrontPortsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['front-ports'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['front-ports']>[0]>,
) {
  return ['dcim', '/dcim/front-ports/{id}/', toValue(params)] as const
}

export function getDcimFrontPortsIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['front-ports']>[0]>,
  options?: Parameters<ReturnType<(typeof client.dcim)['front-ports']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDcimFrontPortsIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['front-ports'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['front-ports']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimFrontPortsIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDcimFrontPortsIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['front-ports'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['front-ports']>[0]>) {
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
      const { data, error } = await client.dcim['front-ports'](toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['front-ports']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['front-ports']>[0]>) {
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
      const { data, error } = await client.dcim['front-ports'](toValue(params)).delete(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['front-ports']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['front-ports']>[0]>) {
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
      const { data, error } = await client.dcim['front-ports'](toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['front-ports']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['front-ports']>[0]>,
) {
  return ['dcim', '/dcim/front-ports/{id}/trace/', toValue(params)] as const
}

export function getDcimFrontPortsIdTraceIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['front-ports']>[0]>,
  options?: Parameters<ReturnType<(typeof client.dcim)['front-ports']>['trace']['get']>[0],
) {
  return {
    queryKey: computed(() => getDcimFrontPortsIdTraceIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['front-ports'](toValue(params)).trace.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['front-ports']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['trace']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['trace']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimFrontPortsIdTraceIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDcimFrontPortsIdTraceIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['front-ports'](toValue(params)).trace.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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

export function getDcimInterfaceConnectionsIndexQueryOptions(
  options?: Parameters<(typeof client.dcim)['interface-connections']['get']>[0],
) {
  return {
    queryKey: getDcimInterfaceConnectionsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['interface-connections'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['interface-connections']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['interface-connections']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimInterfaceConnectionsIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getDcimInterfaceConnectionsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['interface-connections'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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

export function getDcimInterfaceTemplatesIndexQueryOptions(
  options?: Parameters<(typeof client.dcim)['interface-templates']['get']>[0],
) {
  return {
    queryKey: getDcimInterfaceTemplatesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['interface-templates'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['interface-templates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['interface-templates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimInterfaceTemplatesIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getDcimInterfaceTemplatesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['interface-templates'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['interface-templates']>[0]>,
) {
  return ['dcim', '/dcim/interface-templates/{id}/', toValue(params)] as const
}

export function getDcimInterfaceTemplatesIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['interface-templates']>[0]>,
  options?: Parameters<ReturnType<(typeof client.dcim)['interface-templates']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDcimInterfaceTemplatesIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['interface-templates'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['interface-templates']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['interface-templates']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['interface-templates']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimInterfaceTemplatesIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDcimInterfaceTemplatesIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['interface-templates'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['interface-templates']>[0]>) {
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
      const { data, error } = await client.dcim['interface-templates'](toValue(params)).put(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['interface-templates']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['interface-templates']>[0]>) {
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
      const { data, error } = await client.dcim['interface-templates'](toValue(params)).delete(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['interface-templates']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['interface-templates']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.dcim)['interface-templates']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.dcim)['interface-templates']>['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['interface-templates']>[0]>) {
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
      const { data, error } = await client.dcim['interface-templates'](toValue(params)).patch(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['interface-templates']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['interface-templates']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.dcim)['interface-templates']>['patch']>[0]
            options?: Parameters<
              ReturnType<(typeof client.dcim)['interface-templates']>['patch']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getDcimInterfacesIndexQueryOptions(
  options?: Parameters<typeof client.dcim.interfaces.get>[0],
) {
  return {
    queryKey: getDcimInterfacesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim.interfaces.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDcimInterfacesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.dcim.interfaces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.interfaces.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.dcim.interfaces.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.dcim.interfaces.get>>, { error: null }>['data'],
          ReturnType<typeof getDcimInterfacesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dcim.interfaces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDcimInterfacesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim.interfaces.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.dcim.interfaces.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.dcim.interfaces.post>[0]
            options?: Parameters<typeof client.dcim.interfaces.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.interfaces>[0]>,
) {
  return ['dcim', '/dcim/interfaces/{id}/', toValue(params)] as const
}

export function getDcimInterfacesIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.interfaces>[0]>,
  options?: Parameters<ReturnType<typeof client.dcim.interfaces>['get']>[0],
) {
  return {
    queryKey: computed(() => getDcimInterfacesIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim
        .interfaces(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.interfaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimInterfacesIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDcimInterfacesIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim
          .interfaces(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.dcim.interfaces>[0]>) {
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
      const { data, error } = await client.dcim.interfaces(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.interfaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.dcim.interfaces>[0]>) {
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
      const { data, error } = await client.dcim.interfaces(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.interfaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.dcim.interfaces>[0]>) {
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
      const { data, error } = await client.dcim.interfaces(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.interfaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.interfaces>[0]>,
) {
  return ['dcim', '/dcim/interfaces/{id}/graphs/', toValue(params)] as const
}

export function getDcimInterfacesIdGraphsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.interfaces>[0]>,
  options?: Parameters<ReturnType<typeof client.dcim.interfaces>['graphs']['get']>[0],
) {
  return {
    queryKey: computed(() => getDcimInterfacesIdGraphsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim
        .interfaces(toValue(params))
        .graphs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.interfaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['graphs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['graphs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimInterfacesIdGraphsIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDcimInterfacesIdGraphsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim
          .interfaces(toValue(params))
          .graphs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDcimInterfacesIdTraceIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.interfaces>[0]>,
) {
  return ['dcim', '/dcim/interfaces/{id}/trace/', toValue(params)] as const
}

export function getDcimInterfacesIdTraceIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.interfaces>[0]>,
  options?: Parameters<ReturnType<typeof client.dcim.interfaces>['trace']['get']>[0],
) {
  return {
    queryKey: computed(() => getDcimInterfacesIdTraceIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim
        .interfaces(toValue(params))
        .trace.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.interfaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['trace']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['trace']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimInterfacesIdTraceIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDcimInterfacesIdTraceIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim
          .interfaces(toValue(params))
          .trace.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getDcimInventoryItemsIndexQueryOptions(
  options?: Parameters<(typeof client.dcim)['inventory-items']['get']>[0],
) {
  return {
    queryKey: getDcimInventoryItemsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['inventory-items'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['inventory-items']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['inventory-items']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimInventoryItemsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['inventory-items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDcimInventoryItemsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['inventory-items'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['inventory-items']>[0]>,
) {
  return ['dcim', '/dcim/inventory-items/{id}/', toValue(params)] as const
}

export function getDcimInventoryItemsIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['inventory-items']>[0]>,
  options?: Parameters<ReturnType<(typeof client.dcim)['inventory-items']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDcimInventoryItemsIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['inventory-items'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['inventory-items']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['inventory-items']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['inventory-items']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimInventoryItemsIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDcimInventoryItemsIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['inventory-items'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['inventory-items']>[0]>) {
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
      const { data, error } = await client.dcim['inventory-items'](toValue(params)).put(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['inventory-items']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['inventory-items']>[0]>) {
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
      const { data, error } = await client.dcim['inventory-items'](toValue(params)).delete(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['inventory-items']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['inventory-items']>[0]>) {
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
      const { data, error } = await client.dcim['inventory-items'](toValue(params)).patch(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['inventory-items']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getDcimManufacturersIndexQueryOptions(
  options?: Parameters<typeof client.dcim.manufacturers.get>[0],
) {
  return {
    queryKey: getDcimManufacturersIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim.manufacturers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.dcim.manufacturers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.dcim.manufacturers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimManufacturersIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dcim.manufacturers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDcimManufacturersIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim.manufacturers.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.manufacturers>[0]>,
) {
  return ['dcim', '/dcim/manufacturers/{id}/', toValue(params)] as const
}

export function getDcimManufacturersIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.manufacturers>[0]>,
  options?: Parameters<ReturnType<typeof client.dcim.manufacturers>['get']>[0],
) {
  return {
    queryKey: computed(() => getDcimManufacturersIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim
        .manufacturers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.manufacturers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dcim.manufacturers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dcim.manufacturers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimManufacturersIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDcimManufacturersIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim
          .manufacturers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.dcim.manufacturers>[0]>) {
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
      const { data, error } = await client.dcim.manufacturers(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.manufacturers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.dcim.manufacturers>[0]>) {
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
      const { data, error } = await client.dcim.manufacturers(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.manufacturers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.dcim.manufacturers>[0]>) {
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
      const { data, error } = await client.dcim.manufacturers(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.manufacturers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getDcimPlatformsIndexQueryOptions(
  options?: Parameters<typeof client.dcim.platforms.get>[0],
) {
  return {
    queryKey: getDcimPlatformsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim.platforms.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDcimPlatformsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.dcim.platforms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.platforms.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.dcim.platforms.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.dcim.platforms.get>>, { error: null }>['data'],
          ReturnType<typeof getDcimPlatformsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dcim.platforms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDcimPlatformsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim.platforms.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.dcim.platforms.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.dcim.platforms.post>[0]
            options?: Parameters<typeof client.dcim.platforms.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.platforms>[0]>,
) {
  return ['dcim', '/dcim/platforms/{id}/', toValue(params)] as const
}

export function getDcimPlatformsIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.platforms>[0]>,
  options?: Parameters<ReturnType<typeof client.dcim.platforms>['get']>[0],
) {
  return {
    queryKey: computed(() => getDcimPlatformsIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim
        .platforms(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.platforms>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dcim.platforms>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dcim.platforms>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimPlatformsIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDcimPlatformsIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim
          .platforms(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.dcim.platforms>[0]>) {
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
      const { data, error } = await client.dcim.platforms(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.platforms>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.dcim.platforms>[0]>) {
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
      const { data, error } = await client.dcim.platforms(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.platforms>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.dcim.platforms>[0]>) {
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
      const { data, error } = await client.dcim.platforms(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.platforms>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getDcimPowerConnectionsIndexQueryOptions(
  options?: Parameters<(typeof client.dcim)['power-connections']['get']>[0],
) {
  return {
    queryKey: getDcimPowerConnectionsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['power-connections'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['power-connections']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['power-connections']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimPowerConnectionsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['power-connections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDcimPowerConnectionsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['power-connections'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDcimPowerFeedsIndexQueryKey(
  options?: Parameters<(typeof client.dcim)['power-feeds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/power-feeds/', keyArgs] as const
}

export function getDcimPowerFeedsIndexQueryOptions(
  options?: Parameters<(typeof client.dcim)['power-feeds']['get']>[0],
) {
  return {
    queryKey: getDcimPowerFeedsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['power-feeds'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['power-feeds']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['power-feeds']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimPowerFeedsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['power-feeds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDcimPowerFeedsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['power-feeds'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-feeds']>[0]>,
) {
  return ['dcim', '/dcim/power-feeds/{id}/', toValue(params)] as const
}

export function getDcimPowerFeedsIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-feeds']>[0]>,
  options?: Parameters<ReturnType<(typeof client.dcim)['power-feeds']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDcimPowerFeedsIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['power-feeds'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-feeds']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-feeds']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-feeds']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimPowerFeedsIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDcimPowerFeedsIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['power-feeds'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-feeds']>[0]>) {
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
      const { data, error } = await client.dcim['power-feeds'](toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-feeds']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-feeds']>[0]>) {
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
      const { data, error } = await client.dcim['power-feeds'](toValue(params)).delete(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-feeds']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-feeds']>[0]>) {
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
      const { data, error } = await client.dcim['power-feeds'](toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-feeds']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getDcimPowerOutletTemplatesIndexQueryOptions(
  options?: Parameters<(typeof client.dcim)['power-outlet-templates']['get']>[0],
) {
  return {
    queryKey: getDcimPowerOutletTemplatesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['power-outlet-templates'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['power-outlet-templates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['power-outlet-templates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimPowerOutletTemplatesIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getDcimPowerOutletTemplatesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['power-outlet-templates'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-outlet-templates']>[0]>,
) {
  return ['dcim', '/dcim/power-outlet-templates/{id}/', toValue(params)] as const
}

export function getDcimPowerOutletTemplatesIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-outlet-templates']>[0]>,
  options?: Parameters<ReturnType<(typeof client.dcim)['power-outlet-templates']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDcimPowerOutletTemplatesIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['power-outlet-templates'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-outlet-templates']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlet-templates']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlet-templates']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimPowerOutletTemplatesIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDcimPowerOutletTemplatesIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['power-outlet-templates'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-outlet-templates']>[0]>) {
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
      const { data, error } = await client.dcim['power-outlet-templates'](toValue(params)).put(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-outlet-templates']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlet-templates']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.dcim)['power-outlet-templates']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client.dcim)['power-outlet-templates']>['put']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-outlet-templates']>[0]>) {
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
      const { data, error } = await client.dcim['power-outlet-templates'](toValue(params)).delete(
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-outlet-templates']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.dcim)['power-outlet-templates']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.dcim)['power-outlet-templates']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.dcim)['power-outlet-templates']>['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-outlet-templates']>[0]>) {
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
      const { data, error } = await client.dcim['power-outlet-templates'](toValue(params)).patch(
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-outlet-templates']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.dcim)['power-outlet-templates']>['patch']>
            >,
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
        { mutationFn?: unknown }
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

export function getDcimPowerOutletsIndexQueryOptions(
  options?: Parameters<(typeof client.dcim)['power-outlets']['get']>[0],
) {
  return {
    queryKey: getDcimPowerOutletsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['power-outlets'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['power-outlets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['power-outlets']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimPowerOutletsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['power-outlets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDcimPowerOutletsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['power-outlets'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-outlets']>[0]>,
) {
  return ['dcim', '/dcim/power-outlets/{id}/', toValue(params)] as const
}

export function getDcimPowerOutletsIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-outlets']>[0]>,
  options?: Parameters<ReturnType<(typeof client.dcim)['power-outlets']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDcimPowerOutletsIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['power-outlets'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-outlets']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimPowerOutletsIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDcimPowerOutletsIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['power-outlets'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-outlets']>[0]>) {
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
      const { data, error } = await client.dcim['power-outlets'](toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-outlets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-outlets']>[0]>) {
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
      const { data, error } = await client.dcim['power-outlets'](toValue(params)).delete(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-outlets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-outlets']>[0]>) {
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
      const { data, error } = await client.dcim['power-outlets'](toValue(params)).patch(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-outlets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-outlets']>[0]>,
) {
  return ['dcim', '/dcim/power-outlets/{id}/trace/', toValue(params)] as const
}

export function getDcimPowerOutletsIdTraceIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-outlets']>[0]>,
  options?: Parameters<ReturnType<(typeof client.dcim)['power-outlets']>['trace']['get']>[0],
) {
  return {
    queryKey: computed(() => getDcimPowerOutletsIdTraceIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['power-outlets'](toValue(params)).trace.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-outlets']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['trace']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['trace']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimPowerOutletsIdTraceIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDcimPowerOutletsIdTraceIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['power-outlets'](toValue(params)).trace.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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

export function getDcimPowerPanelsIndexQueryOptions(
  options?: Parameters<(typeof client.dcim)['power-panels']['get']>[0],
) {
  return {
    queryKey: getDcimPowerPanelsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['power-panels'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['power-panels']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['power-panels']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimPowerPanelsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['power-panels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDcimPowerPanelsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['power-panels'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-panels']>[0]>,
) {
  return ['dcim', '/dcim/power-panels/{id}/', toValue(params)] as const
}

export function getDcimPowerPanelsIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-panels']>[0]>,
  options?: Parameters<ReturnType<(typeof client.dcim)['power-panels']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDcimPowerPanelsIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['power-panels'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-panels']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-panels']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-panels']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimPowerPanelsIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDcimPowerPanelsIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['power-panels'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-panels']>[0]>) {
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
      const { data, error } = await client.dcim['power-panels'](toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-panels']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-panels']>[0]>) {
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
      const { data, error } = await client.dcim['power-panels'](toValue(params)).delete(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-panels']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-panels']>[0]>) {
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
      const { data, error } = await client.dcim['power-panels'](toValue(params)).patch(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-panels']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getDcimPowerPortTemplatesIndexQueryOptions(
  options?: Parameters<(typeof client.dcim)['power-port-templates']['get']>[0],
) {
  return {
    queryKey: getDcimPowerPortTemplatesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['power-port-templates'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['power-port-templates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['power-port-templates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimPowerPortTemplatesIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getDcimPowerPortTemplatesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['power-port-templates'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-port-templates']>[0]>,
) {
  return ['dcim', '/dcim/power-port-templates/{id}/', toValue(params)] as const
}

export function getDcimPowerPortTemplatesIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-port-templates']>[0]>,
  options?: Parameters<ReturnType<(typeof client.dcim)['power-port-templates']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDcimPowerPortTemplatesIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['power-port-templates'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-port-templates']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-port-templates']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-port-templates']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimPowerPortTemplatesIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDcimPowerPortTemplatesIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['power-port-templates'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-port-templates']>[0]>) {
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
      const { data, error } = await client.dcim['power-port-templates'](toValue(params)).put(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-port-templates']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-port-templates']>[0]>) {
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
      const { data, error } = await client.dcim['power-port-templates'](toValue(params)).delete(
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-port-templates']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-port-templates']>[0]>) {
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
      const { data, error } = await client.dcim['power-port-templates'](toValue(params)).patch(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-port-templates']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-port-templates']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.dcim)['power-port-templates']>['patch']>[0]
            options?: Parameters<
              ReturnType<(typeof client.dcim)['power-port-templates']>['patch']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getDcimPowerPortsIndexQueryOptions(
  options?: Parameters<(typeof client.dcim)['power-ports']['get']>[0],
) {
  return {
    queryKey: getDcimPowerPortsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['power-ports'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['power-ports']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['power-ports']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimPowerPortsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['power-ports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDcimPowerPortsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['power-ports'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-ports']>[0]>,
) {
  return ['dcim', '/dcim/power-ports/{id}/', toValue(params)] as const
}

export function getDcimPowerPortsIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-ports']>[0]>,
  options?: Parameters<ReturnType<(typeof client.dcim)['power-ports']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDcimPowerPortsIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['power-ports'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-ports']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimPowerPortsIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDcimPowerPortsIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['power-ports'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-ports']>[0]>) {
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
      const { data, error } = await client.dcim['power-ports'](toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-ports']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-ports']>[0]>) {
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
      const { data, error } = await client.dcim['power-ports'](toValue(params)).delete(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-ports']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-ports']>[0]>) {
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
      const { data, error } = await client.dcim['power-ports'](toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-ports']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-ports']>[0]>,
) {
  return ['dcim', '/dcim/power-ports/{id}/trace/', toValue(params)] as const
}

export function getDcimPowerPortsIdTraceIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-ports']>[0]>,
  options?: Parameters<ReturnType<(typeof client.dcim)['power-ports']>['trace']['get']>[0],
) {
  return {
    queryKey: computed(() => getDcimPowerPortsIdTraceIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['power-ports'](toValue(params)).trace.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['power-ports']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['trace']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['trace']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimPowerPortsIdTraceIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDcimPowerPortsIdTraceIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['power-ports'](toValue(params)).trace.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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

export function getDcimRackGroupsIndexQueryOptions(
  options?: Parameters<(typeof client.dcim)['rack-groups']['get']>[0],
) {
  return {
    queryKey: getDcimRackGroupsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['rack-groups'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['rack-groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['rack-groups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimRackGroupsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['rack-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDcimRackGroupsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['rack-groups'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rack-groups']>[0]>,
) {
  return ['dcim', '/dcim/rack-groups/{id}/', toValue(params)] as const
}

export function getDcimRackGroupsIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rack-groups']>[0]>,
  options?: Parameters<ReturnType<(typeof client.dcim)['rack-groups']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDcimRackGroupsIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['rack-groups'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rack-groups']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-groups']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-groups']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimRackGroupsIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDcimRackGroupsIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['rack-groups'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rack-groups']>[0]>) {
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
      const { data, error } = await client.dcim['rack-groups'](toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rack-groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rack-groups']>[0]>) {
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
      const { data, error } = await client.dcim['rack-groups'](toValue(params)).delete(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rack-groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rack-groups']>[0]>) {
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
      const { data, error } = await client.dcim['rack-groups'](toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rack-groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getDcimRackReservationsIndexQueryOptions(
  options?: Parameters<(typeof client.dcim)['rack-reservations']['get']>[0],
) {
  return {
    queryKey: getDcimRackReservationsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['rack-reservations'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['rack-reservations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['rack-reservations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimRackReservationsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['rack-reservations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDcimRackReservationsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['rack-reservations'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rack-reservations']>[0]>,
) {
  return ['dcim', '/dcim/rack-reservations/{id}/', toValue(params)] as const
}

export function getDcimRackReservationsIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rack-reservations']>[0]>,
  options?: Parameters<ReturnType<(typeof client.dcim)['rack-reservations']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDcimRackReservationsIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['rack-reservations'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rack-reservations']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-reservations']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-reservations']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimRackReservationsIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDcimRackReservationsIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['rack-reservations'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rack-reservations']>[0]>) {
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
      const { data, error } = await client.dcim['rack-reservations'](toValue(params)).put(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rack-reservations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rack-reservations']>[0]>) {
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
      const { data, error } = await client.dcim['rack-reservations'](toValue(params)).delete(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rack-reservations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rack-reservations']>[0]>) {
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
      const { data, error } = await client.dcim['rack-reservations'](toValue(params)).patch(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rack-reservations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getDcimRackRolesIndexQueryOptions(
  options?: Parameters<(typeof client.dcim)['rack-roles']['get']>[0],
) {
  return {
    queryKey: getDcimRackRolesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['rack-roles'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['rack-roles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['rack-roles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimRackRolesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['rack-roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDcimRackRolesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['rack-roles'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rack-roles']>[0]>,
) {
  return ['dcim', '/dcim/rack-roles/{id}/', toValue(params)] as const
}

export function getDcimRackRolesIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rack-roles']>[0]>,
  options?: Parameters<ReturnType<(typeof client.dcim)['rack-roles']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDcimRackRolesIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['rack-roles'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rack-roles']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-roles']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-roles']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimRackRolesIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDcimRackRolesIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['rack-roles'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rack-roles']>[0]>) {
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
      const { data, error } = await client.dcim['rack-roles'](toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rack-roles']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rack-roles']>[0]>) {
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
      const { data, error } = await client.dcim['rack-roles'](toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rack-roles']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rack-roles']>[0]>) {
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
      const { data, error } = await client.dcim['rack-roles'](toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rack-roles']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getDcimRacksIndexQueryOptions(
  options?: Parameters<typeof client.dcim.racks.get>[0],
) {
  return {
    queryKey: getDcimRacksIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim.racks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDcimRacksIndex<
  TData = Extract<Awaited<ReturnType<typeof client.dcim.racks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.racks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.dcim.racks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.dcim.racks.get>>, { error: null }>['data'],
          ReturnType<typeof getDcimRacksIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dcim.racks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDcimRacksIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim.racks.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.dcim.racks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.dcim.racks.post>[0]
            options?: Parameters<typeof client.dcim.racks.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getDcimRacksIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.racks>[0]>,
) {
  return ['dcim', '/dcim/racks/{id}/', toValue(params)] as const
}

export function getDcimRacksIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.racks>[0]>,
  options?: Parameters<ReturnType<typeof client.dcim.racks>['get']>[0],
) {
  return {
    queryKey: computed(() => getDcimRacksIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim
        .racks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDcimRacksIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.racks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimRacksIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dcim.racks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDcimRacksIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim
          .racks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutDcimRacksIdIndexMutationKey() {
  return ['dcim', '/dcim/racks/{id}/', 'PUT'] as const
}

export function getPutDcimRacksIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.dcim.racks>[0]>) {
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
      const { data, error } = await client.dcim.racks(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDcimRacksIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.racks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.dcim.racks>[0]>) {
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
      const { data, error } = await client.dcim.racks(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.racks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.dcim.racks>[0]>) {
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
      const { data, error } = await client.dcim.racks(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.racks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.racks>[0]>,
  options?: Parameters<ReturnType<typeof client.dcim.racks>['elevation']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/racks/{id}/elevation/', toValue(params), keyArgs] as const
}

export function getDcimRacksIdElevationIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.racks>[0]>,
  options?: Parameters<ReturnType<typeof client.dcim.racks>['elevation']['get']>[0],
) {
  return {
    queryKey: computed(() => getDcimRacksIdElevationIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim
        .racks(toValue(params))
        .elevation.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.racks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['elevation']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['elevation']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimRacksIdElevationIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDcimRacksIdElevationIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim
          .racks(toValue(params))
          .elevation.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getDcimRearPortTemplatesIndexQueryOptions(
  options?: Parameters<(typeof client.dcim)['rear-port-templates']['get']>[0],
) {
  return {
    queryKey: getDcimRearPortTemplatesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['rear-port-templates'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['rear-port-templates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['rear-port-templates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimRearPortTemplatesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['rear-port-templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDcimRearPortTemplatesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['rear-port-templates'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rear-port-templates']>[0]>,
) {
  return ['dcim', '/dcim/rear-port-templates/{id}/', toValue(params)] as const
}

export function getDcimRearPortTemplatesIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rear-port-templates']>[0]>,
  options?: Parameters<ReturnType<(typeof client.dcim)['rear-port-templates']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDcimRearPortTemplatesIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['rear-port-templates'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rear-port-templates']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-port-templates']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-port-templates']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimRearPortTemplatesIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDcimRearPortTemplatesIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['rear-port-templates'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rear-port-templates']>[0]>) {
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
      const { data, error } = await client.dcim['rear-port-templates'](toValue(params)).put(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rear-port-templates']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rear-port-templates']>[0]>) {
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
      const { data, error } = await client.dcim['rear-port-templates'](toValue(params)).delete(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rear-port-templates']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-port-templates']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.dcim)['rear-port-templates']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.dcim)['rear-port-templates']>['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rear-port-templates']>[0]>) {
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
      const { data, error } = await client.dcim['rear-port-templates'](toValue(params)).patch(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rear-port-templates']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-port-templates']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.dcim)['rear-port-templates']>['patch']>[0]
            options?: Parameters<
              ReturnType<(typeof client.dcim)['rear-port-templates']>['patch']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getDcimRearPortsIndexQueryOptions(
  options?: Parameters<(typeof client.dcim)['rear-ports']['get']>[0],
) {
  return {
    queryKey: getDcimRearPortsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['rear-ports'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['rear-ports']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['rear-ports']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimRearPortsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['rear-ports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDcimRearPortsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['rear-ports'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rear-ports']>[0]>,
) {
  return ['dcim', '/dcim/rear-ports/{id}/', toValue(params)] as const
}

export function getDcimRearPortsIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rear-ports']>[0]>,
  options?: Parameters<ReturnType<(typeof client.dcim)['rear-ports']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDcimRearPortsIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['rear-ports'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rear-ports']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimRearPortsIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDcimRearPortsIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['rear-ports'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rear-ports']>[0]>) {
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
      const { data, error } = await client.dcim['rear-ports'](toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rear-ports']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rear-ports']>[0]>) {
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
      const { data, error } = await client.dcim['rear-ports'](toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rear-ports']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rear-ports']>[0]>) {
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
      const { data, error } = await client.dcim['rear-ports'](toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rear-ports']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rear-ports']>[0]>,
) {
  return ['dcim', '/dcim/rear-ports/{id}/trace/', toValue(params)] as const
}

export function getDcimRearPortsIdTraceIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rear-ports']>[0]>,
  options?: Parameters<ReturnType<(typeof client.dcim)['rear-ports']>['trace']['get']>[0],
) {
  return {
    queryKey: computed(() => getDcimRearPortsIdTraceIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['rear-ports'](toValue(params)).trace.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['rear-ports']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['trace']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['trace']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimRearPortsIdTraceIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDcimRearPortsIdTraceIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['rear-ports'](toValue(params)).trace.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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

export function getDcimRegionsIndexQueryOptions(
  options?: Parameters<typeof client.dcim.regions.get>[0],
) {
  return {
    queryKey: getDcimRegionsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim.regions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDcimRegionsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.dcim.regions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.regions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.dcim.regions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.dcim.regions.get>>, { error: null }>['data'],
          ReturnType<typeof getDcimRegionsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dcim.regions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDcimRegionsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim.regions.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.dcim.regions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.dcim.regions.post>[0]
            options?: Parameters<typeof client.dcim.regions.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getDcimRegionsIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.regions>[0]>,
) {
  return ['dcim', '/dcim/regions/{id}/', toValue(params)] as const
}

export function getDcimRegionsIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.regions>[0]>,
  options?: Parameters<ReturnType<typeof client.dcim.regions>['get']>[0],
) {
  return {
    queryKey: computed(() => getDcimRegionsIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim
        .regions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.regions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dcim.regions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dcim.regions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimRegionsIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dcim.regions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDcimRegionsIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim
          .regions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.dcim.regions>[0]>) {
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
      const { data, error } = await client.dcim.regions(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.regions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.dcim.regions>[0]>) {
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
      const { data, error } = await client.dcim.regions(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.regions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.dcim.regions>[0]>) {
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
      const { data, error } = await client.dcim.regions(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.regions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getDcimSitesIndexQueryOptions(
  options?: Parameters<typeof client.dcim.sites.get>[0],
) {
  return {
    queryKey: getDcimSitesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim.sites.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDcimSitesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.dcim.sites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.sites.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.dcim.sites.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.dcim.sites.get>>, { error: null }>['data'],
          ReturnType<typeof getDcimSitesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dcim.sites.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDcimSitesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim.sites.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.dcim.sites.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.dcim.sites.post>[0]
            options?: Parameters<typeof client.dcim.sites.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getDcimSitesIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.sites>[0]>,
) {
  return ['dcim', '/dcim/sites/{id}/', toValue(params)] as const
}

export function getDcimSitesIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.dcim.sites>['get']>[0],
) {
  return {
    queryKey: computed(() => getDcimSitesIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim
        .sites(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDcimSitesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.sites>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimSitesIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dcim.sites>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDcimSitesIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim
          .sites(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutDcimSitesIdIndexMutationKey() {
  return ['dcim', '/dcim/sites/{id}/', 'PUT'] as const
}

export function getPutDcimSitesIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.dcim.sites>[0]>) {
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
      const { data, error } = await client.dcim.sites(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDcimSitesIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.dcim.sites>[0]>) {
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
      const { data, error } = await client.dcim.sites(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.dcim.sites>[0]>) {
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
      const { data, error } = await client.dcim.sites(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getDcimSitesIdGraphsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.sites>[0]>,
) {
  return ['dcim', '/dcim/sites/{id}/graphs/', toValue(params)] as const
}

export function getDcimSitesIdGraphsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.dcim.sites>['graphs']['get']>[0],
) {
  return {
    queryKey: computed(() => getDcimSitesIdGraphsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim
        .sites(toValue(params))
        .graphs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dcim.sites>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['graphs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['graphs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimSitesIdGraphsIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDcimSitesIdGraphsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim
          .sites(toValue(params))
          .graphs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getDcimVirtualChassisIndexQueryOptions(
  options?: Parameters<(typeof client.dcim)['virtual-chassis']['get']>[0],
) {
  return {
    queryKey: getDcimVirtualChassisIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['virtual-chassis'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['virtual-chassis']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.dcim)['virtual-chassis']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimVirtualChassisIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dcim)['virtual-chassis']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDcimVirtualChassisIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['virtual-chassis'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['virtual-chassis']>[0]>,
) {
  return ['dcim', '/dcim/virtual-chassis/{id}/', toValue(params)] as const
}

export function getDcimVirtualChassisIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['virtual-chassis']>[0]>,
  options?: Parameters<ReturnType<(typeof client.dcim)['virtual-chassis']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDcimVirtualChassisIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dcim['virtual-chassis'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['virtual-chassis']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['virtual-chassis']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dcim)['virtual-chassis']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDcimVirtualChassisIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDcimVirtualChassisIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dcim['virtual-chassis'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['virtual-chassis']>[0]>) {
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
      const { data, error } = await client.dcim['virtual-chassis'](toValue(params)).put(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['virtual-chassis']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['virtual-chassis']>[0]>) {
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
      const { data, error } = await client.dcim['virtual-chassis'](toValue(params)).delete(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['virtual-chassis']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['virtual-chassis']>[0]>) {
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
      const { data, error } = await client.dcim['virtual-chassis'](toValue(params)).patch(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.dcim)['virtual-chassis']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getExtrasCustomFieldChoicesIndexQueryOptions(
  options?: Parameters<typeof client.extras._custom_field_choices.get>[0],
) {
  return {
    queryKey: getExtrasCustomFieldChoicesIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.extras._custom_field_choices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.extras._custom_field_choices.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.extras._custom_field_choices.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getExtrasCustomFieldChoicesIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getExtrasCustomFieldChoicesIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.extras._custom_field_choices.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getExtrasCustomFieldChoicesIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.extras._custom_field_choices>[0]>,
) {
  return ['extras', '/extras/_custom_field_choices/{id}/', toValue(params)] as const
}

export function getExtrasCustomFieldChoicesIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.extras._custom_field_choices>[0]>,
  options?: Parameters<ReturnType<typeof client.extras._custom_field_choices>['get']>[0],
) {
  return {
    queryKey: computed(() => getExtrasCustomFieldChoicesIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.extras
        ._custom_field_choices(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.extras._custom_field_choices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.extras._custom_field_choices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.extras._custom_field_choices>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getExtrasCustomFieldChoicesIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getExtrasCustomFieldChoicesIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.extras
          ._custom_field_choices(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getExtrasConfigContextsIndexQueryOptions(
  options?: Parameters<(typeof client.extras)['config-contexts']['get']>[0],
) {
  return {
    queryKey: getExtrasConfigContextsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.extras['config-contexts'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.extras)['config-contexts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.extras)['config-contexts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getExtrasConfigContextsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.extras)['config-contexts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getExtrasConfigContextsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.extras['config-contexts'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.extras)['config-contexts']>[0]>,
) {
  return ['extras', '/extras/config-contexts/{id}/', toValue(params)] as const
}

export function getExtrasConfigContextsIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.extras)['config-contexts']>[0]>,
  options?: Parameters<ReturnType<(typeof client.extras)['config-contexts']>['get']>[0],
) {
  return {
    queryKey: computed(() => getExtrasConfigContextsIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.extras['config-contexts'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.extras)['config-contexts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.extras)['config-contexts']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.extras)['config-contexts']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getExtrasConfigContextsIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getExtrasConfigContextsIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.extras['config-contexts'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.extras)['config-contexts']>[0]>) {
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
      const { data, error } = await client.extras['config-contexts'](toValue(params)).put(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.extras)['config-contexts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.extras)['config-contexts']>[0]>) {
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
      const { data, error } = await client.extras['config-contexts'](toValue(params)).delete(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.extras)['config-contexts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.extras)['config-contexts']>[0]>) {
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
      const { data, error } = await client.extras['config-contexts'](toValue(params)).patch(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.extras)['config-contexts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getExtrasExportTemplatesIndexQueryOptions(
  options?: Parameters<(typeof client.extras)['export-templates']['get']>[0],
) {
  return {
    queryKey: getExtrasExportTemplatesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.extras['export-templates'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.extras)['export-templates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.extras)['export-templates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getExtrasExportTemplatesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.extras)['export-templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getExtrasExportTemplatesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.extras['export-templates'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.extras)['export-templates']>[0]>,
) {
  return ['extras', '/extras/export-templates/{id}/', toValue(params)] as const
}

export function getExtrasExportTemplatesIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.extras)['export-templates']>[0]>,
  options?: Parameters<ReturnType<(typeof client.extras)['export-templates']>['get']>[0],
) {
  return {
    queryKey: computed(() => getExtrasExportTemplatesIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.extras['export-templates'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.extras)['export-templates']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.extras)['export-templates']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.extras)['export-templates']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getExtrasExportTemplatesIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getExtrasExportTemplatesIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.extras['export-templates'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.extras)['export-templates']>[0]>) {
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
      const { data, error } = await client.extras['export-templates'](toValue(params)).put(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.extras)['export-templates']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.extras)['export-templates']>[0]>) {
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
      const { data, error } = await client.extras['export-templates'](toValue(params)).delete(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.extras)['export-templates']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.extras)['export-templates']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.extras)['export-templates']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.extras)['export-templates']>['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.extras)['export-templates']>[0]>) {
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
      const { data, error } = await client.extras['export-templates'](toValue(params)).patch(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.extras)['export-templates']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getExtrasGraphsIndexQueryOptions(
  options?: Parameters<typeof client.extras.graphs.get>[0],
) {
  return {
    queryKey: getExtrasGraphsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.extras.graphs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useExtrasGraphsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.extras.graphs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.extras.graphs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.extras.graphs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.extras.graphs.get>>, { error: null }>['data'],
          ReturnType<typeof getExtrasGraphsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.extras.graphs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getExtrasGraphsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.extras.graphs.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.extras.graphs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.extras.graphs.post>[0]
            options?: Parameters<typeof client.extras.graphs.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getExtrasGraphsIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.extras.graphs>[0]>,
) {
  return ['extras', '/extras/graphs/{id}/', toValue(params)] as const
}

export function getExtrasGraphsIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.extras.graphs>[0]>,
  options?: Parameters<ReturnType<typeof client.extras.graphs>['get']>[0],
) {
  return {
    queryKey: computed(() => getExtrasGraphsIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.extras
        .graphs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.extras.graphs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.extras.graphs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.extras.graphs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getExtrasGraphsIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getExtrasGraphsIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.extras
          .graphs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.extras.graphs>[0]>) {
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
      const { data, error } = await client.extras.graphs(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.extras.graphs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.extras.graphs>[0]>) {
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
      const { data, error } = await client.extras.graphs(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.extras.graphs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.extras.graphs>[0]>) {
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
      const { data, error } = await client.extras.graphs(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.extras.graphs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getExtrasImageAttachmentsIndexQueryOptions(
  options?: Parameters<(typeof client.extras)['image-attachments']['get']>[0],
) {
  return {
    queryKey: getExtrasImageAttachmentsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.extras['image-attachments'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.extras)['image-attachments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.extras)['image-attachments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getExtrasImageAttachmentsIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getExtrasImageAttachmentsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.extras['image-attachments'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.extras)['image-attachments']>[0]>,
) {
  return ['extras', '/extras/image-attachments/{id}/', toValue(params)] as const
}

export function getExtrasImageAttachmentsIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.extras)['image-attachments']>[0]>,
  options?: Parameters<ReturnType<(typeof client.extras)['image-attachments']>['get']>[0],
) {
  return {
    queryKey: computed(() => getExtrasImageAttachmentsIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.extras['image-attachments'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.extras)['image-attachments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.extras)['image-attachments']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.extras)['image-attachments']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getExtrasImageAttachmentsIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getExtrasImageAttachmentsIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.extras['image-attachments'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.extras)['image-attachments']>[0]>) {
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
      const { data, error } = await client.extras['image-attachments'](toValue(params)).put(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.extras)['image-attachments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.extras)['image-attachments']>[0]>) {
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
      const { data, error } = await client.extras['image-attachments'](toValue(params)).delete(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.extras)['image-attachments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.extras)['image-attachments']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.extras)['image-attachments']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.extras)['image-attachments']>['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.extras)['image-attachments']>[0]>) {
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
      const { data, error } = await client.extras['image-attachments'](toValue(params)).patch(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.extras)['image-attachments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.extras)['image-attachments']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.extras)['image-attachments']>['patch']>[0]
            options?: Parameters<
              ReturnType<(typeof client.extras)['image-attachments']>['patch']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getExtrasObjectChangesIndexQueryOptions(
  options?: Parameters<(typeof client.extras)['object-changes']['get']>[0],
) {
  return {
    queryKey: getExtrasObjectChangesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.extras['object-changes'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.extras)['object-changes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.extras)['object-changes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getExtrasObjectChangesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.extras)['object-changes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getExtrasObjectChangesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.extras['object-changes'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getExtrasObjectChangesIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.extras)['object-changes']>[0]>,
) {
  return ['extras', '/extras/object-changes/{id}/', toValue(params)] as const
}

export function getExtrasObjectChangesIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.extras)['object-changes']>[0]>,
  options?: Parameters<ReturnType<(typeof client.extras)['object-changes']>['get']>[0],
) {
  return {
    queryKey: computed(() => getExtrasObjectChangesIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.extras['object-changes'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.extras)['object-changes']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.extras)['object-changes']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.extras)['object-changes']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getExtrasObjectChangesIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getExtrasObjectChangesIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.extras['object-changes'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getExtrasReportsIndexQueryKey() {
  return ['extras', '/extras/reports/'] as const
}

export function getExtrasReportsIndexQueryOptions(
  options?: Parameters<typeof client.extras.reports.get>[0],
) {
  return {
    queryKey: getExtrasReportsIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.extras.reports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useExtrasReportsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.extras.reports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.extras.reports.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.extras.reports.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.extras.reports.get>>, { error: null }>['data'],
          ReturnType<typeof getExtrasReportsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.extras.reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getExtrasReportsIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.extras.reports.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getExtrasReportsIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.extras.reports>[0]>,
) {
  return ['extras', '/extras/reports/{id}/', toValue(params)] as const
}

export function getExtrasReportsIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.extras.reports>[0]>,
  options?: Parameters<ReturnType<typeof client.extras.reports>['get']>[0],
) {
  return {
    queryKey: computed(() => getExtrasReportsIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.extras
        .reports(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.extras.reports>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.extras.reports>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.extras.reports>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getExtrasReportsIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getExtrasReportsIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.extras
          .reports(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.extras.reports>[0]>) {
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
      const { data, error } = await client.extras.reports(toValue(params)).run.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.extras.reports>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getExtrasScriptsIndexQueryOptions(
  options?: Parameters<typeof client.extras.scripts.get>[0],
) {
  return {
    queryKey: getExtrasScriptsIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.extras.scripts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useExtrasScriptsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.extras.scripts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.extras.scripts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.extras.scripts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.extras.scripts.get>>, { error: null }>['data'],
          ReturnType<typeof getExtrasScriptsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.extras.scripts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getExtrasScriptsIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.extras.scripts.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getExtrasScriptsIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.extras.scripts>[0]>,
) {
  return ['extras', '/extras/scripts/{id}/', toValue(params)] as const
}

export function getExtrasScriptsIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.extras.scripts>[0]>,
  options?: Parameters<ReturnType<typeof client.extras.scripts>['get']>[0],
) {
  return {
    queryKey: computed(() => getExtrasScriptsIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.extras
        .scripts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.extras.scripts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.extras.scripts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.extras.scripts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getExtrasScriptsIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getExtrasScriptsIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.extras
          .scripts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getExtrasTagsIndexQueryKey(options?: Parameters<typeof client.extras.tags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['extras', '/extras/tags/', keyArgs] as const
}

export function getExtrasTagsIndexQueryOptions(
  options?: Parameters<typeof client.extras.tags.get>[0],
) {
  return {
    queryKey: getExtrasTagsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.extras.tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useExtrasTagsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.extras.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.extras.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.extras.tags.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.extras.tags.get>>, { error: null }>['data'],
          ReturnType<typeof getExtrasTagsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.extras.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getExtrasTagsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.extras.tags.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.extras.tags.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.extras.tags.post>[0]
            options?: Parameters<typeof client.extras.tags.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getExtrasTagsIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.extras.tags>[0]>,
) {
  return ['extras', '/extras/tags/{id}/', toValue(params)] as const
}

export function getExtrasTagsIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.extras.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.extras.tags>['get']>[0],
) {
  return {
    queryKey: computed(() => getExtrasTagsIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.extras
        .tags(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.extras.tags>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.extras.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.extras.tags>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getExtrasTagsIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.extras.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getExtrasTagsIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.extras
          .tags(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.extras.tags>[0]>) {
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
      const { data, error } = await client.extras.tags(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.extras.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.extras.tags>[0]>) {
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
      const { data, error } = await client.extras.tags(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.extras.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.extras.tags>[0]>) {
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
      const { data, error } = await client.extras.tags(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.extras.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getIpamAggregatesIndexQueryOptions(
  options?: Parameters<typeof client.ipam.aggregates.get>[0],
) {
  return {
    queryKey: getIpamAggregatesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ipam.aggregates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIpamAggregatesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.ipam.aggregates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.aggregates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ipam.aggregates.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ipam.aggregates.get>>, { error: null }>['data'],
          ReturnType<typeof getIpamAggregatesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ipam.aggregates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIpamAggregatesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ipam.aggregates.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ipam.aggregates.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ipam.aggregates.post>[0]
            options?: Parameters<typeof client.ipam.aggregates.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.aggregates>[0]>,
) {
  return ['ipam', '/ipam/aggregates/{id}/', toValue(params)] as const
}

export function getIpamAggregatesIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.aggregates>[0]>,
  options?: Parameters<ReturnType<typeof client.ipam.aggregates>['get']>[0],
) {
  return {
    queryKey: computed(() => getIpamAggregatesIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ipam
        .aggregates(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.aggregates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ipam.aggregates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ipam.aggregates>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIpamAggregatesIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getIpamAggregatesIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ipam
          .aggregates(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ipam.aggregates>[0]>) {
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
      const { data, error } = await client.ipam.aggregates(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.aggregates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ipam.aggregates>[0]>) {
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
      const { data, error } = await client.ipam.aggregates(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.aggregates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ipam.aggregates>[0]>) {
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
      const { data, error } = await client.ipam.aggregates(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.aggregates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getIpamIpAddressesIndexQueryOptions(
  options?: Parameters<(typeof client.ipam)['ip-addresses']['get']>[0],
) {
  return {
    queryKey: getIpamIpAddressesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ipam['ip-addresses'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ipam)['ip-addresses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.ipam)['ip-addresses']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIpamIpAddressesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.ipam)['ip-addresses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIpamIpAddressesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ipam['ip-addresses'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ipam)['ip-addresses']>[0]>,
) {
  return ['ipam', '/ipam/ip-addresses/{id}/', toValue(params)] as const
}

export function getIpamIpAddressesIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.ipam)['ip-addresses']>[0]>,
  options?: Parameters<ReturnType<(typeof client.ipam)['ip-addresses']>['get']>[0],
) {
  return {
    queryKey: computed(() => getIpamIpAddressesIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ipam['ip-addresses'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ipam)['ip-addresses']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.ipam)['ip-addresses']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.ipam)['ip-addresses']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIpamIpAddressesIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getIpamIpAddressesIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ipam['ip-addresses'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.ipam)['ip-addresses']>[0]>) {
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
      const { data, error } = await client.ipam['ip-addresses'](toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ipam)['ip-addresses']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.ipam)['ip-addresses']>[0]>) {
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
      const { data, error } = await client.ipam['ip-addresses'](toValue(params)).delete(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ipam)['ip-addresses']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.ipam)['ip-addresses']>[0]>) {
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
      const { data, error } = await client.ipam['ip-addresses'](toValue(params)).patch(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ipam)['ip-addresses']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getIpamPrefixesIndexQueryOptions(
  options?: Parameters<typeof client.ipam.prefixes.get>[0],
) {
  return {
    queryKey: getIpamPrefixesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ipam.prefixes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIpamPrefixesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.ipam.prefixes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.prefixes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ipam.prefixes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ipam.prefixes.get>>, { error: null }>['data'],
          ReturnType<typeof getIpamPrefixesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ipam.prefixes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIpamPrefixesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ipam.prefixes.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ipam.prefixes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ipam.prefixes.post>[0]
            options?: Parameters<typeof client.ipam.prefixes.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getIpamPrefixesIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.prefixes>[0]>,
) {
  return ['ipam', '/ipam/prefixes/{id}/', toValue(params)] as const
}

export function getIpamPrefixesIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.prefixes>[0]>,
  options?: Parameters<ReturnType<typeof client.ipam.prefixes>['get']>[0],
) {
  return {
    queryKey: computed(() => getIpamPrefixesIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ipam
        .prefixes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.prefixes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIpamPrefixesIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getIpamPrefixesIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ipam
          .prefixes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ipam.prefixes>[0]>) {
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
      const { data, error } = await client.ipam.prefixes(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.prefixes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ipam.prefixes>[0]>) {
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
      const { data, error } = await client.ipam.prefixes(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.prefixes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ipam.prefixes>[0]>) {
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
      const { data, error } = await client.ipam.prefixes(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.prefixes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.prefixes>[0]>,
) {
  return ['ipam', '/ipam/prefixes/{id}/available-ips/', toValue(params)] as const
}

export function getIpamPrefixesIdAvailableIpsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.prefixes>[0]>,
  options?: Parameters<ReturnType<typeof client.ipam.prefixes>['available-ips']['get']>[0],
) {
  return {
    queryKey: computed(() => getIpamPrefixesIdAvailableIpsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ipam
        .prefixes(toValue(params))
        ['available-ips'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.prefixes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['available-ips']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['available-ips']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIpamPrefixesIdAvailableIpsIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getIpamPrefixesIdAvailableIpsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ipam
          .prefixes(toValue(params))
          ['available-ips'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ipam.prefixes>[0]>) {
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
        .prefixes(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.prefixes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['available-ips']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.ipam.prefixes>['available-ips']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.ipam.prefixes>['available-ips']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.prefixes>[0]>,
) {
  return ['ipam', '/ipam/prefixes/{id}/available-prefixes/', toValue(params)] as const
}

export function getIpamPrefixesIdAvailablePrefixesIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.prefixes>[0]>,
  options?: Parameters<ReturnType<typeof client.ipam.prefixes>['available-prefixes']['get']>[0],
) {
  return {
    queryKey: computed(() => getIpamPrefixesIdAvailablePrefixesIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ipam
        .prefixes(toValue(params))
        ['available-prefixes'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.prefixes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.ipam.prefixes>['available-prefixes']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.ipam.prefixes>['available-prefixes']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getIpamPrefixesIdAvailablePrefixesIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getIpamPrefixesIdAvailablePrefixesIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ipam
          .prefixes(toValue(params))
          ['available-prefixes'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ipam.prefixes>[0]>) {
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
        .prefixes(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.prefixes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.ipam.prefixes>['available-prefixes']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.ipam.prefixes>['available-prefixes']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.ipam.prefixes>['available-prefixes']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getIpamRirsIndexQueryOptions(options?: Parameters<typeof client.ipam.rirs.get>[0]) {
  return {
    queryKey: getIpamRirsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ipam.rirs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIpamRirsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.ipam.rirs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.rirs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ipam.rirs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ipam.rirs.get>>, { error: null }>['data'],
          ReturnType<typeof getIpamRirsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ipam.rirs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIpamRirsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ipam.rirs.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ipam.rirs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ipam.rirs.post>[0]
            options?: Parameters<typeof client.ipam.rirs.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getIpamRirsIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.rirs>[0]>,
) {
  return ['ipam', '/ipam/rirs/{id}/', toValue(params)] as const
}

export function getIpamRirsIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.rirs>[0]>,
  options?: Parameters<ReturnType<typeof client.ipam.rirs>['get']>[0],
) {
  return {
    queryKey: computed(() => getIpamRirsIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ipam
        .rirs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIpamRirsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ipam.rirs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipam.rirs>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.rirs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ipam.rirs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ipam.rirs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIpamRirsIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ipam.rirs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getIpamRirsIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ipam
          .rirs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutIpamRirsIdIndexMutationKey() {
  return ['ipam', '/ipam/rirs/{id}/', 'PUT'] as const
}

export function getPutIpamRirsIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipam.rirs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.ipam.rirs>[0]>) {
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
      const { data, error } = await client.ipam.rirs(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIpamRirsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipam.rirs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.rirs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ipam.rirs>[0]>) {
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
      const { data, error } = await client.ipam.rirs(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.rirs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ipam.rirs>[0]>) {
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
      const { data, error } = await client.ipam.rirs(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.rirs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getIpamRolesIndexQueryOptions(
  options?: Parameters<typeof client.ipam.roles.get>[0],
) {
  return {
    queryKey: getIpamRolesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ipam.roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIpamRolesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.ipam.roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ipam.roles.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ipam.roles.get>>, { error: null }>['data'],
          ReturnType<typeof getIpamRolesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ipam.roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIpamRolesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ipam.roles.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ipam.roles.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ipam.roles.post>[0]
            options?: Parameters<typeof client.ipam.roles.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getIpamRolesIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.roles>[0]>,
) {
  return ['ipam', '/ipam/roles/{id}/', toValue(params)] as const
}

export function getIpamRolesIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.roles>[0]>,
  options?: Parameters<ReturnType<typeof client.ipam.roles>['get']>[0],
) {
  return {
    queryKey: computed(() => getIpamRolesIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ipam
        .roles(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIpamRolesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ipam.roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipam.roles>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.roles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ipam.roles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ipam.roles>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIpamRolesIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ipam.roles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getIpamRolesIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ipam
          .roles(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutIpamRolesIdIndexMutationKey() {
  return ['ipam', '/ipam/roles/{id}/', 'PUT'] as const
}

export function getPutIpamRolesIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipam.roles>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.ipam.roles>[0]>) {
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
      const { data, error } = await client.ipam.roles(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIpamRolesIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipam.roles>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.roles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ipam.roles>[0]>) {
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
      const { data, error } = await client.ipam.roles(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.roles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ipam.roles>[0]>) {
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
      const { data, error } = await client.ipam.roles(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.roles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getIpamServicesIndexQueryOptions(
  options?: Parameters<typeof client.ipam.services.get>[0],
) {
  return {
    queryKey: getIpamServicesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ipam.services.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIpamServicesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.ipam.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.services.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ipam.services.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ipam.services.get>>, { error: null }>['data'],
          ReturnType<typeof getIpamServicesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ipam.services.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIpamServicesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ipam.services.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ipam.services.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ipam.services.post>[0]
            options?: Parameters<typeof client.ipam.services.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getIpamServicesIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.services>[0]>,
) {
  return ['ipam', '/ipam/services/{id}/', toValue(params)] as const
}

export function getIpamServicesIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.services>[0]>,
  options?: Parameters<ReturnType<typeof client.ipam.services>['get']>[0],
) {
  return {
    queryKey: computed(() => getIpamServicesIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ipam
        .services(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.services>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ipam.services>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ipam.services>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIpamServicesIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getIpamServicesIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ipam
          .services(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ipam.services>[0]>) {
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
      const { data, error } = await client.ipam.services(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ipam.services>[0]>) {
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
      const { data, error } = await client.ipam.services(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ipam.services>[0]>) {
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
      const { data, error } = await client.ipam.services(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getIpamVlanGroupsIndexQueryOptions(
  options?: Parameters<(typeof client.ipam)['vlan-groups']['get']>[0],
) {
  return {
    queryKey: getIpamVlanGroupsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ipam['vlan-groups'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ipam)['vlan-groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.ipam)['vlan-groups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIpamVlanGroupsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.ipam)['vlan-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIpamVlanGroupsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ipam['vlan-groups'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ipam)['vlan-groups']>[0]>,
) {
  return ['ipam', '/ipam/vlan-groups/{id}/', toValue(params)] as const
}

export function getIpamVlanGroupsIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.ipam)['vlan-groups']>[0]>,
  options?: Parameters<ReturnType<(typeof client.ipam)['vlan-groups']>['get']>[0],
) {
  return {
    queryKey: computed(() => getIpamVlanGroupsIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ipam['vlan-groups'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ipam)['vlan-groups']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.ipam)['vlan-groups']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.ipam)['vlan-groups']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIpamVlanGroupsIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getIpamVlanGroupsIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ipam['vlan-groups'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.ipam)['vlan-groups']>[0]>) {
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
      const { data, error } = await client.ipam['vlan-groups'](toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ipam)['vlan-groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.ipam)['vlan-groups']>[0]>) {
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
      const { data, error } = await client.ipam['vlan-groups'](toValue(params)).delete(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ipam)['vlan-groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.ipam)['vlan-groups']>[0]>) {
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
      const { data, error } = await client.ipam['vlan-groups'](toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ipam)['vlan-groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getIpamVlansIndexQueryOptions(
  options?: Parameters<typeof client.ipam.vlans.get>[0],
) {
  return {
    queryKey: getIpamVlansIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ipam.vlans.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIpamVlansIndex<
  TData = Extract<Awaited<ReturnType<typeof client.ipam.vlans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.vlans.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ipam.vlans.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ipam.vlans.get>>, { error: null }>['data'],
          ReturnType<typeof getIpamVlansIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ipam.vlans.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIpamVlansIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ipam.vlans.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ipam.vlans.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ipam.vlans.post>[0]
            options?: Parameters<typeof client.ipam.vlans.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getIpamVlansIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.vlans>[0]>,
) {
  return ['ipam', '/ipam/vlans/{id}/', toValue(params)] as const
}

export function getIpamVlansIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.vlans>[0]>,
  options?: Parameters<ReturnType<typeof client.ipam.vlans>['get']>[0],
) {
  return {
    queryKey: computed(() => getIpamVlansIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ipam
        .vlans(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIpamVlansIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ipam.vlans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipam.vlans>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.vlans>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ipam.vlans>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ipam.vlans>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIpamVlansIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ipam.vlans>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getIpamVlansIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ipam
          .vlans(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutIpamVlansIdIndexMutationKey() {
  return ['ipam', '/ipam/vlans/{id}/', 'PUT'] as const
}

export function getPutIpamVlansIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipam.vlans>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.ipam.vlans>[0]>) {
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
      const { data, error } = await client.ipam.vlans(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIpamVlansIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipam.vlans>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.vlans>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ipam.vlans>[0]>) {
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
      const { data, error } = await client.ipam.vlans(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.vlans>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ipam.vlans>[0]>) {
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
      const { data, error } = await client.ipam.vlans(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.vlans>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getIpamVrfsIndexQueryOptions(options?: Parameters<typeof client.ipam.vrfs.get>[0]) {
  return {
    queryKey: getIpamVrfsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ipam.vrfs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIpamVrfsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.ipam.vrfs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.vrfs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ipam.vrfs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ipam.vrfs.get>>, { error: null }>['data'],
          ReturnType<typeof getIpamVrfsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ipam.vrfs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIpamVrfsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ipam.vrfs.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ipam.vrfs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ipam.vrfs.post>[0]
            options?: Parameters<typeof client.ipam.vrfs.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getIpamVrfsIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.vrfs>[0]>,
) {
  return ['ipam', '/ipam/vrfs/{id}/', toValue(params)] as const
}

export function getIpamVrfsIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.vrfs>[0]>,
  options?: Parameters<ReturnType<typeof client.ipam.vrfs>['get']>[0],
) {
  return {
    queryKey: computed(() => getIpamVrfsIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ipam
        .vrfs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIpamVrfsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ipam.vrfs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipam.vrfs>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.vrfs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ipam.vrfs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ipam.vrfs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIpamVrfsIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ipam.vrfs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getIpamVrfsIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ipam
          .vrfs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutIpamVrfsIdIndexMutationKey() {
  return ['ipam', '/ipam/vrfs/{id}/', 'PUT'] as const
}

export function getPutIpamVrfsIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipam.vrfs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.ipam.vrfs>[0]>) {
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
      const { data, error } = await client.ipam.vrfs(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIpamVrfsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipam.vrfs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.vrfs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ipam.vrfs>[0]>) {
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
      const { data, error } = await client.ipam.vrfs(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.vrfs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ipam.vrfs>[0]>) {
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
      const { data, error } = await client.ipam.vrfs(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ipam.vrfs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getSecretsGenerateRsaKeyPairIndexQueryOptions(
  options?: Parameters<(typeof client.secrets)['generate-rsa-key-pair']['get']>[0],
) {
  return {
    queryKey: getSecretsGenerateRsaKeyPairIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.secrets['generate-rsa-key-pair'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.secrets)['generate-rsa-key-pair']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.secrets)['generate-rsa-key-pair']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSecretsGenerateRsaKeyPairIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getSecretsGenerateRsaKeyPairIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.secrets['generate-rsa-key-pair'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getSecretsSecretRolesIndexQueryOptions(
  options?: Parameters<(typeof client.secrets)['secret-roles']['get']>[0],
) {
  return {
    queryKey: getSecretsSecretRolesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.secrets['secret-roles'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.secrets)['secret-roles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.secrets)['secret-roles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSecretsSecretRolesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.secrets)['secret-roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSecretsSecretRolesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.secrets['secret-roles'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.secrets)['secret-roles']>[0]>,
) {
  return ['secrets', '/secrets/secret-roles/{id}/', toValue(params)] as const
}

export function getSecretsSecretRolesIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.secrets)['secret-roles']>[0]>,
  options?: Parameters<ReturnType<(typeof client.secrets)['secret-roles']>['get']>[0],
) {
  return {
    queryKey: computed(() => getSecretsSecretRolesIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.secrets['secret-roles'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.secrets)['secret-roles']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.secrets)['secret-roles']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.secrets)['secret-roles']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSecretsSecretRolesIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSecretsSecretRolesIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.secrets['secret-roles'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.secrets)['secret-roles']>[0]>) {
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
      const { data, error } = await client.secrets['secret-roles'](toValue(params)).put(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.secrets)['secret-roles']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.secrets)['secret-roles']>[0]>) {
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
      const { data, error } = await client.secrets['secret-roles'](toValue(params)).delete(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.secrets)['secret-roles']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.secrets)['secret-roles']>[0]>) {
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
      const { data, error } = await client.secrets['secret-roles'](toValue(params)).patch(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.secrets)['secret-roles']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getSecretsSecretsIndexQueryOptions(
  options?: Parameters<typeof client.secrets.secrets.get>[0],
) {
  return {
    queryKey: getSecretsSecretsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.secrets.secrets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSecretsSecretsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.secrets.secrets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.secrets.secrets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.secrets.secrets.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.secrets.secrets.get>>, { error: null }>['data'],
          ReturnType<typeof getSecretsSecretsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.secrets.secrets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSecretsSecretsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.secrets.secrets.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.secrets.secrets.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.secrets.secrets.post>[0]
            options?: Parameters<typeof client.secrets.secrets.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.secrets.secrets>[0]>,
) {
  return ['secrets', '/secrets/secrets/{id}/', toValue(params)] as const
}

export function getSecretsSecretsIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.secrets.secrets>[0]>,
  options?: Parameters<ReturnType<typeof client.secrets.secrets>['get']>[0],
) {
  return {
    queryKey: computed(() => getSecretsSecretsIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.secrets
        .secrets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.secrets.secrets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.secrets.secrets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.secrets.secrets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSecretsSecretsIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSecretsSecretsIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.secrets
          .secrets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.secrets.secrets>[0]>) {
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
      const { data, error } = await client.secrets.secrets(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.secrets.secrets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.secrets.secrets>[0]>) {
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
      const { data, error } = await client.secrets.secrets(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.secrets.secrets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.secrets.secrets>[0]>) {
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
      const { data, error } = await client.secrets.secrets(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.secrets.secrets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getTenancyTenantGroupsIndexQueryOptions(
  options?: Parameters<(typeof client.tenancy)['tenant-groups']['get']>[0],
) {
  return {
    queryKey: getTenancyTenantGroupsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tenancy['tenant-groups'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tenancy)['tenant-groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.tenancy)['tenant-groups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTenancyTenantGroupsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.tenancy)['tenant-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTenancyTenantGroupsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tenancy['tenant-groups'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.tenancy)['tenant-groups']>[0]>,
) {
  return ['tenancy', '/tenancy/tenant-groups/{id}/', toValue(params)] as const
}

export function getTenancyTenantGroupsIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.tenancy)['tenant-groups']>[0]>,
  options?: Parameters<ReturnType<(typeof client.tenancy)['tenant-groups']>['get']>[0],
) {
  return {
    queryKey: computed(() => getTenancyTenantGroupsIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tenancy['tenant-groups'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.tenancy)['tenant-groups']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.tenancy)['tenant-groups']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.tenancy)['tenant-groups']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTenancyTenantGroupsIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTenancyTenantGroupsIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tenancy['tenant-groups'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.tenancy)['tenant-groups']>[0]>) {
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
      const { data, error } = await client.tenancy['tenant-groups'](toValue(params)).put(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.tenancy)['tenant-groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.tenancy)['tenant-groups']>[0]>) {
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
      const { data, error } = await client.tenancy['tenant-groups'](toValue(params)).delete(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.tenancy)['tenant-groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.tenancy)['tenant-groups']>[0]>) {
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
      const { data, error } = await client.tenancy['tenant-groups'](toValue(params)).patch(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.tenancy)['tenant-groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getTenancyTenantsIndexQueryOptions(
  options?: Parameters<typeof client.tenancy.tenants.get>[0],
) {
  return {
    queryKey: getTenancyTenantsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tenancy.tenants.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTenancyTenantsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.tenancy.tenants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tenancy.tenants.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.tenancy.tenants.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.tenancy.tenants.get>>, { error: null }>['data'],
          ReturnType<typeof getTenancyTenantsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tenancy.tenants.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTenancyTenantsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tenancy.tenants.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tenancy.tenants.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tenancy.tenants.post>[0]
            options?: Parameters<typeof client.tenancy.tenants.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tenancy.tenants>[0]>,
) {
  return ['tenancy', '/tenancy/tenants/{id}/', toValue(params)] as const
}

export function getTenancyTenantsIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tenancy.tenants>[0]>,
  options?: Parameters<ReturnType<typeof client.tenancy.tenants>['get']>[0],
) {
  return {
    queryKey: computed(() => getTenancyTenantsIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tenancy
        .tenants(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tenancy.tenants>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tenancy.tenants>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tenancy.tenants>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTenancyTenantsIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTenancyTenantsIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tenancy
          .tenants(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tenancy.tenants>[0]>) {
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
      const { data, error } = await client.tenancy.tenants(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tenancy.tenants>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tenancy.tenants>[0]>) {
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
      const { data, error } = await client.tenancy.tenants(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tenancy.tenants>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tenancy.tenants>[0]>) {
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
      const { data, error } = await client.tenancy.tenants(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tenancy.tenants>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getVirtualizationClusterGroupsIndexQueryOptions(
  options?: Parameters<(typeof client.virtualization)['cluster-groups']['get']>[0],
) {
  return {
    queryKey: getVirtualizationClusterGroupsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.virtualization['cluster-groups'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.virtualization)['cluster-groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.virtualization)['cluster-groups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVirtualizationClusterGroupsIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getVirtualizationClusterGroupsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.virtualization['cluster-groups'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.virtualization)['cluster-groups']>[0]>,
) {
  return ['virtualization', '/virtualization/cluster-groups/{id}/', toValue(params)] as const
}

export function getVirtualizationClusterGroupsIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.virtualization)['cluster-groups']>[0]>,
  options?: Parameters<ReturnType<(typeof client.virtualization)['cluster-groups']>['get']>[0],
) {
  return {
    queryKey: computed(() => getVirtualizationClusterGroupsIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.virtualization['cluster-groups'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.virtualization)['cluster-groups']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.virtualization)['cluster-groups']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.virtualization)['cluster-groups']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getVirtualizationClusterGroupsIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getVirtualizationClusterGroupsIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.virtualization['cluster-groups'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.virtualization)['cluster-groups']>[0]>) {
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
      const { data, error } = await client.virtualization['cluster-groups'](toValue(params)).put(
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
  params: MaybeRefOrGetter<Parameters<(typeof client.virtualization)['cluster-groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.virtualization)['cluster-groups']>['put']>
            >,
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.virtualization)['cluster-groups']>[0]>) {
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
      const { data, error } = await client.virtualization['cluster-groups'](toValue(params)).delete(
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
  params: MaybeRefOrGetter<Parameters<(typeof client.virtualization)['cluster-groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.virtualization)['cluster-groups']>[0]>) {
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
      const { data, error } = await client.virtualization['cluster-groups'](toValue(params)).patch(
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
  params: MaybeRefOrGetter<Parameters<(typeof client.virtualization)['cluster-groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.virtualization)['cluster-groups']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.virtualization)['cluster-groups']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.virtualization)['cluster-groups']>['patch']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getVirtualizationClusterTypesIndexQueryOptions(
  options?: Parameters<(typeof client.virtualization)['cluster-types']['get']>[0],
) {
  return {
    queryKey: getVirtualizationClusterTypesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.virtualization['cluster-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.virtualization)['cluster-types']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.virtualization)['cluster-types']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVirtualizationClusterTypesIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getVirtualizationClusterTypesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.virtualization['cluster-types'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.virtualization)['cluster-types']>[0]>,
) {
  return ['virtualization', '/virtualization/cluster-types/{id}/', toValue(params)] as const
}

export function getVirtualizationClusterTypesIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.virtualization)['cluster-types']>[0]>,
  options?: Parameters<ReturnType<(typeof client.virtualization)['cluster-types']>['get']>[0],
) {
  return {
    queryKey: computed(() => getVirtualizationClusterTypesIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.virtualization['cluster-types'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.virtualization)['cluster-types']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.virtualization)['cluster-types']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.virtualization)['cluster-types']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVirtualizationClusterTypesIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getVirtualizationClusterTypesIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.virtualization['cluster-types'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.virtualization)['cluster-types']>[0]>) {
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
      const { data, error } = await client.virtualization['cluster-types'](toValue(params)).put(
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
  params: MaybeRefOrGetter<Parameters<(typeof client.virtualization)['cluster-types']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.virtualization)['cluster-types']>[0]>) {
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
      const { data, error } = await client.virtualization['cluster-types'](toValue(params)).delete(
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
  params: MaybeRefOrGetter<Parameters<(typeof client.virtualization)['cluster-types']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.virtualization)['cluster-types']>[0]>) {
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
      const { data, error } = await client.virtualization['cluster-types'](toValue(params)).patch(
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
  params: MaybeRefOrGetter<Parameters<(typeof client.virtualization)['cluster-types']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.virtualization)['cluster-types']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.virtualization)['cluster-types']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.virtualization)['cluster-types']>['patch']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getVirtualizationClustersIndexQueryOptions(
  options?: Parameters<typeof client.virtualization.clusters.get>[0],
) {
  return {
    queryKey: getVirtualizationClustersIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.virtualization.clusters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.virtualization.clusters.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.virtualization.clusters.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVirtualizationClustersIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getVirtualizationClustersIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.virtualization.clusters.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.virtualization.clusters>[0]>,
) {
  return ['virtualization', '/virtualization/clusters/{id}/', toValue(params)] as const
}

export function getVirtualizationClustersIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.virtualization.clusters>[0]>,
  options?: Parameters<ReturnType<typeof client.virtualization.clusters>['get']>[0],
) {
  return {
    queryKey: computed(() => getVirtualizationClustersIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.virtualization
        .clusters(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.virtualization.clusters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.virtualization.clusters>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.virtualization.clusters>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVirtualizationClustersIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getVirtualizationClustersIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.virtualization
          .clusters(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.virtualization.clusters>[0]>) {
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
      const { data, error } = await client.virtualization
        .clusters(toValue(params))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.virtualization.clusters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.virtualization.clusters>[0]>) {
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
      const { data, error } = await client.virtualization
        .clusters(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.virtualization.clusters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.virtualization.clusters>[0]>) {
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
      const { data, error } = await client.virtualization
        .clusters(toValue(params))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.virtualization.clusters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getVirtualizationInterfacesIndexQueryOptions(
  options?: Parameters<typeof client.virtualization.interfaces.get>[0],
) {
  return {
    queryKey: getVirtualizationInterfacesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.virtualization.interfaces.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.virtualization.interfaces.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.virtualization.interfaces.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVirtualizationInterfacesIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getVirtualizationInterfacesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.virtualization.interfaces.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.virtualization.interfaces>[0]>,
) {
  return ['virtualization', '/virtualization/interfaces/{id}/', toValue(params)] as const
}

export function getVirtualizationInterfacesIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.virtualization.interfaces>[0]>,
  options?: Parameters<ReturnType<typeof client.virtualization.interfaces>['get']>[0],
) {
  return {
    queryKey: computed(() => getVirtualizationInterfacesIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.virtualization
        .interfaces(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.virtualization.interfaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.virtualization.interfaces>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.virtualization.interfaces>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVirtualizationInterfacesIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getVirtualizationInterfacesIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.virtualization
          .interfaces(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.virtualization.interfaces>[0]>) {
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
      const { data, error } = await client.virtualization
        .interfaces(toValue(params))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.virtualization.interfaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.virtualization.interfaces>[0]>) {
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
      const { data, error } = await client.virtualization
        .interfaces(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.virtualization.interfaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.virtualization.interfaces>[0]>) {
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
      const { data, error } = await client.virtualization
        .interfaces(toValue(params))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.virtualization.interfaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getVirtualizationVirtualMachinesIndexQueryOptions(
  options?: Parameters<(typeof client.virtualization)['virtual-machines']['get']>[0],
) {
  return {
    queryKey: getVirtualizationVirtualMachinesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.virtualization['virtual-machines'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.virtualization)['virtual-machines']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.virtualization)['virtual-machines']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVirtualizationVirtualMachinesIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getVirtualizationVirtualMachinesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.virtualization['virtual-machines'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.virtualization)['virtual-machines']>[0]>,
) {
  return ['virtualization', '/virtualization/virtual-machines/{id}/', toValue(params)] as const
}

export function getVirtualizationVirtualMachinesIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.virtualization)['virtual-machines']>[0]>,
  options?: Parameters<ReturnType<(typeof client.virtualization)['virtual-machines']>['get']>[0],
) {
  return {
    queryKey: computed(() => getVirtualizationVirtualMachinesIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.virtualization['virtual-machines'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.virtualization)['virtual-machines']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.virtualization)['virtual-machines']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.virtualization)['virtual-machines']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getVirtualizationVirtualMachinesIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getVirtualizationVirtualMachinesIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.virtualization['virtual-machines'](
          toValue(params),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.virtualization)['virtual-machines']>[0]>) {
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
      const { data, error } = await client.virtualization['virtual-machines'](toValue(params)).put(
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
  params: MaybeRefOrGetter<Parameters<(typeof client.virtualization)['virtual-machines']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.virtualization)['virtual-machines']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.virtualization)['virtual-machines']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.virtualization)['virtual-machines']>['put']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.virtualization)['virtual-machines']>[0]>) {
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
      const { data, error } = await client.virtualization['virtual-machines'](
        toValue(params),
      ).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client.virtualization)['virtual-machines']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.virtualization)['virtual-machines']>[0]>) {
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
      const { data, error } = await client.virtualization['virtual-machines'](
        toValue(params),
      ).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client.virtualization)['virtual-machines']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
