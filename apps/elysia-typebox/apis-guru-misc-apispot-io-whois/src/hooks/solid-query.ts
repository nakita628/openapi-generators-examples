import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function getBatchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.batch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.batch.get>>['error'], null>,
>(options?: Parameters<typeof client.batch.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.batch.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBatchQueryKey>
  >({
    queryKey: getBatchQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.batch.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBatch<
  TData = Extract<Awaited<ReturnType<typeof client.batch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.batch.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.batch.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBatchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.batch.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBatchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.batch.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.batch.post>[0]
            options?: Parameters<typeof client.batch.post>[1]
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
    const mutationDefaults = getPostBatchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBatchIdQueryKey(params: Parameters<typeof client.batch>[0]) {
  return ['batch', '/batch/{id}', params] as const
}

export function getBatchIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.batch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.batch>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.batch>[0],
  options?: Parameters<ReturnType<typeof client.batch>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.batch>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBatchIdQueryKey>
  >({
    queryKey: getBatchIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .batch(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBatchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.batch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.batch>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.batch>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.batch>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBatchIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.batch>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBatchIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteBatchIdMutationKey() {
  return ['batch', '/batch/{id}', 'DELETE'] as const
}

export function getDeleteBatchIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.batch>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.batch>[0]) {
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
      const { data, error } = await client.batch(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteBatchId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.batch>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.batch>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteBatchIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDbQueryKey(options: Parameters<typeof client.db.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['db', '/db', keyArgs] as const
}

export function getDbQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.db.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.db.get>>['error'], null>,
>(options: Parameters<typeof client.db.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.db.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDbQueryKey>
  >({
    queryKey: getDbQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.db.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDb<
  TData = Extract<Awaited<ReturnType<typeof client.db.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.db.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.db.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDbQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.db.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getDbQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDomainsDomainCheckQueryKey(params: Parameters<typeof client.domains>[0]) {
  return ['domains', '/domains/{domain}/check', params] as const
}

export function getDomainsDomainCheckQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains>['check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['check']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  options?: Parameters<ReturnType<typeof client.domains>['check']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domains>['check']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDomainsDomainCheckQueryKey>
  >({
    queryKey: getDomainsDomainCheckQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .domains(params)
        .check.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDomainsDomainCheck<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains>['check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['check']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.domains>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['check']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDomainsDomainCheckQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.domains>['check']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDomainsDomainCheckQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDomainsDomainRankQueryKey(params: Parameters<typeof client.domains>[0]) {
  return ['domains', '/domains/{domain}/rank', params] as const
}

export function getDomainsDomainRankQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains>['rank']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['rank']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  options?: Parameters<ReturnType<typeof client.domains>['rank']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domains>['rank']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDomainsDomainRankQueryKey>
  >({
    queryKey: getDomainsDomainRankQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .domains(params)
        .rank.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDomainsDomainRank<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains>['rank']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['rank']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.domains>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['rank']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDomainsDomainRankQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.domains>['rank']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDomainsDomainRankQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDomainsDomainWhoisQueryKey(
  params: Parameters<typeof client.domains>[0],
  options?: Parameters<ReturnType<typeof client.domains>['whois']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domains', '/domains/{domain}/whois', params, keyArgs] as const
}

export function getDomainsDomainWhoisQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains>['whois']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['whois']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  options?: Parameters<ReturnType<typeof client.domains>['whois']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domains>['whois']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDomainsDomainWhoisQueryKey>
  >({
    queryKey: getDomainsDomainWhoisQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .domains(params)
        .whois.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDomainsDomainWhois<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains>['whois']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['whois']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.domains>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['whois']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDomainsDomainWhoisQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.domains>['whois']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDomainsDomainWhoisQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
