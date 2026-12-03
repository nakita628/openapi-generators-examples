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

export function usePostBulkMd5<
  TError = Exclude<Awaited<ReturnType<typeof client.bulk.md5.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.bulk.md5.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.bulk.md5.post>[0]
            options?: Parameters<typeof client.bulk.md5.post>[1]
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
  const mutationDefaults = getPostBulkMd5MutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostBulkSha1<
  TError = Exclude<Awaited<ReturnType<typeof client.bulk.sha1.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.bulk.sha1.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.bulk.sha1.post>[0]
            options?: Parameters<typeof client.bulk.sha1.post>[1]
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
  const mutationDefaults = getPostBulkSha1MutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getChildrenSha1CountCursorQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.children>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.children>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.children>>>[0]>,
) {
  return [
    'children',
    '/children/{sha1}/{count}/{cursor}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getChildrenSha1CountCursorQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.children>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.children>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.children>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.children>>>['get']>[0],
) {
  return {
    queryKey: computed(() => getChildrenSha1CountCursorQueryKey(params, params2, params3)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .children(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useChildrenSha1CountCursor<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.children>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.children>>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.children>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.children>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.children>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.children>>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.children>>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChildrenSha1CountCursorQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.children>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getChildrenSha1CountCursorQueryKey(params, params2, params3)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .children(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInfoQueryKey() {
  return ['info', '/info'] as const
}

export function getInfoQueryOptions(options?: Parameters<typeof client.info.get>[0]) {
  return {
    queryKey: getInfoQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInfo<
  TData = Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
          ReturnType<typeof getInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInfoQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.info.get({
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

export function getLookupMd5Md5QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.lookup.md5>[0]>,
) {
  return ['lookup', '/lookup/md5/{md5}', toValue(params)] as const
}

export function getLookupMd5Md5QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lookup.md5>[0]>,
  options?: Parameters<ReturnType<typeof client.lookup.md5>['get']>[0],
) {
  return {
    queryKey: computed(() => getLookupMd5Md5QueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lookup
        .md5(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLookupMd5Md5<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.md5>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lookup.md5>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.lookup.md5>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lookup.md5>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lookup.md5>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLookupMd5Md5QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.md5>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLookupMd5Md5QueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lookup
          .md5(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLookupSha1Sha1QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.lookup.sha1>[0]>,
) {
  return ['lookup', '/lookup/sha1/{sha1}', toValue(params)] as const
}

export function getLookupSha1Sha1QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lookup.sha1>[0]>,
  options?: Parameters<ReturnType<typeof client.lookup.sha1>['get']>[0],
) {
  return {
    queryKey: computed(() => getLookupSha1Sha1QueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lookup
        .sha1(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLookupSha1Sha1<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.sha1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.sha1>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.lookup.sha1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lookup.sha1>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lookup.sha1>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLookupSha1Sha1QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.sha1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLookupSha1Sha1QueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lookup
          .sha1(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLookupSha256Sha256QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.lookup.sha256>[0]>,
) {
  return ['lookup', '/lookup/sha256/{sha256}', toValue(params)] as const
}

export function getLookupSha256Sha256QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lookup.sha256>[0]>,
  options?: Parameters<ReturnType<typeof client.lookup.sha256>['get']>[0],
) {
  return {
    queryKey: computed(() => getLookupSha256Sha256QueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lookup
        .sha256(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLookupSha256Sha256<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.sha256>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.sha256>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.lookup.sha256>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lookup.sha256>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lookup.sha256>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLookupSha256Sha256QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.sha256>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLookupSha256Sha256QueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lookup
          .sha256(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getParentsSha1CountCursorQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.parents>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.parents>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.parents>>>[0]>,
) {
  return [
    'parents',
    '/parents/{sha1}/{count}/{cursor}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getParentsSha1CountCursorQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.parents>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.parents>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.parents>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.parents>>>['get']>[0],
) {
  return {
    queryKey: computed(() => getParentsSha1CountCursorQueryKey(params, params2, params3)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .parents(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useParentsSha1CountCursor<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.parents>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.parents>>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.parents>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.parents>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.parents>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.parents>>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.parents>>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getParentsSha1CountCursorQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.parents>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getParentsSha1CountCursorQueryKey(params, params2, params3)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .parents(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSessionCreateNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.session.create>[0]>,
) {
  return ['session', '/session/create/{name}', toValue(params)] as const
}

export function getSessionCreateNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.session.create>[0]>,
  options?: Parameters<ReturnType<typeof client.session.create>['get']>[0],
) {
  return {
    queryKey: computed(() => getSessionCreateNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.session
        .create(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSessionCreateName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.session.create>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.session.create>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.session.create>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.session.create>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.session.create>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSessionCreateNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.session.create>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSessionCreateNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.session
          .create(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSessionGetNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.session.get>[0]>,
) {
  return ['session', '/session/get/{name}', toValue(params)] as const
}

export function getSessionGetNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.session.get>[0]>,
  options?: Parameters<ReturnType<typeof client.session.get>['get']>[0],
) {
  return {
    queryKey: computed(() => getSessionGetNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.session
        .get(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSessionGetName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.session.get>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.session.get>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.session.get>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.session.get>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.session.get>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSessionGetNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.session.get>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSessionGetNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.session
          .get(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatsTopQueryKey() {
  return ['stats', '/stats/top'] as const
}

export function getStatsTopQueryOptions(options?: Parameters<typeof client.stats.top.get>[0]) {
  return {
    queryKey: getStatsTopQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.top.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStatsTop<
  TData = Extract<Awaited<ReturnType<typeof client.stats.top.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.top.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.stats.top.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.stats.top.get>>, { error: null }>['data'],
          ReturnType<typeof getStatsTopQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.top.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatsTopQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.top.get({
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
