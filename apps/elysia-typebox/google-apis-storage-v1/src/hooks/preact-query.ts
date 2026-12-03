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

export function getBKey() {
  return ['b'] as const
}

export function getChannelsKey() {
  return ['channels'] as const
}

export function getProjectsKey() {
  return ['projects'] as const
}

export function getBQueryKey(options: Parameters<typeof client.b.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b', keyArgs] as const
}

export function getBQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.b.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.b.get>>['error'], null>,
>(options: Parameters<typeof client.b.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.b.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBQueryKey>
  >({
    queryKey: getBQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.b.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useB<
  TData = Extract<Awaited<ReturnType<typeof client.b.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.b.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.b.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.b.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getBQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseB<
  TData = Extract<Awaited<ReturnType<typeof client.b.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.b.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.b.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.b.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getBQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostBMutationKey() {
  return ['b', '/b', 'POST'] as const
}

export function getPostBMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.b.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.b.post>>, { error: null }>['data'],
    TError,
    { body: Parameters<typeof client.b.post>[0]; options: Parameters<typeof client.b.post>[1] },
    TOnMutateResult
  >({
    mutationKey: getPostBMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostB<
  TError = Exclude<Awaited<ReturnType<typeof client.b.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.b.post>>, { error: null }>['data'],
        TError,
        { body: Parameters<typeof client.b.post>[0]; options: Parameters<typeof client.b.post>[1] },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBBucketQueryKey(
  params: Parameters<typeof client.b>[0],
  options?: Parameters<ReturnType<typeof client.b>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}', params, keyArgs] as const
}

export function getBBucketQueryOptions<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client.b>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.b>[0],
  options?: Parameters<ReturnType<typeof client.b>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.b>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBBucketQueryKey>
  >({
    queryKey: getBBucketQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .b(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBBucket<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client.b>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.b>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.b>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBBucketQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBBucket<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client.b>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.b>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.b>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBBucketQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutBBucketMutationKey() {
  return ['b', '/b/{bucket}', 'PUT'] as const
}

export function getPutBBucketMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.b>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.b>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.b>['put']>[0]
      options?: Parameters<ReturnType<typeof client.b>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBBucketMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBBucket<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.b>['put']>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.b>['put']>[0]
          options?: Parameters<ReturnType<typeof client.b>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBBucketMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteBBucketMutationKey() {
  return ['b', '/b/{bucket}', 'DELETE'] as const
}

export function getDeleteBBucketMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.b>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.b>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.b>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.b>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBBucketMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBBucket<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.b>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.b>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.b>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBBucketMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchBBucketMutationKey() {
  return ['b', '/b/{bucket}', 'PATCH'] as const
}

export function getPatchBBucketMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.b>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.b>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.b>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.b>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBBucketMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBBucket<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.b>['patch']>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.b>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.b>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchBBucketMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBBucketAclQueryKey(
  params: Parameters<typeof client.b>[0],
  options?: Parameters<ReturnType<typeof client.b>['acl']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/acl', params, keyArgs] as const
}

export function getBBucketAclQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.b>['acl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['acl']['get']>>['error'], null>,
>(
  params: Parameters<typeof client.b>[0],
  options?: Parameters<ReturnType<typeof client.b>['acl']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.b>['acl']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBBucketAclQueryKey>
  >({
    queryKey: getBBucketAclQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .b(params)
        .acl.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBBucketAcl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.b>['acl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['acl']['get']>>['error'], null>,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.b>['acl']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketAclQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.b>['acl']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBBucketAclQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBBucketAcl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.b>['acl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['acl']['get']>>['error'], null>,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.b>['acl']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketAclQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.b>['acl']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBBucketAclQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostBBucketAclMutationKey() {
  return ['b', '/b/{bucket}/acl', 'POST'] as const
}

export function getPostBBucketAclMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['acl']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.b>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.b>['acl']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.b>['acl']['post']>[0]
      options?: Parameters<ReturnType<typeof client.b>['acl']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBBucketAclMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).acl.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBBucketAcl<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['acl']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.b>['acl']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.b>['acl']['post']>[0]
          options?: Parameters<ReturnType<typeof client.b>['acl']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBBucketAclMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBBucketAclEntityQueryKey(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['acl']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/acl/{entity}', params, params2, keyArgs] as const
}

export function getBBucketAclEntityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['acl']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBBucketAclEntityQueryKey>
  >({
    queryKey: getBBucketAclEntityQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .b(params)
        .acl(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBBucketAclEntity<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['acl']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketAclEntityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBBucketAclEntityQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBBucketAclEntity<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['acl']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketAclEntityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBBucketAclEntityQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutBBucketAclEntityMutationKey() {
  return ['b', '/b/{bucket}/acl/{entity}', 'PUT'] as const
}

export function getPutBBucketAclEntityMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['acl']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBBucketAclEntityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).acl(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBBucketAclEntity<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['acl']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBBucketAclEntityMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getDeleteBBucketAclEntityMutationKey() {
  return ['b', '/b/{bucket}/acl/{entity}', 'DELETE'] as const
}

export function getDeleteBBucketAclEntityMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['acl']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBBucketAclEntityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).acl(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBBucketAclEntity<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['acl']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBBucketAclEntityMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getPatchBBucketAclEntityMutationKey() {
  return ['b', '/b/{bucket}/acl/{entity}', 'PATCH'] as const
}

export function getPatchBBucketAclEntityMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['acl']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBBucketAclEntityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).acl(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBBucketAclEntity<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['acl']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['patch']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchBBucketAclEntityMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getBBucketAnywhereCachesQueryKey(
  params: Parameters<typeof client.b>[0],
  options?: Parameters<ReturnType<typeof client.b>['anywhereCaches']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/anywhereCaches', params, keyArgs] as const
}

export function getBBucketAnywhereCachesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.b>['anywhereCaches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['anywhereCaches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options?: Parameters<ReturnType<typeof client.b>['anywhereCaches']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.b>['anywhereCaches']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBBucketAnywhereCachesQueryKey>
  >({
    queryKey: getBBucketAnywhereCachesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .b(params)
        .anywhereCaches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBBucketAnywhereCaches<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.b>['anywhereCaches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['anywhereCaches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.b>['anywhereCaches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketAnywhereCachesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.b>['anywhereCaches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBBucketAnywhereCachesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBBucketAnywhereCaches<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.b>['anywhereCaches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['anywhereCaches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.b>['anywhereCaches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketAnywhereCachesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.b>['anywhereCaches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBBucketAnywhereCachesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostBBucketAnywhereCachesMutationKey() {
  return ['b', '/b/{bucket}/anywhereCaches', 'POST'] as const
}

export function getPostBBucketAnywhereCachesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['anywhereCaches']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.b>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.b>['anywhereCaches']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.b>['anywhereCaches']['post']>[0]
      options?: Parameters<ReturnType<typeof client.b>['anywhereCaches']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBBucketAnywhereCachesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).anywhereCaches.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBBucketAnywhereCaches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['anywhereCaches']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.b>['anywhereCaches']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.b>['anywhereCaches']['post']>[0]
          options?: Parameters<ReturnType<typeof client.b>['anywhereCaches']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBBucketAnywhereCachesMutationOptions<TError, TOnMutateResult>(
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

export function getBBucketAnywhereCachesAnywhereCacheIdQueryKey(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['anywhereCaches']>[0],
) {
  return ['b', '/b/{bucket}/anywhereCaches/{anywhereCacheId}', params, params2] as const
}

export function getBBucketAnywhereCachesAnywhereCacheIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['anywhereCaches']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBBucketAnywhereCachesAnywhereCacheIdQueryKey>
  >({
    queryKey: getBBucketAnywhereCachesAnywhereCacheIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .b(params)
        .anywhereCaches(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBBucketAnywhereCachesAnywhereCacheId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['anywhereCaches']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketAnywhereCachesAnywhereCacheIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBBucketAnywhereCachesAnywhereCacheIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBBucketAnywhereCachesAnywhereCacheId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['anywhereCaches']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketAnywhereCachesAnywhereCacheIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBBucketAnywhereCachesAnywhereCacheIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchBBucketAnywhereCachesAnywhereCacheIdMutationKey() {
  return ['b', '/b/{bucket}/anywhereCaches/{anywhereCacheId}', 'PATCH'] as const
}

export function getPatchBBucketAnywhereCachesAnywhereCacheIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['anywhereCaches']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBBucketAnywhereCachesAnywhereCacheIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).anywhereCaches(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBBucketAnywhereCachesAnywhereCacheId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['anywhereCaches']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['patch']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['patch']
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
  const mutationDefaults = getPatchBBucketAnywhereCachesAnywhereCacheIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBBucketAnywhereCachesAnywhereCacheIdDisableMutationKey() {
  return ['b', '/b/{bucket}/anywhereCaches/{anywhereCacheId}/disable', 'POST'] as const
}

export function getPostBBucketAnywhereCachesAnywhereCacheIdDisableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['anywhereCaches']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['disable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['disable']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['disable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBBucketAnywhereCachesAnywhereCacheIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .b(params)
        .anywhereCaches(params2)
        .disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBBucketAnywhereCachesAnywhereCacheIdDisable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['anywhereCaches']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['disable']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['disable']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['disable']['post']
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
  const mutationDefaults = getPostBBucketAnywhereCachesAnywhereCacheIdDisableMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBBucketAnywhereCachesAnywhereCacheIdPauseMutationKey() {
  return ['b', '/b/{bucket}/anywhereCaches/{anywhereCacheId}/pause', 'POST'] as const
}

export function getPostBBucketAnywhereCachesAnywhereCacheIdPauseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['pause']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['anywhereCaches']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['pause']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['pause']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['pause']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBBucketAnywhereCachesAnywhereCacheIdPauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .b(params)
        .anywhereCaches(params2)
        .pause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBBucketAnywhereCachesAnywhereCacheIdPause<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['pause']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['anywhereCaches']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['pause']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['pause']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['pause']['post']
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
  const mutationDefaults = getPostBBucketAnywhereCachesAnywhereCacheIdPauseMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBBucketAnywhereCachesAnywhereCacheIdResumeMutationKey() {
  return ['b', '/b/{bucket}/anywhereCaches/{anywhereCacheId}/resume', 'POST'] as const
}

export function getPostBBucketAnywhereCachesAnywhereCacheIdResumeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['resume']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['anywhereCaches']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['resume']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['resume']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['resume']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBBucketAnywhereCachesAnywhereCacheIdResumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .b(params)
        .anywhereCaches(params2)
        .resume.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBBucketAnywhereCachesAnywhereCacheIdResume<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['resume']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['anywhereCaches']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['resume']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['resume']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['resume']['post']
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
  const mutationDefaults = getPostBBucketAnywhereCachesAnywhereCacheIdResumeMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBBucketDefaultObjectAclQueryKey(
  params: Parameters<typeof client.b>[0],
  options?: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/defaultObjectAcl', params, keyArgs] as const
}

export function getBBucketDefaultObjectAclQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options?: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBBucketDefaultObjectAclQueryKey>
  >({
    queryKey: getBBucketDefaultObjectAclQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .b(params)
        .defaultObjectAcl.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBBucketDefaultObjectAcl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketDefaultObjectAclQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBBucketDefaultObjectAclQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBBucketDefaultObjectAcl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketDefaultObjectAclQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBBucketDefaultObjectAclQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostBBucketDefaultObjectAclMutationKey() {
  return ['b', '/b/{bucket}/defaultObjectAcl', 'POST'] as const
}

export function getPostBBucketDefaultObjectAclMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.b>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']['post']>[0]
      options?: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBBucketDefaultObjectAclMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).defaultObjectAcl.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBBucketDefaultObjectAcl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']['post']>[0]
          options?: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBBucketDefaultObjectAclMutationOptions<TError, TOnMutateResult>(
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

export function getBBucketDefaultObjectAclEntityQueryKey(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/defaultObjectAcl/{entity}', params, params2, keyArgs] as const
}

export function getBBucketDefaultObjectAclEntityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBBucketDefaultObjectAclEntityQueryKey>
  >({
    queryKey: getBBucketDefaultObjectAclEntityQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .b(params)
        .defaultObjectAcl(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBBucketDefaultObjectAclEntity<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketDefaultObjectAclEntityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBBucketDefaultObjectAclEntityQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBBucketDefaultObjectAclEntity<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketDefaultObjectAclEntityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBBucketDefaultObjectAclEntityQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutBBucketDefaultObjectAclEntityMutationKey() {
  return ['b', '/b/{bucket}/defaultObjectAcl/{entity}', 'PUT'] as const
}

export function getPutBBucketDefaultObjectAclEntityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBBucketDefaultObjectAclEntityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).defaultObjectAcl(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBBucketDefaultObjectAclEntity<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['put']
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
  const mutationDefaults = getPutBBucketDefaultObjectAclEntityMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteBBucketDefaultObjectAclEntityMutationKey() {
  return ['b', '/b/{bucket}/defaultObjectAcl/{entity}', 'DELETE'] as const
}

export function getDeleteBBucketDefaultObjectAclEntityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBBucketDefaultObjectAclEntityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).defaultObjectAcl(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBBucketDefaultObjectAclEntity<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['delete']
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
  const mutationDefaults = getDeleteBBucketDefaultObjectAclEntityMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchBBucketDefaultObjectAclEntityMutationKey() {
  return ['b', '/b/{bucket}/defaultObjectAcl/{entity}', 'PATCH'] as const
}

export function getPatchBBucketDefaultObjectAclEntityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBBucketDefaultObjectAclEntityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).defaultObjectAcl(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBBucketDefaultObjectAclEntity<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['patch']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['patch']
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
  const mutationDefaults = getPatchBBucketDefaultObjectAclEntityMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBBucketFoldersQueryKey(
  params: Parameters<typeof client.b>[0],
  options?: Parameters<ReturnType<typeof client.b>['folders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/folders', params, keyArgs] as const
}

export function getBBucketFoldersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.b>['folders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['folders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options?: Parameters<ReturnType<typeof client.b>['folders']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.b>['folders']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBBucketFoldersQueryKey>
  >({
    queryKey: getBBucketFoldersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .b(params)
        .folders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBBucketFolders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.b>['folders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['folders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.b>['folders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketFoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.b>['folders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBBucketFoldersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBBucketFolders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.b>['folders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['folders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.b>['folders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketFoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.b>['folders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBBucketFoldersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostBBucketFoldersMutationKey() {
  return ['b', '/b/{bucket}/folders', 'POST'] as const
}

export function getPostBBucketFoldersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['folders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.b>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.b>['folders']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.b>['folders']['post']>[0]
      options?: Parameters<ReturnType<typeof client.b>['folders']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBBucketFoldersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).folders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBBucketFolders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['folders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.b>['folders']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.b>['folders']['post']>[0]
          options?: Parameters<ReturnType<typeof client.b>['folders']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBBucketFoldersMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBBucketFoldersFolderQueryKey(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['folders']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['folders']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/folders/{folder}', params, params2, keyArgs] as const
}

export function getBBucketFoldersFolderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['folders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['folders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['folders']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['folders']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['folders']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBBucketFoldersFolderQueryKey>
  >({
    queryKey: getBBucketFoldersFolderQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .b(params)
        .folders(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBBucketFoldersFolder<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['folders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['folders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['folders']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['folders']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketFoldersFolderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['folders']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBBucketFoldersFolderQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBBucketFoldersFolder<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['folders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['folders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['folders']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['folders']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketFoldersFolderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['folders']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBBucketFoldersFolderQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteBBucketFoldersFolderMutationKey() {
  return ['b', '/b/{bucket}/folders/{folder}', 'DELETE'] as const
}

export function getDeleteBBucketFoldersFolderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['folders']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['folders']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['folders']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.b>['folders']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.b>['folders']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBBucketFoldersFolderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).folders(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBBucketFoldersFolder<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['folders']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['folders']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['folders']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.b>['folders']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.b>['folders']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBBucketFoldersFolderMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getPostBBucketFoldersSourceFolderRenameToFoldersDestinationFolderMutationKey() {
  return [
    'b',
    '/b/{bucket}/folders/{sourceFolder}/renameTo/folders/{destinationFolder}',
    'POST',
  ] as const
}

export function getPostBBucketFoldersSourceFolderRenameToFoldersDestinationFolderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.b>['folders']>['renameTo']['folders']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.b>['folders']>['renameTo']['folders']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.b>['folders']>['renameTo']['folders']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.b>['folders']>['renameTo']['folders']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.b>['folders']>['renameTo']['folders']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBBucketFoldersSourceFolderRenameToFoldersDestinationFolderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .b(params)
        .folders(params2)
        .renameTo.folders(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBBucketFoldersSourceFolderRenameToFoldersDestinationFolder<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.b>['folders']>['renameTo']['folders']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.b>['folders']>['renameTo']['folders']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.b>['folders']>['renameTo']['folders']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.b>['folders']>['renameTo']['folders']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.b>['folders']>['renameTo']['folders']
            >['post']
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
  const mutationDefaults =
    getPostBBucketFoldersSourceFolderRenameToFoldersDestinationFolderMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBBucketIamQueryKey(
  params: Parameters<typeof client.b>[0],
  options?: Parameters<ReturnType<typeof client.b>['iam']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/iam', params, keyArgs] as const
}

export function getBBucketIamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.b>['iam']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['iam']['get']>>['error'], null>,
>(
  params: Parameters<typeof client.b>[0],
  options?: Parameters<ReturnType<typeof client.b>['iam']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.b>['iam']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBBucketIamQueryKey>
  >({
    queryKey: getBBucketIamQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .b(params)
        .iam.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBBucketIam<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.b>['iam']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['iam']['get']>>['error'], null>,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.b>['iam']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketIamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.b>['iam']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBBucketIamQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBBucketIam<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.b>['iam']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['iam']['get']>>['error'], null>,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.b>['iam']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketIamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.b>['iam']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBBucketIamQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutBBucketIamMutationKey() {
  return ['b', '/b/{bucket}/iam', 'PUT'] as const
}

export function getPutBBucketIamMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['iam']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.b>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.b>['iam']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.b>['iam']['put']>[0]
      options?: Parameters<ReturnType<typeof client.b>['iam']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBBucketIamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).iam.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBBucketIam<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['iam']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.b>['iam']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.b>['iam']['put']>[0]
          options?: Parameters<ReturnType<typeof client.b>['iam']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBBucketIamMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBBucketIamTestPermissionsQueryKey(
  params: Parameters<typeof client.b>[0],
  options: Parameters<ReturnType<typeof client.b>['iam']['testPermissions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/iam/testPermissions', params, keyArgs] as const
}

export function getBBucketIamTestPermissionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.b>['iam']['testPermissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['iam']['testPermissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options: Parameters<ReturnType<typeof client.b>['iam']['testPermissions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.b>['iam']['testPermissions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBBucketIamTestPermissionsQueryKey>
  >({
    queryKey: getBBucketIamTestPermissionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .b(params)
        .iam.testPermissions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBBucketIamTestPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.b>['iam']['testPermissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['iam']['testPermissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.b>['iam']['testPermissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketIamTestPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.b>['iam']['testPermissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getBBucketIamTestPermissionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBBucketIamTestPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.b>['iam']['testPermissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['iam']['testPermissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.b>['iam']['testPermissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketIamTestPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.b>['iam']['testPermissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getBBucketIamTestPermissionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostBBucketLockRetentionPolicyMutationKey() {
  return ['b', '/b/{bucket}/lockRetentionPolicy', 'POST'] as const
}

export function getPostBBucketLockRetentionPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['lockRetentionPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.b>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.b>['lockRetentionPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.b>['lockRetentionPolicy']['post']>[0]
      options: Parameters<ReturnType<typeof client.b>['lockRetentionPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBBucketLockRetentionPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).lockRetentionPolicy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBBucketLockRetentionPolicy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['lockRetentionPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.b>['lockRetentionPolicy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.b>['lockRetentionPolicy']['post']>[0]
          options: Parameters<ReturnType<typeof client.b>['lockRetentionPolicy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBBucketLockRetentionPolicyMutationOptions<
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

export function getBBucketManagedFoldersQueryKey(
  params: Parameters<typeof client.b>[0],
  options?: Parameters<ReturnType<typeof client.b>['managedFolders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/managedFolders', params, keyArgs] as const
}

export function getBBucketManagedFoldersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.b>['managedFolders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['managedFolders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options?: Parameters<ReturnType<typeof client.b>['managedFolders']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.b>['managedFolders']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBBucketManagedFoldersQueryKey>
  >({
    queryKey: getBBucketManagedFoldersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .b(params)
        .managedFolders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBBucketManagedFolders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.b>['managedFolders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['managedFolders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.b>['managedFolders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketManagedFoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.b>['managedFolders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBBucketManagedFoldersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBBucketManagedFolders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.b>['managedFolders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['managedFolders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.b>['managedFolders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketManagedFoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.b>['managedFolders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBBucketManagedFoldersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostBBucketManagedFoldersMutationKey() {
  return ['b', '/b/{bucket}/managedFolders', 'POST'] as const
}

export function getPostBBucketManagedFoldersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['managedFolders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.b>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.b>['managedFolders']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.b>['managedFolders']['post']>[0]
      options?: Parameters<ReturnType<typeof client.b>['managedFolders']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBBucketManagedFoldersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).managedFolders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBBucketManagedFolders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['managedFolders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.b>['managedFolders']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.b>['managedFolders']['post']>[0]
          options?: Parameters<ReturnType<typeof client.b>['managedFolders']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBBucketManagedFoldersMutationOptions<TError, TOnMutateResult>(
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

export function getBBucketManagedFoldersManagedFolderQueryKey(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['managedFolders']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['managedFolders']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/managedFolders/{managedFolder}', params, params2, keyArgs] as const
}

export function getBBucketManagedFoldersManagedFolderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['managedFolders']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['managedFolders']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBBucketManagedFoldersManagedFolderQueryKey>
  >({
    queryKey: getBBucketManagedFoldersManagedFolderQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .b(params)
        .managedFolders(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBBucketManagedFoldersManagedFolder<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['managedFolders']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketManagedFoldersManagedFolderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['managedFolders']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBBucketManagedFoldersManagedFolderQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBBucketManagedFoldersManagedFolder<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['managedFolders']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketManagedFoldersManagedFolderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['managedFolders']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBBucketManagedFoldersManagedFolderQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteBBucketManagedFoldersManagedFolderMutationKey() {
  return ['b', '/b/{bucket}/managedFolders/{managedFolder}', 'DELETE'] as const
}

export function getDeleteBBucketManagedFoldersManagedFolderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['managedFolders']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.b>['managedFolders']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.b>['managedFolders']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBBucketManagedFoldersManagedFolderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).managedFolders(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBBucketManagedFoldersManagedFolder<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['managedFolders']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.b>['managedFolders']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.b>['managedFolders']>['delete']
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
  const mutationDefaults = getDeleteBBucketManagedFoldersManagedFolderMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBBucketManagedFoldersManagedFolderIamQueryKey(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['managedFolders']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/managedFolders/{managedFolder}/iam', params, params2, keyArgs] as const
}

export function getBBucketManagedFoldersManagedFolderIamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['managedFolders']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBBucketManagedFoldersManagedFolderIamQueryKey>
  >({
    queryKey: getBBucketManagedFoldersManagedFolderIamQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .b(params)
        .managedFolders(params2)
        .iam.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBBucketManagedFoldersManagedFolderIam<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['managedFolders']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketManagedFoldersManagedFolderIamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBBucketManagedFoldersManagedFolderIamQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBBucketManagedFoldersManagedFolderIam<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['managedFolders']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketManagedFoldersManagedFolderIamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBBucketManagedFoldersManagedFolderIamQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutBBucketManagedFoldersManagedFolderIamMutationKey() {
  return ['b', '/b/{bucket}/managedFolders/{managedFolder}/iam', 'PUT'] as const
}

export function getPutBBucketManagedFoldersManagedFolderIamMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['managedFolders']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBBucketManagedFoldersManagedFolderIamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).managedFolders(params2).iam.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBBucketManagedFoldersManagedFolderIam<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['managedFolders']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['put']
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
  const mutationDefaults = getPutBBucketManagedFoldersManagedFolderIamMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBBucketManagedFoldersManagedFolderIamTestPermissionsQueryKey(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['managedFolders']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['testPermissions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'b',
    '/b/{bucket}/managedFolders/{managedFolder}/iam/testPermissions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getBBucketManagedFoldersManagedFolderIamTestPermissionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['testPermissions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['testPermissions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['managedFolders']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['testPermissions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['testPermissions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBBucketManagedFoldersManagedFolderIamTestPermissionsQueryKey>
  >({
    queryKey: getBBucketManagedFoldersManagedFolderIamTestPermissionsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .b(params)
        .managedFolders(params2)
        .iam.testPermissions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBBucketManagedFoldersManagedFolderIamTestPermissions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['testPermissions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['testPermissions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['managedFolders']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.b>['managedFolders']
              >['iam']['testPermissions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketManagedFoldersManagedFolderIamTestPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['testPermissions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getBBucketManagedFoldersManagedFolderIamTestPermissionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBBucketManagedFoldersManagedFolderIamTestPermissions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['testPermissions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['testPermissions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['managedFolders']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.b>['managedFolders']
              >['iam']['testPermissions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketManagedFoldersManagedFolderIamTestPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['testPermissions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getBBucketManagedFoldersManagedFolderIamTestPermissionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBBucketNotificationConfigsQueryKey(
  params: Parameters<typeof client.b>[0],
  options?: Parameters<ReturnType<typeof client.b>['notificationConfigs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/notificationConfigs', params, keyArgs] as const
}

export function getBBucketNotificationConfigsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.b>['notificationConfigs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['notificationConfigs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options?: Parameters<ReturnType<typeof client.b>['notificationConfigs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.b>['notificationConfigs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBBucketNotificationConfigsQueryKey>
  >({
    queryKey: getBBucketNotificationConfigsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .b(params)
        .notificationConfigs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBBucketNotificationConfigs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.b>['notificationConfigs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['notificationConfigs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.b>['notificationConfigs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketNotificationConfigsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.b>['notificationConfigs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBBucketNotificationConfigsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBBucketNotificationConfigs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.b>['notificationConfigs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['notificationConfigs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.b>['notificationConfigs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketNotificationConfigsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.b>['notificationConfigs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBBucketNotificationConfigsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostBBucketNotificationConfigsMutationKey() {
  return ['b', '/b/{bucket}/notificationConfigs', 'POST'] as const
}

export function getPostBBucketNotificationConfigsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['notificationConfigs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.b>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.b>['notificationConfigs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.b>['notificationConfigs']['post']>[0]
      options?: Parameters<ReturnType<typeof client.b>['notificationConfigs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBBucketNotificationConfigsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).notificationConfigs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBBucketNotificationConfigs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['notificationConfigs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.b>['notificationConfigs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.b>['notificationConfigs']['post']>[0]
          options?: Parameters<ReturnType<typeof client.b>['notificationConfigs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBBucketNotificationConfigsMutationOptions<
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

export function getBBucketNotificationConfigsNotificationQueryKey(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['notificationConfigs']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/notificationConfigs/{notification}', params, params2, keyArgs] as const
}

export function getBBucketNotificationConfigsNotificationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['notificationConfigs']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBBucketNotificationConfigsNotificationQueryKey>
  >({
    queryKey: getBBucketNotificationConfigsNotificationQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .b(params)
        .notificationConfigs(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBBucketNotificationConfigsNotification<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['notificationConfigs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketNotificationConfigsNotificationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBBucketNotificationConfigsNotificationQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBBucketNotificationConfigsNotification<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['notificationConfigs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketNotificationConfigsNotificationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBBucketNotificationConfigsNotificationQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteBBucketNotificationConfigsNotificationMutationKey() {
  return ['b', '/b/{bucket}/notificationConfigs/{notification}', 'DELETE'] as const
}

export function getDeleteBBucketNotificationConfigsNotificationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['notificationConfigs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBBucketNotificationConfigsNotificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .b(params)
        .notificationConfigs(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBBucketNotificationConfigsNotification<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['notificationConfigs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['delete']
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
  const mutationDefaults = getDeleteBBucketNotificationConfigsNotificationMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBBucketOQueryKey(
  params: Parameters<typeof client.b>[0],
  options?: Parameters<ReturnType<typeof client.b>['o']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/o', params, keyArgs] as const
}

export function getBBucketOQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.b>['o']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['o']['get']>>['error'], null>,
>(
  params: Parameters<typeof client.b>[0],
  options?: Parameters<ReturnType<typeof client.b>['o']['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.b>['o']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBBucketOQueryKey>
  >({
    queryKey: getBBucketOQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .b(params)
        .o.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBBucketO<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.b>['o']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['o']['get']>>['error'], null>,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.b>['o']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketOQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.b>['o']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBBucketOQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBBucketO<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.b>['o']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['o']['get']>>['error'], null>,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.b>['o']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketOQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.b>['o']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBBucketOQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostBBucketOMutationKey() {
  return ['b', '/b/{bucket}/o', 'POST'] as const
}

export function getPostBBucketOMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['o']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.b>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.b>['o']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.b>['o']['post']>[0]
      options?: Parameters<ReturnType<typeof client.b>['o']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBBucketOMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).o.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBBucketO<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['o']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.b>['o']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.b>['o']['post']>[0]
          options?: Parameters<ReturnType<typeof client.b>['o']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBBucketOMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBBucketOBulkRestoreMutationKey() {
  return ['b', '/b/{bucket}/o/bulkRestore', 'POST'] as const
}

export function getPostBBucketOBulkRestoreMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['o']['bulkRestore']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.b>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.b>['o']['bulkRestore']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.b>['o']['bulkRestore']['post']>[0]
      options?: Parameters<ReturnType<typeof client.b>['o']['bulkRestore']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBBucketOBulkRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).o.bulkRestore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBBucketOBulkRestore<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['o']['bulkRestore']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.b>['o']['bulkRestore']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.b>['o']['bulkRestore']['post']>[0]
          options?: Parameters<ReturnType<typeof client.b>['o']['bulkRestore']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBBucketOBulkRestoreMutationOptions<TError, TOnMutateResult>(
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

export function getPostBBucketOWatchMutationKey() {
  return ['b', '/b/{bucket}/o/watch', 'POST'] as const
}

export function getPostBBucketOWatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['o']['watch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.b>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.b>['o']['watch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.b>['o']['watch']['post']>[0]
      options?: Parameters<ReturnType<typeof client.b>['o']['watch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBBucketOWatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).o.watch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBBucketOWatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['o']['watch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.b>['o']['watch']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.b>['o']['watch']['post']>[0]
          options?: Parameters<ReturnType<typeof client.b>['o']['watch']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBBucketOWatchMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBBucketOObjectQueryKey(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/o/{object}', params, params2, keyArgs] as const
}

export function getBBucketOObjectQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBBucketOObjectQueryKey>
  >({
    queryKey: getBBucketOObjectQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .b(params)
        .o(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBBucketOObject<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketOObjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBBucketOObjectQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBBucketOObject<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketOObjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBBucketOObjectQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutBBucketOObjectMutationKey() {
  return ['b', '/b/{bucket}/o/{object}', 'PUT'] as const
}

export function getPutBBucketOObjectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBBucketOObjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).o(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBBucketOObject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBBucketOObjectMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getDeleteBBucketOObjectMutationKey() {
  return ['b', '/b/{bucket}/o/{object}', 'DELETE'] as const
}

export function getDeleteBBucketOObjectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBBucketOObjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).o(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBBucketOObject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBBucketOObjectMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getPatchBBucketOObjectMutationKey() {
  return ['b', '/b/{bucket}/o/{object}', 'PATCH'] as const
}

export function getPatchBBucketOObjectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBBucketOObjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).o(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBBucketOObject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['patch']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchBBucketOObjectMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getBBucketOObjectAclQueryKey(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/o/{object}/acl', params, params2, keyArgs] as const
}

export function getBBucketOObjectAclQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBBucketOObjectAclQueryKey>
  >({
    queryKey: getBBucketOObjectAclQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .b(params)
        .o(params2)
        .acl.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBBucketOObjectAcl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketOObjectAclQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBBucketOObjectAclQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBBucketOObjectAcl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketOObjectAclQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBBucketOObjectAclQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostBBucketOObjectAclMutationKey() {
  return ['b', '/b/{bucket}/o/{object}/acl', 'POST'] as const
}

export function getPostBBucketOObjectAclMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBBucketOObjectAclMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).o(params2).acl.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBBucketOObjectAcl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBBucketOObjectAclMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getBBucketOObjectAclEntityQueryKey(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/o/{object}/acl/{entity}', params, params2, params3, keyArgs] as const
}

export function getBBucketOObjectAclEntityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBBucketOObjectAclEntityQueryKey>
  >({
    queryKey: getBBucketOObjectAclEntityQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .b(params)
        .o(params2)
        .acl(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBBucketOObjectAclEntity<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketOObjectAclEntityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBBucketOObjectAclEntityQueryOptions<TData, TError>(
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

export function useSuspenseBBucketOObjectAclEntity<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketOObjectAclEntityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBBucketOObjectAclEntityQueryOptions<TData, TError>(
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

export function getPutBBucketOObjectAclEntityMutationKey() {
  return ['b', '/b/{bucket}/o/{object}/acl/{entity}', 'PUT'] as const
}

export function getPutBBucketOObjectAclEntityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBBucketOObjectAclEntityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).o(params2).acl(params3).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBBucketOObjectAclEntity<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['put']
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
  const mutationDefaults = getPutBBucketOObjectAclEntityMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
    params3,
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

export function getDeleteBBucketOObjectAclEntityMutationKey() {
  return ['b', '/b/{bucket}/o/{object}/acl/{entity}', 'DELETE'] as const
}

export function getDeleteBBucketOObjectAclEntityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBBucketOObjectAclEntityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).o(params2).acl(params3).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBBucketOObjectAclEntity<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['delete']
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
  const mutationDefaults = getDeleteBBucketOObjectAclEntityMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
    params3,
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

export function getPatchBBucketOObjectAclEntityMutationKey() {
  return ['b', '/b/{bucket}/o/{object}/acl/{entity}', 'PATCH'] as const
}

export function getPatchBBucketOObjectAclEntityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBBucketOObjectAclEntityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).o(params2).acl(params3).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBBucketOObjectAclEntity<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['patch']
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
  const mutationDefaults = getPatchBBucketOObjectAclEntityMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
    params3,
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

export function getBBucketOObjectIamQueryKey(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['iam']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/o/{object}/iam', params, params2, keyArgs] as const
}

export function getBBucketOObjectIamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['iam']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBBucketOObjectIamQueryKey>
  >({
    queryKey: getBBucketOObjectIamQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .b(params)
        .o(params2)
        .iam.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBBucketOObjectIam<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketOObjectIamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['iam']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBBucketOObjectIamQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBBucketOObjectIam<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketOObjectIamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['iam']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBBucketOObjectIamQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutBBucketOObjectIamMutationKey() {
  return ['b', '/b/{bucket}/o/{object}/iam', 'PUT'] as const
}

export function getPutBBucketOObjectIamMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['iam']['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['iam']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBBucketOObjectIamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).o(params2).iam.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBBucketOObjectIam<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['iam']['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['iam']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBBucketOObjectIamMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getBBucketOObjectIamTestPermissionsQueryKey(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.b>['o']>['iam']['testPermissions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/o/{object}/iam/testPermissions', params, params2, keyArgs] as const
}

export function getBBucketOObjectIamTestPermissionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['testPermissions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['testPermissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.b>['o']>['iam']['testPermissions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['testPermissions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBBucketOObjectIamTestPermissionsQueryKey>
  >({
    queryKey: getBBucketOObjectIamTestPermissionsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .b(params)
        .o(params2)
        .iam.testPermissions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBBucketOObjectIamTestPermissions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['testPermissions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['testPermissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.b>['o']>['iam']['testPermissions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketOObjectIamTestPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.b>['o']>['iam']['testPermissions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getBBucketOObjectIamTestPermissionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBBucketOObjectIamTestPermissions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['testPermissions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['testPermissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.b>['o']>['iam']['testPermissions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketOObjectIamTestPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.b>['o']>['iam']['testPermissions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getBBucketOObjectIamTestPermissionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostBBucketOObjectRestoreMutationKey() {
  return ['b', '/b/{bucket}/o/{object}/restore', 'POST'] as const
}

export function getPostBBucketOObjectRestoreMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['restore']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['restore']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['restore']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['restore']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBBucketOObjectRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).o(params2).restore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBBucketOObjectRestore<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['restore']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['restore']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['restore']['post']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['restore']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBBucketOObjectRestoreMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getBBucketOperationsQueryKey(
  params: Parameters<typeof client.b>[0],
  options?: Parameters<ReturnType<typeof client.b>['operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/operations', params, keyArgs] as const
}

export function getBBucketOperationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.b>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options?: Parameters<ReturnType<typeof client.b>['operations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.b>['operations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBBucketOperationsQueryKey>
  >({
    queryKey: getBBucketOperationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .b(params)
        .operations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBBucketOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.b>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.b>['operations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.b>['operations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBBucketOperationsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBBucketOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.b>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.b>['operations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.b>['operations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBBucketOperationsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBBucketOperationsOperationIdQueryKey(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['operations']>[0],
) {
  return ['b', '/b/{bucket}/operations/{operationId}', params, params2] as const
}

export function getBBucketOperationsOperationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['operations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['operations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['operations']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['operations']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['operations']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBBucketOperationsOperationIdQueryKey>
  >({
    queryKey: getBBucketOperationsOperationIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .b(params)
        .operations(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBBucketOperationsOperationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['operations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['operations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['operations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['operations']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketOperationsOperationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['operations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBBucketOperationsOperationIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBBucketOperationsOperationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['operations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['operations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['operations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['operations']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBBucketOperationsOperationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['operations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBBucketOperationsOperationIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostBBucketOperationsOperationIdCancelMutationKey() {
  return ['b', '/b/{bucket}/operations/{operationId}/cancel', 'POST'] as const
}

export function getPostBBucketOperationsOperationIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['operations']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['operations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['operations']>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.b>['operations']>['cancel']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.b>['operations']>['cancel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBBucketOperationsOperationIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).operations(params2).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBBucketOperationsOperationIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['operations']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['operations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.b>['operations']>['cancel']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.b>['operations']>['cancel']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.b>['operations']>['cancel']['post']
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
  const mutationDefaults = getPostBBucketOperationsOperationIdCancelMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBDestinationBucketODestinationObjectComposeMutationKey() {
  return ['b', '/b/{destinationBucket}/o/{destinationObject}/compose', 'POST'] as const
}

export function getPostBDestinationBucketODestinationObjectComposeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['compose']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['compose']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['compose']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['compose']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBDestinationBucketODestinationObjectComposeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).o(params2).compose.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBDestinationBucketODestinationObjectCompose<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['compose']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['compose']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['compose']['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['compose']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBDestinationBucketODestinationObjectComposeMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBSourceBucketOSourceObjectCopyToBDestinationBucketODestinationObjectMutationKey() {
  return [
    'b',
    '/b/{sourceBucket}/o/{sourceObject}/copyTo/b/{destinationBucket}/o/{destinationObject}',
    'POST',
  ] as const
}

export function getPostBSourceBucketOSourceObjectCopyToBDestinationBucketODestinationObjectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['copyTo']['b']>['o']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['copyTo']['b']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['copyTo']['b']>['o']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['copyTo']['b']>['o']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['copyTo']['b']>['o']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['copyTo']['b']>['o']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostBSourceBucketOSourceObjectCopyToBDestinationBucketODestinationObjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .b(params)
        .o(params2)
        .copyTo.b(params3)
        .o(params4)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBSourceBucketOSourceObjectCopyToBDestinationBucketODestinationObject<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['copyTo']['b']>['o']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['copyTo']['b']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['copyTo']['b']>['o']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['copyTo']['b']>['o']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['copyTo']['b']>['o']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['copyTo']['b']>['o']
            >['post']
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
  const mutationDefaults =
    getPostBSourceBucketOSourceObjectCopyToBDestinationBucketODestinationObjectMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBSourceBucketOSourceObjectRewriteToBDestinationBucketODestinationObjectMutationKey() {
  return [
    'b',
    '/b/{sourceBucket}/o/{sourceObject}/rewriteTo/b/{destinationBucket}/o/{destinationObject}',
    'POST',
  ] as const
}

export function getPostBSourceBucketOSourceObjectRewriteToBDestinationBucketODestinationObjectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['rewriteTo']['b']>['o']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['rewriteTo']['b']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['rewriteTo']['b']>['o']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['rewriteTo']['b']>['o']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['rewriteTo']['b']>['o']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['rewriteTo']['b']>['o']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostBSourceBucketOSourceObjectRewriteToBDestinationBucketODestinationObjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .b(params)
        .o(params2)
        .rewriteTo.b(params3)
        .o(params4)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBSourceBucketOSourceObjectRewriteToBDestinationBucketODestinationObject<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['rewriteTo']['b']>['o']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['rewriteTo']['b']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['rewriteTo']['b']>['o']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['rewriteTo']['b']>['o']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['rewriteTo']['b']>['o']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['rewriteTo']['b']>['o']
            >['post']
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
  const mutationDefaults =
    getPostBSourceBucketOSourceObjectRewriteToBDestinationBucketODestinationObjectMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostChannelsStopMutationKey() {
  return ['channels', '/channels/stop', 'POST'] as const
}

export function getPostChannelsStopMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.stop.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.channels.stop.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.channels.stop.post>[0]
      options?: Parameters<typeof client.channels.stop.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels.stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelsStop<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.stop.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.channels.stop.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.channels.stop.post>[0]
          options?: Parameters<typeof client.channels.stop.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChannelsStopMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProjectsProjectIdHmacKeysQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['hmacKeys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{projectId}/hmacKeys', params, keyArgs] as const
}

export function getProjectsProjectIdHmacKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['hmacKeys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['hmacKeys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['hmacKeys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['hmacKeys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdHmacKeysQueryKey>
  >({
    queryKey: getProjectsProjectIdHmacKeysQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .hmacKeys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdHmacKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['hmacKeys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['hmacKeys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['hmacKeys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdHmacKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['hmacKeys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdHmacKeysQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdHmacKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['hmacKeys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['hmacKeys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['hmacKeys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdHmacKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['hmacKeys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdHmacKeysQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostProjectsProjectIdHmacKeysMutationKey() {
  return ['projects', '/projects/{projectId}/hmacKeys', 'POST'] as const
}

export function getPostProjectsProjectIdHmacKeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['hmacKeys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['hmacKeys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.projects>['hmacKeys']['post']>[0]
      options: Parameters<ReturnType<typeof client.projects>['hmacKeys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdHmacKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).hmacKeys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdHmacKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['hmacKeys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['hmacKeys']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.projects>['hmacKeys']['post']>[0]
          options: Parameters<ReturnType<typeof client.projects>['hmacKeys']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsProjectIdHmacKeysMutationOptions<TError, TOnMutateResult>(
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

export function getProjectsProjectIdHmacKeysAccessIdQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['hmacKeys']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{projectId}/hmacKeys/{accessId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getProjectsProjectIdHmacKeysAccessIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['hmacKeys']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdHmacKeysAccessIdQueryKey>
  >({
    queryKey: getProjectsProjectIdHmacKeysAccessIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .hmacKeys(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdHmacKeysAccessId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['hmacKeys']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdHmacKeysAccessIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdHmacKeysAccessIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdHmacKeysAccessId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['hmacKeys']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdHmacKeysAccessIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdHmacKeysAccessIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutProjectsProjectIdHmacKeysAccessIdMutationKey() {
  return ['projects', '/projects/{projectId}/hmacKeys/{accessId}', 'PUT'] as const
}

export function getPutProjectsProjectIdHmacKeysAccessIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['hmacKeys']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProjectsProjectIdHmacKeysAccessIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).hmacKeys(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProjectsProjectIdHmacKeysAccessId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['hmacKeys']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutProjectsProjectIdHmacKeysAccessIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteProjectsProjectIdHmacKeysAccessIdMutationKey() {
  return ['projects', '/projects/{projectId}/hmacKeys/{accessId}', 'DELETE'] as const
}

export function getDeleteProjectsProjectIdHmacKeysAccessIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['hmacKeys']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectsProjectIdHmacKeysAccessIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).hmacKeys(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectsProjectIdHmacKeysAccessId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['hmacKeys']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['delete']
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
  const mutationDefaults = getDeleteProjectsProjectIdHmacKeysAccessIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProjectsProjectIdServiceAccountQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['serviceAccount']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{projectId}/serviceAccount', params, keyArgs] as const
}

export function getProjectsProjectIdServiceAccountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['serviceAccount']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['serviceAccount']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['serviceAccount']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['serviceAccount']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdServiceAccountQueryKey>
  >({
    queryKey: getProjectsProjectIdServiceAccountQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .serviceAccount.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdServiceAccount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['serviceAccount']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['serviceAccount']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['serviceAccount']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdServiceAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['serviceAccount']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdServiceAccountQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdServiceAccount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['serviceAccount']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['serviceAccount']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['serviceAccount']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdServiceAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['serviceAccount']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdServiceAccountQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
