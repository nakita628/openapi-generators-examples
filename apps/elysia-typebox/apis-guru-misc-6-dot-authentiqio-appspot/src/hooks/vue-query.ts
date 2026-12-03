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

export function getKeyKey() {
  return ['key'] as const
}

export function getLoginKey() {
  return ['login'] as const
}

export function getScopeKey() {
  return ['scope'] as const
}

export function getPostKeyMutationKey() {
  return ['key', '/key', 'POST'] as const
}

export function getPostKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.key.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.key.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.key.post>[0]
      options?: Parameters<typeof client.key.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.key.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKey<
  TError = Exclude<Awaited<ReturnType<typeof client.key.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.key.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.key.post>[0]
            options?: Parameters<typeof client.key.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKeyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteKeyMutationKey() {
  return ['key', '/key', 'DELETE'] as const
}

export function getDeleteKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.key.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.key.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.key.delete>[0]
      options: Parameters<typeof client.key.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.key.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteKey<
  TError = Exclude<Awaited<ReturnType<typeof client.key.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.key.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.key.delete>[0]
            options: Parameters<typeof client.key.delete>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteKeyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKeyPKQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.key>[0]>) {
  return ['key', '/key/{PK}', toValue(params)] as const
}

export function getKeyPKQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.key>[0]>,
  options?: Parameters<ReturnType<typeof client.key>['get']>[0],
) {
  return {
    queryKey: computed(() => getKeyPKQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .key(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKeyPK<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.key>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.key>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.key>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.key>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.key>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKeyPKQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.key>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKeyPKQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .key(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutKeyPKMutationKey() {
  return ['key', '/key/{PK}', 'PUT'] as const
}

export function getPutKeyPKMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.key>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.key>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.key>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.key>['put']>[0]
      options?: Parameters<ReturnType<typeof client.key>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKeyPKMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.key(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKeyPK<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.key>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.key>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.key>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.key>['put']>[0]
            options?: Parameters<ReturnType<typeof client.key>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKeyPKMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostKeyPKMutationKey() {
  return ['key', '/key/{PK}', 'POST'] as const
}

export function getPostKeyPKMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.key>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.key>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.key>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.key>['post']>[0]
      options?: Parameters<ReturnType<typeof client.key>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKeyPKMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.key(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKeyPK<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.key>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.key>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.key>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.key>['post']>[0]
            options?: Parameters<ReturnType<typeof client.key>['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKeyPKMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteKeyPKMutationKey() {
  return ['key', '/key/{PK}', 'DELETE'] as const
}

export function getDeleteKeyPKMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.key>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.key>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.key>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.key>['delete']>[0]
      options: Parameters<ReturnType<typeof client.key>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteKeyPKMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.key(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteKeyPK<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.key>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.key>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.key>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.key>['delete']>[0]
            options: Parameters<ReturnType<typeof client.key>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteKeyPKMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHeadKeyPKQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.key>[0]>) {
  return ['key', '/key/{PK}', toValue(params)] as const
}

export function getHeadKeyPKQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.key>[0]>,
  options?: Parameters<ReturnType<typeof client.key>['head']>[0],
) {
  return {
    queryKey: computed(() => getHeadKeyPKQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .key(toValue(params))
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHeadKeyPK<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.key>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.key>['head']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.key>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.key>['head']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.key>['head']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHeadKeyPKQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.key>['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHeadKeyPKQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .key(toValue(params))
          .head({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostLoginMutationKey() {
  return ['login', '/login', 'POST'] as const
}

export function getPostLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.login.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.login.post>[0]
      options: Parameters<typeof client.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.login.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.login.post>[0]
            options: Parameters<typeof client.login.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostScopeMutationKey() {
  return ['scope', '/scope', 'POST'] as const
}

export function getPostScopeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.scope.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.scope.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.scope.post>[0]
      options?: Parameters<typeof client.scope.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostScopeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scope.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostScope<
  TError = Exclude<Awaited<ReturnType<typeof client.scope.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.scope.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.scope.post>[0]
            options?: Parameters<typeof client.scope.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostScopeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getScopeJobQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.scope>[0]>) {
  return ['scope', '/scope/{job}', toValue(params)] as const
}

export function getScopeJobQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.scope>[0]>,
  options?: Parameters<ReturnType<typeof client.scope>['get']>[0],
) {
  return {
    queryKey: computed(() => getScopeJobQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .scope(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useScopeJob<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scope>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scope>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.scope>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scope>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scope>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getScopeJobQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scope>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getScopeJobQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .scope(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutScopeJobMutationKey() {
  return ['scope', '/scope/{job}', 'PUT'] as const
}

export function getPutScopeJobMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scope>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.scope>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.scope>['put']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.scope>['put']>[0]
      options?: Parameters<ReturnType<typeof client.scope>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutScopeJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scope(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutScopeJob<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scope>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.scope>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scope>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.scope>['put']>[0]
            options?: Parameters<ReturnType<typeof client.scope>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutScopeJobMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostScopeJobMutationKey() {
  return ['scope', '/scope/{job}', 'POST'] as const
}

export function getPostScopeJobMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scope>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.scope>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.scope>['post']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.scope>['post']>[0]
      options?: Parameters<ReturnType<typeof client.scope>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostScopeJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scope(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostScopeJob<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scope>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.scope>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scope>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.scope>['post']>[0]
            options?: Parameters<ReturnType<typeof client.scope>['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostScopeJobMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteScopeJobMutationKey() {
  return ['scope', '/scope/{job}', 'DELETE'] as const
}

export function getDeleteScopeJobMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scope>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.scope>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scope>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.scope>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.scope>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteScopeJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scope(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteScopeJob<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scope>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.scope>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scope>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.scope>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.scope>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteScopeJobMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHeadScopeJobQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.scope>[0]>,
) {
  return ['scope', '/scope/{job}', toValue(params)] as const
}

export function getHeadScopeJobQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.scope>[0]>,
  options?: Parameters<ReturnType<typeof client.scope>['head']>[0],
) {
  return {
    queryKey: computed(() => getHeadScopeJobQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .scope(toValue(params))
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHeadScopeJob<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scope>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scope>['head']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.scope>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scope>['head']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scope>['head']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHeadScopeJobQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scope>['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHeadScopeJobQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .scope(toValue(params))
          .head({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
