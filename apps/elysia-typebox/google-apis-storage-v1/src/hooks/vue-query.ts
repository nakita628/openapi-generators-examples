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

export function getBQueryOptions(options: Parameters<typeof client.b.get>[0]) {
  return {
    queryKey: getBQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.b.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useB<
  TData = Extract<Awaited<ReturnType<typeof client.b.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.b.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.b.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.b.get>>, { error: null }>['data'],
          ReturnType<typeof getBQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.b.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.b.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.b.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.b.post>[0]
            options: Parameters<typeof client.b.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options?: Parameters<ReturnType<typeof client.b>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}', toValue(params), keyArgs] as const
}

export function getBBucketQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options?: Parameters<ReturnType<typeof client.b>['get']>[0],
) {
  return {
    queryKey: computed(() => getBBucketQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .b(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBBucket<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client.b>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<ReturnType<typeof client.b>['get']>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<ReturnType<typeof client.b>['get']>>, { error: null }>['data'],
          ReturnType<typeof getBBucketQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.b>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBBucketQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .b(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutBBucketMutationKey() {
  return ['b', '/b/{bucket}', 'PUT'] as const
}

export function getPutBBucketMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>) {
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
      const { data, error } = await client.b(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBBucket<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<ReturnType<typeof client.b>['put']>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.b>['put']>[0]
            options?: Parameters<ReturnType<typeof client.b>['put']>[1]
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
>(params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>) {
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
      const { data, error } = await client.b(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBBucket<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>) {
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
      const { data, error } = await client.b(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBBucket<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.b>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.b>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.b>['patch']>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options?: Parameters<ReturnType<typeof client.b>['acl']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/acl', toValue(params), keyArgs] as const
}

export function getBBucketAclQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options?: Parameters<ReturnType<typeof client.b>['acl']['get']>[0],
) {
  return {
    queryKey: computed(() => getBBucketAclQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .b(toValue(params))
        .acl.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBBucketAcl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.b>['acl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['acl']['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.b>['acl']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.b>['acl']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBBucketAclQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.b>['acl']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBBucketAclQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .b(toValue(params))
          .acl.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostBBucketAclMutationKey() {
  return ['b', '/b/{bucket}/acl', 'POST'] as const
}

export function getPostBBucketAclMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['acl']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>) {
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
      const { data, error } = await client.b(toValue(params)).acl.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBBucketAcl<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['acl']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['acl']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/acl/{entity}', toValue(params), toValue(params2), keyArgs] as const
}

export function getBBucketAclEntityQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['acl']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['get']>[0],
) {
  return {
    queryKey: computed(() => getBBucketAclEntityQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .b(toValue(params))
        .acl(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['acl']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBBucketAclEntityQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBBucketAclEntityQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .b(toValue(params))
          .acl(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['acl']>[0]>,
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
      const { data, error } = await client
        .b(toValue(params))
        .acl(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['acl']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['acl']>[0]>,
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
      const { data, error } = await client
        .b(toValue(params))
        .acl(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['acl']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['acl']>[0]>,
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
      const { data, error } = await client
        .b(toValue(params))
        .acl(toValue(params2))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['acl']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options?: Parameters<ReturnType<typeof client.b>['anywhereCaches']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/anywhereCaches', toValue(params), keyArgs] as const
}

export function getBBucketAnywhereCachesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options?: Parameters<ReturnType<typeof client.b>['anywhereCaches']['get']>[0],
) {
  return {
    queryKey: computed(() => getBBucketAnywhereCachesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .b(toValue(params))
        .anywhereCaches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.b>['anywhereCaches']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.b>['anywhereCaches']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBBucketAnywhereCachesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBBucketAnywhereCachesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .b(toValue(params))
          .anywhereCaches.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>) {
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
      const { data, error } = await client.b(toValue(params)).anywhereCaches.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['anywhereCaches']>[0]>,
) {
  return [
    'b',
    '/b/{bucket}/anywhereCaches/{anywhereCacheId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getBBucketAnywhereCachesAnywhereCacheIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['anywhereCaches']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['get']>[0],
) {
  return {
    queryKey: computed(() => getBBucketAnywhereCachesAnywhereCacheIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .b(toValue(params))
        .anywhereCaches(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['anywhereCaches']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBBucketAnywhereCachesAnywhereCacheIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBBucketAnywhereCachesAnywhereCacheIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .b(toValue(params))
          .anywhereCaches(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['anywhereCaches']>[0]>,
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
      const { data, error } = await client
        .b(toValue(params))
        .anywhereCaches(toValue(params2))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['anywhereCaches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['anywhereCaches']>[0]>,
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
        .b(toValue(params))
        .anywhereCaches(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['anywhereCaches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['disable']['post']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['anywhereCaches']>[0]>,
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
        .b(toValue(params))
        .anywhereCaches(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['anywhereCaches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['anywhereCaches']>[0]>,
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
        .b(toValue(params))
        .anywhereCaches(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['anywhereCaches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['resume']['post']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options?: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/defaultObjectAcl', toValue(params), keyArgs] as const
}

export function getBBucketDefaultObjectAclQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options?: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']['get']>[0],
) {
  return {
    queryKey: computed(() => getBBucketDefaultObjectAclQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .b(toValue(params))
        .defaultObjectAcl.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBBucketDefaultObjectAclQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBBucketDefaultObjectAclQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .b(toValue(params))
          .defaultObjectAcl.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>) {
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
      const { data, error } = await client.b(toValue(params)).defaultObjectAcl.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['defaultObjectAcl']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'b',
    '/b/{bucket}/defaultObjectAcl/{entity}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBBucketDefaultObjectAclEntityQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['defaultObjectAcl']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['get']>[0],
) {
  return {
    queryKey: computed(() => getBBucketDefaultObjectAclEntityQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .b(toValue(params))
        .defaultObjectAcl(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['defaultObjectAcl']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBBucketDefaultObjectAclEntityQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBBucketDefaultObjectAclEntityQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .b(toValue(params))
          .defaultObjectAcl(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['defaultObjectAcl']>[0]>,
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
      const { data, error } = await client
        .b(toValue(params))
        .defaultObjectAcl(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['defaultObjectAcl']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['defaultObjectAcl']>[0]>,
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
      const { data, error } = await client
        .b(toValue(params))
        .defaultObjectAcl(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['defaultObjectAcl']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['defaultObjectAcl']>[0]>,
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
      const { data, error } = await client
        .b(toValue(params))
        .defaultObjectAcl(toValue(params2))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['defaultObjectAcl']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['patch']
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options?: Parameters<ReturnType<typeof client.b>['folders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/folders', toValue(params), keyArgs] as const
}

export function getBBucketFoldersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options?: Parameters<ReturnType<typeof client.b>['folders']['get']>[0],
) {
  return {
    queryKey: computed(() => getBBucketFoldersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .b(toValue(params))
        .folders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.b>['folders']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.b>['folders']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBBucketFoldersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.b>['folders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBBucketFoldersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .b(toValue(params))
          .folders.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>) {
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
      const { data, error } = await client.b(toValue(params)).folders.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['folders']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['folders']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/folders/{folder}', toValue(params), toValue(params2), keyArgs] as const
}

export function getBBucketFoldersFolderQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['folders']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['folders']>['get']>[0],
) {
  return {
    queryKey: computed(() => getBBucketFoldersFolderQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .b(toValue(params))
        .folders(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['folders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['folders']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['folders']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBBucketFoldersFolderQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBBucketFoldersFolderQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .b(toValue(params))
          .folders(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['folders']>[0]>,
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
      const { data, error } = await client
        .b(toValue(params))
        .folders(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['folders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.b>['folders']>['renameTo']['folders']>[0]
  >,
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
        .b(toValue(params))
        .folders(toValue(params2))
        .renameTo.folders(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.b>['folders']>['renameTo']['folders']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options?: Parameters<ReturnType<typeof client.b>['iam']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/iam', toValue(params), keyArgs] as const
}

export function getBBucketIamQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options?: Parameters<ReturnType<typeof client.b>['iam']['get']>[0],
) {
  return {
    queryKey: computed(() => getBBucketIamQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .b(toValue(params))
        .iam.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBBucketIam<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.b>['iam']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['iam']['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.b>['iam']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.b>['iam']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBBucketIamQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.b>['iam']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBBucketIamQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .b(toValue(params))
          .iam.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutBBucketIamMutationKey() {
  return ['b', '/b/{bucket}/iam', 'PUT'] as const
}

export function getPutBBucketIamMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['iam']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>) {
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
      const { data, error } = await client.b(toValue(params)).iam.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBBucketIam<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['iam']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options: Parameters<ReturnType<typeof client.b>['iam']['testPermissions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/iam/testPermissions', toValue(params), keyArgs] as const
}

export function getBBucketIamTestPermissionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options: Parameters<ReturnType<typeof client.b>['iam']['testPermissions']['get']>[0],
) {
  return {
    queryKey: computed(() => getBBucketIamTestPermissionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .b(toValue(params))
        .iam.testPermissions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.b>['iam']['testPermissions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.b>['iam']['testPermissions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBBucketIamTestPermissionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBBucketIamTestPermissionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .b(toValue(params))
          .iam.testPermissions.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>) {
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
      const { data, error } = await client
        .b(toValue(params))
        .lockRetentionPolicy.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options?: Parameters<ReturnType<typeof client.b>['managedFolders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/managedFolders', toValue(params), keyArgs] as const
}

export function getBBucketManagedFoldersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options?: Parameters<ReturnType<typeof client.b>['managedFolders']['get']>[0],
) {
  return {
    queryKey: computed(() => getBBucketManagedFoldersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .b(toValue(params))
        .managedFolders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.b>['managedFolders']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.b>['managedFolders']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBBucketManagedFoldersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBBucketManagedFoldersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .b(toValue(params))
          .managedFolders.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>) {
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
      const { data, error } = await client.b(toValue(params)).managedFolders.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['managedFolders']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['managedFolders']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'b',
    '/b/{bucket}/managedFolders/{managedFolder}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBBucketManagedFoldersManagedFolderQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['managedFolders']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['managedFolders']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getBBucketManagedFoldersManagedFolderQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .b(toValue(params))
        .managedFolders(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['managedFolders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBBucketManagedFoldersManagedFolderQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBBucketManagedFoldersManagedFolderQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .b(toValue(params))
          .managedFolders(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['managedFolders']>[0]>,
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
      const { data, error } = await client
        .b(toValue(params))
        .managedFolders(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['managedFolders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.b>['managedFolders']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.b>['managedFolders']>['delete']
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['managedFolders']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'b',
    '/b/{bucket}/managedFolders/{managedFolder}/iam',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBBucketManagedFoldersManagedFolderIamQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['managedFolders']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getBBucketManagedFoldersManagedFolderIamQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .b(toValue(params))
        .managedFolders(toValue(params2))
        .iam.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['managedFolders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBBucketManagedFoldersManagedFolderIamQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBBucketManagedFoldersManagedFolderIamQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .b(toValue(params))
          .managedFolders(toValue(params2))
          .iam.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['managedFolders']>[0]>,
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
      const { data, error } = await client
        .b(toValue(params))
        .managedFolders(toValue(params2))
        .iam.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['managedFolders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['managedFolders']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['testPermissions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'b',
    '/b/{bucket}/managedFolders/{managedFolder}/iam/testPermissions',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBBucketManagedFoldersManagedFolderIamTestPermissionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['managedFolders']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['testPermissions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBBucketManagedFoldersManagedFolderIamTestPermissionsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .b(toValue(params))
        .managedFolders(toValue(params2))
        .iam.testPermissions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['managedFolders']>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getBBucketManagedFoldersManagedFolderIamTestPermissionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBBucketManagedFoldersManagedFolderIamTestPermissionsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .b(toValue(params))
          .managedFolders(toValue(params2))
          .iam.testPermissions.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBBucketNotificationConfigsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options?: Parameters<ReturnType<typeof client.b>['notificationConfigs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/notificationConfigs', toValue(params), keyArgs] as const
}

export function getBBucketNotificationConfigsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options?: Parameters<ReturnType<typeof client.b>['notificationConfigs']['get']>[0],
) {
  return {
    queryKey: computed(() => getBBucketNotificationConfigsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .b(toValue(params))
        .notificationConfigs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.b>['notificationConfigs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.b>['notificationConfigs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBBucketNotificationConfigsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBBucketNotificationConfigsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .b(toValue(params))
          .notificationConfigs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>) {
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
      const { data, error } = await client
        .b(toValue(params))
        .notificationConfigs.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['notificationConfigs']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'b',
    '/b/{bucket}/notificationConfigs/{notification}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBBucketNotificationConfigsNotificationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['notificationConfigs']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getBBucketNotificationConfigsNotificationQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .b(toValue(params))
        .notificationConfigs(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['notificationConfigs']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBBucketNotificationConfigsNotificationQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBBucketNotificationConfigsNotificationQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .b(toValue(params))
          .notificationConfigs(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['notificationConfigs']>[0]>,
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
        .b(toValue(params))
        .notificationConfigs(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['notificationConfigs']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options?: Parameters<ReturnType<typeof client.b>['o']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/o', toValue(params), keyArgs] as const
}

export function getBBucketOQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options?: Parameters<ReturnType<typeof client.b>['o']['get']>[0],
) {
  return {
    queryKey: computed(() => getBBucketOQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .b(toValue(params))
        .o.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBBucketO<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.b>['o']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['o']['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.b>['o']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.b>['o']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBBucketOQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.b>['o']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBBucketOQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .b(toValue(params))
          .o.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostBBucketOMutationKey() {
  return ['b', '/b/{bucket}/o', 'POST'] as const
}

export function getPostBBucketOMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['o']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>) {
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
      const { data, error } = await client.b(toValue(params)).o.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBBucketO<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['o']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>) {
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
      const { data, error } = await client.b(toValue(params)).o.bulkRestore.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>) {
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
      const { data, error } = await client.b(toValue(params)).o.watch.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['o']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/o/{object}', toValue(params), toValue(params2), keyArgs] as const
}

export function getBBucketOObjectQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['o']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['get']>[0],
) {
  return {
    queryKey: computed(() => getBBucketOObjectQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .b(toValue(params))
        .o(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['o']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBBucketOObjectQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBBucketOObjectQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .b(toValue(params))
          .o(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['o']>[0]>,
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
      const { data, error } = await client.b(toValue(params)).o(toValue(params2)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['o']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['o']>[0]>,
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
      const { data, error } = await client
        .b(toValue(params))
        .o(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['o']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['o']>[0]>,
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
      const { data, error } = await client
        .b(toValue(params))
        .o(toValue(params2))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['o']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['o']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/o/{object}/acl', toValue(params), toValue(params2), keyArgs] as const
}

export function getBBucketOObjectAclQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['o']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']['get']>[0],
) {
  return {
    queryKey: computed(() => getBBucketOObjectAclQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .b(toValue(params))
        .o(toValue(params2))
        .acl.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['o']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBBucketOObjectAclQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBBucketOObjectAclQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .b(toValue(params))
          .o(toValue(params2))
          .acl.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['o']>[0]>,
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
      const { data, error } = await client
        .b(toValue(params))
        .o(toValue(params2))
        .acl.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['o']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['o']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'b',
    '/b/{bucket}/o/{object}/acl/{entity}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getBBucketOObjectAclEntityQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['o']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['get']>[0],
) {
  return {
    queryKey: computed(() => getBBucketOObjectAclEntityQueryKey(params, params2, params3, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .b(toValue(params))
        .o(toValue(params2))
        .acl(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['o']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBBucketOObjectAclEntityQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBBucketOObjectAclEntityQueryKey(params, params2, params3, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .b(toValue(params))
          .o(toValue(params2))
          .acl(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['o']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']>[0]>,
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
      const { data, error } = await client
        .b(toValue(params))
        .o(toValue(params2))
        .acl(toValue(params3))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['o']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['o']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']>[0]>,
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
      const { data, error } = await client
        .b(toValue(params))
        .o(toValue(params2))
        .acl(toValue(params3))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['o']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['o']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']>[0]>,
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
      const { data, error } = await client
        .b(toValue(params))
        .o(toValue(params2))
        .acl(toValue(params3))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['o']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['o']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['iam']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/o/{object}/iam', toValue(params), toValue(params2), keyArgs] as const
}

export function getBBucketOObjectIamQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['o']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['iam']['get']>[0],
) {
  return {
    queryKey: computed(() => getBBucketOObjectIamQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .b(toValue(params))
        .o(toValue(params2))
        .iam.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['o']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBBucketOObjectIamQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBBucketOObjectIamQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .b(toValue(params))
          .o(toValue(params2))
          .iam.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['o']>[0]>,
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
      const { data, error } = await client
        .b(toValue(params))
        .o(toValue(params2))
        .iam.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['o']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['o']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.b>['o']>['iam']['testPermissions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'b',
    '/b/{bucket}/o/{object}/iam/testPermissions',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBBucketOObjectIamTestPermissionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['o']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.b>['o']>['iam']['testPermissions']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getBBucketOObjectIamTestPermissionsQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .b(toValue(params))
        .o(toValue(params2))
        .iam.testPermissions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['o']>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.b>['o']>['iam']['testPermissions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBBucketOObjectIamTestPermissionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBBucketOObjectIamTestPermissionsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .b(toValue(params))
          .o(toValue(params2))
          .iam.testPermissions.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['o']>[0]>,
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
      const { data, error } = await client
        .b(toValue(params))
        .o(toValue(params2))
        .restore.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['o']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options?: Parameters<ReturnType<typeof client.b>['operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/operations', toValue(params), keyArgs] as const
}

export function getBBucketOperationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options?: Parameters<ReturnType<typeof client.b>['operations']['get']>[0],
) {
  return {
    queryKey: computed(() => getBBucketOperationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .b(toValue(params))
        .operations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.b>['operations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.b>['operations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBBucketOperationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.b>['operations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBBucketOperationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .b(toValue(params))
          .operations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBBucketOperationsOperationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['operations']>[0]>,
) {
  return ['b', '/b/{bucket}/operations/{operationId}', toValue(params), toValue(params2)] as const
}

export function getBBucketOperationsOperationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['operations']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['operations']>['get']>[0],
) {
  return {
    queryKey: computed(() => getBBucketOperationsOperationIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .b(toValue(params))
        .operations(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['operations']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['operations']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['operations']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBBucketOperationsOperationIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBBucketOperationsOperationIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .b(toValue(params))
          .operations(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['operations']>[0]>,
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
      const { data, error } = await client
        .b(toValue(params))
        .operations(toValue(params2))
        .cancel.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['operations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['o']>[0]>,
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
      const { data, error } = await client
        .b(toValue(params))
        .o(toValue(params2))
        .compose.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['o']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['o']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.b>['o']>['copyTo']['b']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['copyTo']['b']>['o']>[0]
  >,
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
        .b(toValue(params))
        .o(toValue(params2))
        .copyTo.b(toValue(params3))
        .o(toValue(params4))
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['o']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.b>['o']>['copyTo']['b']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['copyTo']['b']>['o']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['o']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.b>['o']>['rewriteTo']['b']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['rewriteTo']['b']>['o']>[0]
  >,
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
        .b(toValue(params))
        .o(toValue(params2))
        .rewriteTo.b(toValue(params3))
        .o(toValue(params4))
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
  params: MaybeRefOrGetter<Parameters<typeof client.b>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.b>['o']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.b>['o']>['rewriteTo']['b']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['rewriteTo']['b']>['o']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.channels.stop.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.channels.stop.post>[0]
            options?: Parameters<typeof client.channels.stop.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['hmacKeys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{projectId}/hmacKeys', toValue(params), keyArgs] as const
}

export function getProjectsProjectIdHmacKeysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['hmacKeys']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdHmacKeysQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .hmacKeys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['hmacKeys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['hmacKeys']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdHmacKeysQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdHmacKeysQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .hmacKeys.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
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
      const { data, error } = await client.projects(toValue(params)).hmacKeys.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['hmacKeys']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{projectId}/hmacKeys/{accessId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getProjectsProjectIdHmacKeysAccessIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['hmacKeys']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getProjectsProjectIdHmacKeysAccessIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .hmacKeys(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['hmacKeys']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdHmacKeysAccessIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getProjectsProjectIdHmacKeysAccessIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .hmacKeys(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['hmacKeys']>[0]>,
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
      const { data, error } = await client
        .projects(toValue(params))
        .hmacKeys(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['hmacKeys']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['put']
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['hmacKeys']>[0]>,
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
      const { data, error } = await client
        .projects(toValue(params))
        .hmacKeys(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['hmacKeys']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['delete']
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['serviceAccount']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{projectId}/serviceAccount', toValue(params), keyArgs] as const
}

export function getProjectsProjectIdServiceAccountQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['serviceAccount']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdServiceAccountQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .serviceAccount.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['serviceAccount']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['serviceAccount']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdServiceAccountQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdServiceAccountQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .serviceAccount.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
