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

export function getBatchKey() {
  return ['batch'] as const
}

export function getDbKey() {
  return ['db'] as const
}

export function getDomainsKey() {
  return ['domains'] as const
}

export function getBatchQueryKey() {
  return ['batch', '/batch'] as const
}

export function getBatchQueryOptions(options?: Parameters<typeof client.batch.get>[0]) {
  return {
    queryKey: getBatchQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.batch.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBatch<
  TData = Extract<Awaited<ReturnType<typeof client.batch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.batch.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.batch.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.batch.get>>, { error: null }>['data'],
          ReturnType<typeof getBatchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.batch.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBatchQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.batch.get({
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

export function getPostBatchMutationKey() {
  return ['batch', '/batch', 'POST'] as const
}

export function getPostBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.batch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.batch.post>[0]
      options?: Parameters<typeof client.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.batch.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.batch.post>[0]
            options?: Parameters<typeof client.batch.post>[1]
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
  const mutationDefaults = getPostBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBatchIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.batch>[0]>) {
  return ['batch', '/batch/{id}', toValue(params)] as const
}

export function getBatchIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.batch>[0]>,
  options?: Parameters<ReturnType<typeof client.batch>['get']>[0],
) {
  return {
    queryKey: computed(() => getBatchIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .batch(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBatchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.batch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.batch>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.batch>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.batch>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.batch>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBatchIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.batch>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBatchIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .batch(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteBatchIdMutationKey() {
  return ['batch', '/batch/{id}', 'DELETE'] as const
}

export function getDeleteBatchIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.batch>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.batch>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.batch>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.batch>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.batch>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBatchIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.batch(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBatchId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.batch>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.batch>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.batch>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.batch>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.batch>['delete']>[1]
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
  const mutationDefaults = getDeleteBatchIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDbQueryKey(options: Parameters<typeof client.db.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['db', '/db', keyArgs] as const
}

export function getDbQueryOptions(options: Parameters<typeof client.db.get>[0]) {
  return {
    queryKey: getDbQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.db.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDb<
  TData = Extract<Awaited<ReturnType<typeof client.db.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.db.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.db.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.db.get>>, { error: null }>['data'],
          ReturnType<typeof getDbQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.db.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDbQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.db.get({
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

export function getDomainsDomainCheckQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
) {
  return ['domains', '/domains/{domain}/check', toValue(params)] as const
}

export function getDomainsDomainCheckQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: Parameters<ReturnType<typeof client.domains>['check']['get']>[0],
) {
  return {
    queryKey: computed(() => getDomainsDomainCheckQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .domains(toValue(params))
        .check.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDomainsDomainCheck<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains>['check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['check']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['check']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['check']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDomainsDomainCheckQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.domains>['check']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDomainsDomainCheckQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .domains(toValue(params))
          .check.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDomainsDomainRankQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
) {
  return ['domains', '/domains/{domain}/rank', toValue(params)] as const
}

export function getDomainsDomainRankQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: Parameters<ReturnType<typeof client.domains>['rank']['get']>[0],
) {
  return {
    queryKey: computed(() => getDomainsDomainRankQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .domains(toValue(params))
        .rank.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDomainsDomainRank<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains>['rank']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['rank']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['rank']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['rank']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDomainsDomainRankQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.domains>['rank']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDomainsDomainRankQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .domains(toValue(params))
          .rank.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDomainsDomainWhoisQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: Parameters<ReturnType<typeof client.domains>['whois']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domains', '/domains/{domain}/whois', toValue(params), keyArgs] as const
}

export function getDomainsDomainWhoisQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: Parameters<ReturnType<typeof client.domains>['whois']['get']>[0],
) {
  return {
    queryKey: computed(() => getDomainsDomainWhoisQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .domains(toValue(params))
        .whois.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDomainsDomainWhois<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains>['whois']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['whois']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['whois']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['whois']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDomainsDomainWhoisQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.domains>['whois']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDomainsDomainWhoisQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .domains(toValue(params))
          .whois.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
