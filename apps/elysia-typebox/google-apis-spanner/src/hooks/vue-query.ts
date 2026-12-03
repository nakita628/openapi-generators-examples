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

export function getV1Key() {
  return ['v1'] as const
}

export function getDeleteV1DatabaseMutationKey() {
  return ['v1', '/v1/{database}', 'DELETE'] as const
}

export function getDeleteV1DatabaseMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1DatabaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1Database<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1DatabaseMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1DatabaseDdlQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
) {
  return ['v1', '/v1/{database}/ddl', toValue(params)] as const
}

export function getV1DatabaseDdlQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['ddl']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DatabaseDdlQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .ddl.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DatabaseDdl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['ddl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['ddl']['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['ddl']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['ddl']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DatabaseDdlQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['ddl']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DatabaseDdlQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .ddl.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchV1DatabaseDdlMutationKey() {
  return ['v1', '/v1/{database}/ddl', 'PATCH'] as const
}

export function getPatchV1DatabaseDdlMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['ddl']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['ddl']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['ddl']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['ddl']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1DatabaseDdlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(toValue(params)).ddl.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1DatabaseDdl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['ddl']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['ddl']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1>['ddl']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['ddl']['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1DatabaseDdlMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1DatabaseSessionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['sessions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{database}/sessions', toValue(params), keyArgs] as const
}

export function getV1DatabaseSessionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['sessions']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DatabaseSessionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .sessions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DatabaseSessions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['sessions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['sessions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['sessions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DatabaseSessionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['sessions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DatabaseSessionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .sessions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1DatabaseSessionsMutationKey() {
  return ['v1', '/v1/{database}/sessions', 'POST'] as const
}

export function getPostV1DatabaseSessionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['sessions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['sessions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['sessions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['sessions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DatabaseSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(toValue(params)).sessions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1DatabaseSessions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['sessions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['sessions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1>['sessions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['sessions']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1DatabaseSessionsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1DatabaseSessionsBatchCreateMutationKey() {
  return ['v1', '/v1/{database}/sessions:batchCreate', 'POST'] as const
}

export function getPostV1DatabaseSessionsBatchCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['sessions:batchCreate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['sessions:batchCreate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['sessions:batchCreate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['sessions:batchCreate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DatabaseSessionsBatchCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1(toValue(params))
        ['sessions:batchCreate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1DatabaseSessionsBatchCreate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['sessions:batchCreate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['sessions:batchCreate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1>['sessions:batchCreate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['sessions:batchCreate']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1DatabaseSessionsBatchCreateMutationOptions<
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

export function getV1NameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{name}', toValue(params), keyArgs] as const
}

export function getV1NameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1NameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1NameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1NameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1NameMutationKey() {
  return ['v1', '/v1/{name}', 'DELETE'] as const
}

export function getDeleteV1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1NameMutationKey() {
  return ['v1', '/v1/{name}', 'PATCH'] as const
}

export function getPatchV1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1NameScansQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['scans']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{name}/scans', toValue(params), keyArgs] as const
}

export function getV1NameScansQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['scans']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1NameScansQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .scans.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1NameScans<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['scans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['scans']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['scans']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['scans']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1NameScansQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['scans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1NameScansQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .scans.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ParentQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}', toValue(params), keyArgs] as const
}

export function getV1ParentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ParentQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1Parent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ParentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ParentQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ParentBackupOperationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['backupOperations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/backupOperations', toValue(params), keyArgs] as const
}

export function getV1ParentBackupOperationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['backupOperations']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ParentBackupOperationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .backupOperations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ParentBackupOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['backupOperations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['backupOperations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['backupOperations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['backupOperations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ParentBackupOperationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['backupOperations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ParentBackupOperationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .backupOperations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ParentBackupsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['backups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/backups', toValue(params), keyArgs] as const
}

export function getV1ParentBackupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['backups']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ParentBackupsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .backups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ParentBackups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['backups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['backups']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['backups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['backups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ParentBackupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['backups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ParentBackupsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .backups.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ParentBackupsMutationKey() {
  return ['v1', '/v1/{parent}/backups', 'POST'] as const
}

export function getPostV1ParentBackupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['backups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['backups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['backups']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['backups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ParentBackupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(toValue(params)).backups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ParentBackups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['backups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['backups']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1>['backups']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['backups']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ParentBackupsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1ParentBackupsCopyMutationKey() {
  return ['v1', '/v1/{parent}/backups:copy', 'POST'] as const
}

export function getPostV1ParentBackupsCopyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['backups:copy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['backups:copy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['backups:copy']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['backups:copy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ParentBackupsCopyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(toValue(params))['backups:copy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ParentBackupsCopy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['backups:copy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['backups:copy']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1>['backups:copy']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['backups:copy']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ParentBackupsCopyMutationOptions<TError, TOnMutateResult>(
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

export function getV1ParentDatabaseOperationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['databaseOperations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/databaseOperations', toValue(params), keyArgs] as const
}

export function getV1ParentDatabaseOperationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['databaseOperations']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ParentDatabaseOperationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .databaseOperations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ParentDatabaseOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['databaseOperations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['databaseOperations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['databaseOperations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['databaseOperations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ParentDatabaseOperationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['databaseOperations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ParentDatabaseOperationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .databaseOperations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ParentDatabaseRolesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['databaseRoles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/databaseRoles', toValue(params), keyArgs] as const
}

export function getV1ParentDatabaseRolesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['databaseRoles']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ParentDatabaseRolesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .databaseRoles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ParentDatabaseRoles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['databaseRoles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['databaseRoles']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['databaseRoles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['databaseRoles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ParentDatabaseRolesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['databaseRoles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ParentDatabaseRolesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .databaseRoles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ParentDatabasesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['databases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/databases', toValue(params), keyArgs] as const
}

export function getV1ParentDatabasesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['databases']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ParentDatabasesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .databases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ParentDatabases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['databases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['databases']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['databases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['databases']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ParentDatabasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['databases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ParentDatabasesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .databases.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ParentDatabasesMutationKey() {
  return ['v1', '/v1/{parent}/databases', 'POST'] as const
}

export function getPostV1ParentDatabasesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['databases']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['databases']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['databases']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['databases']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ParentDatabasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(toValue(params)).databases.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ParentDatabases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['databases']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['databases']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1>['databases']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['databases']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ParentDatabasesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1ParentDatabasesRestoreMutationKey() {
  return ['v1', '/v1/{parent}/databases:restore', 'POST'] as const
}

export function getPostV1ParentDatabasesRestoreMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['databases:restore']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['databases:restore']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['databases:restore']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['databases:restore']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ParentDatabasesRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1(toValue(params))
        ['databases:restore'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ParentDatabasesRestore<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['databases:restore']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['databases:restore']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1>['databases:restore']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['databases:restore']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ParentDatabasesRestoreMutationOptions<TError, TOnMutateResult>(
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

export function getV1ParentInstanceConfigOperationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['instanceConfigOperations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/instanceConfigOperations', toValue(params), keyArgs] as const
}

export function getV1ParentInstanceConfigOperationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['instanceConfigOperations']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ParentInstanceConfigOperationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .instanceConfigOperations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ParentInstanceConfigOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['instanceConfigOperations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['instanceConfigOperations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['instanceConfigOperations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['instanceConfigOperations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ParentInstanceConfigOperationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['instanceConfigOperations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ParentInstanceConfigOperationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .instanceConfigOperations.get({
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

export function getV1ParentInstanceConfigsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['instanceConfigs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/instanceConfigs', toValue(params), keyArgs] as const
}

export function getV1ParentInstanceConfigsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['instanceConfigs']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ParentInstanceConfigsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .instanceConfigs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ParentInstanceConfigs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['instanceConfigs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['instanceConfigs']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['instanceConfigs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['instanceConfigs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ParentInstanceConfigsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['instanceConfigs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ParentInstanceConfigsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .instanceConfigs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ParentInstanceConfigsMutationKey() {
  return ['v1', '/v1/{parent}/instanceConfigs', 'POST'] as const
}

export function getPostV1ParentInstanceConfigsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['instanceConfigs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['instanceConfigs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['instanceConfigs']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['instanceConfigs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ParentInstanceConfigsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(toValue(params)).instanceConfigs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ParentInstanceConfigs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['instanceConfigs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['instanceConfigs']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1>['instanceConfigs']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['instanceConfigs']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ParentInstanceConfigsMutationOptions<TError, TOnMutateResult>(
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

export function getV1ParentInstancesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['instances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/instances', toValue(params), keyArgs] as const
}

export function getV1ParentInstancesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['instances']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ParentInstancesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .instances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ParentInstances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['instances']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['instances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['instances']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ParentInstancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['instances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ParentInstancesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .instances.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ParentInstancesMutationKey() {
  return ['v1', '/v1/{parent}/instances', 'POST'] as const
}

export function getPostV1ParentInstancesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['instances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['instances']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['instances']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['instances']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ParentInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(toValue(params)).instances.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ParentInstances<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['instances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['instances']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1>['instances']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['instances']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ParentInstancesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
