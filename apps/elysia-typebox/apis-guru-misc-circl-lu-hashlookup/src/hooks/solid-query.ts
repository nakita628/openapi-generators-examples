import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getBulkKey() {
  return ['bulk'] as const
}

export function getChildrenKey() {
  return ['children'] as const
}

export function getInfoKey() {
  return ['info'] as const
}

export function getLookupKey() {
  return ['lookup'] as const
}

export function getParentsKey() {
  return ['parents'] as const
}

export function getSessionKey() {
  return ['session'] as const
}

export function getStatsKey() {
  return ['stats'] as const
}

export function getPostBulkMd5MutationKey() {
  return ['bulk', '/bulk/md5', 'POST'] as const
}

export function getPostBulkMd5MutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bulk.md5.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.bulk.md5.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.bulk.md5.post>[0]
      options?: Parameters<typeof client.bulk.md5.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBulkMd5MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bulk.md5.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBulkMd5<
  TError = Exclude<Awaited<ReturnType<typeof client.bulk.md5.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.bulk.md5.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.bulk.md5.post>[0]
            options?: Parameters<typeof client.bulk.md5.post>[1]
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
    const mutationDefaults = getPostBulkMd5MutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostBulkSha1MutationKey() {
  return ['bulk', '/bulk/sha1', 'POST'] as const
}

export function getPostBulkSha1MutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bulk.sha1.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.bulk.sha1.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.bulk.sha1.post>[0]
      options?: Parameters<typeof client.bulk.sha1.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBulkSha1MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bulk.sha1.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBulkSha1<
  TError = Exclude<Awaited<ReturnType<typeof client.bulk.sha1.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.bulk.sha1.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.bulk.sha1.post>[0]
            options?: Parameters<typeof client.bulk.sha1.post>[1]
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
    const mutationDefaults = getPostBulkSha1MutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getChildrenSha1CountCursorQueryKey(
  params: Parameters<typeof client.children>[0],
  params2: Parameters<ReturnType<typeof client.children>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.children>>>[0],
) {
  return ['children', '/children/{sha1}/{count}/{cursor}', params, params2, params3] as const
}

export function getChildrenSha1CountCursorQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.children>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.children>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.children>[0],
  params2: Parameters<ReturnType<typeof client.children>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.children>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.children>>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.children>>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChildrenSha1CountCursorQueryKey>
  >({
    queryKey: getChildrenSha1CountCursorQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .children(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createChildrenSha1CountCursor<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.children>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.children>>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.children>[0],
  params2: () => Parameters<ReturnType<typeof client.children>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.children>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.children>>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChildrenSha1CountCursorQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.children>>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getChildrenSha1CountCursorQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getInfoQueryKey() {
  return ['info', '/info'] as const
}

export function getInfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.get>>['error'], null>,
>(options?: Parameters<typeof client.info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInfoQueryKey>
  >({
    queryKey: getInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createInfo<
  TData = Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getLookupMd5Md5QueryKey(params: Parameters<typeof client.lookup.md5>[0]) {
  return ['lookup', '/lookup/md5/{md5}', params] as const
}

export function getLookupMd5Md5QueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.md5>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lookup.md5>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.lookup.md5>[0],
  options?: Parameters<ReturnType<typeof client.lookup.md5>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lookup.md5>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLookupMd5Md5QueryKey>
  >({
    queryKey: getLookupMd5Md5QueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lookup
        .md5(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLookupMd5Md5<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.md5>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lookup.md5>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.lookup.md5>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lookup.md5>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLookupMd5Md5QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.md5>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLookupMd5Md5QueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getLookupSha1Sha1QueryKey(params: Parameters<typeof client.lookup.sha1>[0]) {
  return ['lookup', '/lookup/sha1/{sha1}', params] as const
}

export function getLookupSha1Sha1QueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.sha1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.sha1>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.sha1>[0],
  options?: Parameters<ReturnType<typeof client.lookup.sha1>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lookup.sha1>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLookupSha1Sha1QueryKey>
  >({
    queryKey: getLookupSha1Sha1QueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lookup
        .sha1(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLookupSha1Sha1<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.sha1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.sha1>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.lookup.sha1>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lookup.sha1>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLookupSha1Sha1QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.sha1>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLookupSha1Sha1QueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getLookupSha256Sha256QueryKey(params: Parameters<typeof client.lookup.sha256>[0]) {
  return ['lookup', '/lookup/sha256/{sha256}', params] as const
}

export function getLookupSha256Sha256QueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.sha256>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.sha256>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.sha256>[0],
  options?: Parameters<ReturnType<typeof client.lookup.sha256>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lookup.sha256>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLookupSha256Sha256QueryKey>
  >({
    queryKey: getLookupSha256Sha256QueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lookup
        .sha256(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLookupSha256Sha256<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.sha256>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.sha256>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.lookup.sha256>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lookup.sha256>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLookupSha256Sha256QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.sha256>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLookupSha256Sha256QueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getParentsSha1CountCursorQueryKey(
  params: Parameters<typeof client.parents>[0],
  params2: Parameters<ReturnType<typeof client.parents>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.parents>>>[0],
) {
  return ['parents', '/parents/{sha1}/{count}/{cursor}', params, params2, params3] as const
}

export function getParentsSha1CountCursorQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.parents>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.parents>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.parents>[0],
  params2: Parameters<ReturnType<typeof client.parents>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.parents>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.parents>>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.parents>>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getParentsSha1CountCursorQueryKey>
  >({
    queryKey: getParentsSha1CountCursorQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .parents(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createParentsSha1CountCursor<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.parents>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.parents>>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.parents>[0],
  params2: () => Parameters<ReturnType<typeof client.parents>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.parents>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.parents>>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getParentsSha1CountCursorQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.parents>>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getParentsSha1CountCursorQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSessionCreateNameQueryKey(params: Parameters<typeof client.session.create>[0]) {
  return ['session', '/session/create/{name}', params] as const
}

export function getSessionCreateNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.session.create>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.session.create>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.session.create>[0],
  options?: Parameters<ReturnType<typeof client.session.create>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.session.create>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSessionCreateNameQueryKey>
  >({
    queryKey: getSessionCreateNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.session
        .create(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSessionCreateName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.session.create>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.session.create>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.session.create>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.session.create>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSessionCreateNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.session.create>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSessionCreateNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getSessionGetNameQueryKey(params: Parameters<typeof client.session.get>[0]) {
  return ['session', '/session/get/{name}', params] as const
}

export function getSessionGetNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.session.get>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.session.get>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.session.get>[0],
  options?: Parameters<ReturnType<typeof client.session.get>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.session.get>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSessionGetNameQueryKey>
  >({
    queryKey: getSessionGetNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.session
        .get(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSessionGetName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.session.get>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.session.get>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.session.get>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.session.get>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSessionGetNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.session.get>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSessionGetNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getStatsTopQueryKey() {
  return ['stats', '/stats/top'] as const
}

export function getStatsTopQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.stats.top.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.top.get>>['error'], null>,
>(options?: Parameters<typeof client.stats.top.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stats.top.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatsTopQueryKey>
  >({
    queryKey: getStatsTopQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.top.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStatsTop<
  TData = Extract<Awaited<ReturnType<typeof client.stats.top.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.top.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.stats.top.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getStatsTopQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.top.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStatsTopQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
