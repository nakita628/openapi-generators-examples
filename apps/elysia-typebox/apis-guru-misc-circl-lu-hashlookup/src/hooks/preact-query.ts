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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.bulk.md5.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.bulk.md5.post>[0]
          options?: Parameters<typeof client.bulk.md5.post>[1]
        },
        TOnMutateResult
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.bulk.sha1.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.bulk.sha1.post>[0]
          options?: Parameters<typeof client.bulk.sha1.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.children>[0],
  params2: Parameters<ReturnType<typeof client.children>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.children>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.children>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChildrenSha1CountCursorQueryKey>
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
      ...getChildrenSha1CountCursorQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChildrenSha1CountCursor<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.children>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChildrenSha1CountCursorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.children>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getChildrenSha1CountCursorQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useInfo<
  TData = Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInfo<
  TData = Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useLookupMd5Md5<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.md5>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lookup.md5>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.lookup.md5>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lookup.md5>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLookupMd5Md5QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.md5>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLookupMd5Md5QueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLookupMd5Md5<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.md5>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lookup.md5>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.lookup.md5>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lookup.md5>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLookupMd5Md5QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.md5>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLookupMd5Md5QueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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
  params: Parameters<typeof client.lookup.sha1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lookup.sha1>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLookupSha1Sha1QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.sha1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLookupSha1Sha1QueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLookupSha1Sha1<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lookup.sha1>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLookupSha1Sha1QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.sha1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLookupSha1Sha1QueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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
  params: Parameters<typeof client.lookup.sha256>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lookup.sha256>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLookupSha256Sha256QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.sha256>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLookupSha256Sha256QueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLookupSha256Sha256<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lookup.sha256>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLookupSha256Sha256QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.sha256>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLookupSha256Sha256QueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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
  params: Parameters<typeof client.parents>[0],
  params2: Parameters<ReturnType<typeof client.parents>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.parents>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.parents>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getParentsSha1CountCursorQueryKey>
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
      ...getParentsSha1CountCursorQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseParentsSha1CountCursor<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.parents>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getParentsSha1CountCursorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.parents>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getParentsSha1CountCursorQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.session.create>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.session.create>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSessionCreateNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.session.create>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSessionCreateNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSessionCreateName<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.session.create>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSessionCreateNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.session.create>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSessionCreateNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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
  params: Parameters<typeof client.session.get>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.session.get>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSessionGetNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.session.get>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSessionGetNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSessionGetName<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.session.get>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSessionGetNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.session.get>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSessionGetNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useStatsTop<
  TData = Extract<Awaited<ReturnType<typeof client.stats.top.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.top.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stats.top.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatsTopQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.top.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatsTopQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatsTop<
  TData = Extract<Awaited<ReturnType<typeof client.stats.top.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.top.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stats.top.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatsTopQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.top.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatsTopQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
