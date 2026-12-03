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

export function getVaultKey() {
  return ['vault'] as const
}

export function getVaultAuthorizeServiceIdApplicationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.vault.authorize>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vault.authorize>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.vault.authorize>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'vault',
    '/vault/authorize/{service_id}/{application_id}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getVaultAuthorizeServiceIdApplicationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.vault.authorize>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vault.authorize>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.vault.authorize>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getVaultAuthorizeServiceIdApplicationIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.vault
        .authorize(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVaultAuthorizeServiceIdApplicationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.authorize>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.authorize>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.vault.authorize>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vault.authorize>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.authorize>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.authorize>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVaultAuthorizeServiceIdApplicationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.vault.authorize>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVaultAuthorizeServiceIdApplicationIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.vault
          .authorize(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVaultCallbackQueryKey(options: Parameters<typeof client.vault.callback.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vault', '/vault/callback', keyArgs] as const
}

export function getVaultCallbackQueryOptions(
  options: Parameters<typeof client.vault.callback.get>[0],
) {
  return {
    queryKey: getVaultCallbackQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.vault.callback.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVaultCallback<
  TData = Extract<Awaited<ReturnType<typeof client.vault.callback.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vault.callback.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.vault.callback.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.vault.callback.get>>, { error: null }>['data'],
          ReturnType<typeof getVaultCallbackQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.vault.callback.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getVaultCallbackQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.vault.callback.get({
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

export function getVaultConnectionsQueryKey(
  options: Parameters<typeof client.vault.connections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vault', '/vault/connections', keyArgs] as const
}

export function getVaultConnectionsQueryOptions(
  options: Parameters<typeof client.vault.connections.get>[0],
) {
  return {
    queryKey: getVaultConnectionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.vault.connections.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVaultConnections<
  TData = Extract<
    Awaited<ReturnType<typeof client.vault.connections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vault.connections.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.vault.connections.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.vault.connections.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVaultConnectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.vault.connections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getVaultConnectionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.vault.connections.get({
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

export function getVaultConnectionsUnifiedApiServiceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.vault.connections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vault.connections>>[0]>,
) {
  return [
    'vault',
    '/vault/connections/{unified_api}/{service_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getVaultConnectionsUnifiedApiServiceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.vault.connections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vault.connections>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['get']>[0],
) {
  return {
    queryKey: computed(() => getVaultConnectionsUnifiedApiServiceIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.vault
        .connections(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVaultConnectionsUnifiedApiServiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.vault.connections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vault.connections>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVaultConnectionsUnifiedApiServiceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVaultConnectionsUnifiedApiServiceIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.vault
          .connections(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostVaultConnectionsUnifiedApiServiceIdMutationKey() {
  return ['vault', '/vault/connections/{unified_api}/{service_id}', 'POST'] as const
}

export function getPostVaultConnectionsUnifiedApiServiceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.vault.connections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vault.connections>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVaultConnectionsUnifiedApiServiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vault
        .connections(toValue(params))(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVaultConnectionsUnifiedApiServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.vault.connections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vault.connections>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['post']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVaultConnectionsUnifiedApiServiceIdMutationOptions<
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

export function getDeleteVaultConnectionsUnifiedApiServiceIdMutationKey() {
  return ['vault', '/vault/connections/{unified_api}/{service_id}', 'DELETE'] as const
}

export function getDeleteVaultConnectionsUnifiedApiServiceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.vault.connections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vault.connections>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVaultConnectionsUnifiedApiServiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vault
        .connections(toValue(params))(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVaultConnectionsUnifiedApiServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.vault.connections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vault.connections>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['delete']>[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.vault.connections>>['delete']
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
  const mutationDefaults = getDeleteVaultConnectionsUnifiedApiServiceIdMutationOptions<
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

export function getPatchVaultConnectionsUnifiedApiServiceIdMutationKey() {
  return ['vault', '/vault/connections/{unified_api}/{service_id}', 'PATCH'] as const
}

export function getPatchVaultConnectionsUnifiedApiServiceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.vault.connections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vault.connections>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['patch']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchVaultConnectionsUnifiedApiServiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vault
        .connections(toValue(params))(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchVaultConnectionsUnifiedApiServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.vault.connections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vault.connections>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['patch']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchVaultConnectionsUnifiedApiServiceIdMutationOptions<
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

export function getPostVaultConnectionsUnifiedApiServiceIdImportMutationKey() {
  return ['vault', '/vault/connections/{unified_api}/{service_id}/import', 'POST'] as const
}

export function getPostVaultConnectionsUnifiedApiServiceIdImportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['import']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.vault.connections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vault.connections>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['import']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['import']['post']>[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.vault.connections>>['import']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVaultConnectionsUnifiedApiServiceIdImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vault
        .connections(toValue(params))(toValue(params2))
        .import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVaultConnectionsUnifiedApiServiceIdImport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['import']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.vault.connections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vault.connections>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['import']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.vault.connections>>['import']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.vault.connections>>['import']['post']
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
  const mutationDefaults = getPostVaultConnectionsUnifiedApiServiceIdImportMutationOptions<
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

export function getPostVaultConnectionsUnifiedApiServiceIdTokenMutationKey() {
  return ['vault', '/vault/connections/{unified_api}/{service_id}/token', 'POST'] as const
}

export function getPostVaultConnectionsUnifiedApiServiceIdTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['token']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.vault.connections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vault.connections>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['token']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['token']['post']>[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.vault.connections>>['token']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVaultConnectionsUnifiedApiServiceIdTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vault
        .connections(toValue(params))(toValue(params2))
        .token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVaultConnectionsUnifiedApiServiceIdToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['token']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.vault.connections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vault.connections>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['token']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.vault.connections>>['token']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.vault.connections>>['token']['post']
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
  const mutationDefaults = getPostVaultConnectionsUnifiedApiServiceIdTokenMutationOptions<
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

export function getVaultConnectionsUnifiedApiServiceIdResourceConfigQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.vault.connections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vault.connections>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.vault.connections>>>[0]>,
) {
  return [
    'vault',
    '/vault/connections/{unified_api}/{service_id}/{resource}/config',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getVaultConnectionsUnifiedApiServiceIdResourceConfigQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.vault.connections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vault.connections>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.vault.connections>>>[0]>,
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getVaultConnectionsUnifiedApiServiceIdResourceConfigQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.vault
        .connections(toValue(params))(toValue(params2))(toValue(params3))
        .config.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVaultConnectionsUnifiedApiServiceIdResourceConfig<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.vault.connections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vault.connections>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.vault.connections>>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getVaultConnectionsUnifiedApiServiceIdResourceConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVaultConnectionsUnifiedApiServiceIdResourceConfigQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.vault
          .connections(toValue(params))(toValue(params2))(toValue(params3))
          .config.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchVaultConnectionsUnifiedApiServiceIdResourceConfigMutationKey() {
  return [
    'vault',
    '/vault/connections/{unified_api}/{service_id}/{resource}/config',
    'PATCH',
  ] as const
}

export function getPatchVaultConnectionsUnifiedApiServiceIdResourceConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.vault.connections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vault.connections>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.vault.connections>>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['patch']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchVaultConnectionsUnifiedApiServiceIdResourceConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vault
        .connections(toValue(params))(toValue(params2))(toValue(params3))
        .config.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchVaultConnectionsUnifiedApiServiceIdResourceConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.vault.connections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vault.connections>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.vault.connections>>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.vault.connections>>
                >['config']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['patch']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['patch']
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
  const mutationDefaults = getPatchVaultConnectionsUnifiedApiServiceIdResourceConfigMutationOptions<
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

export function getVaultConsumersQueryKey(
  options: Parameters<typeof client.vault.consumers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vault', '/vault/consumers', keyArgs] as const
}

export function getVaultConsumersQueryOptions(
  options: Parameters<typeof client.vault.consumers.get>[0],
) {
  return {
    queryKey: getVaultConsumersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.vault.consumers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVaultConsumers<
  TData = Extract<Awaited<ReturnType<typeof client.vault.consumers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vault.consumers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.vault.consumers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.vault.consumers.get>>, { error: null }>['data'],
          ReturnType<typeof getVaultConsumersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.vault.consumers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getVaultConsumersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.vault.consumers.get({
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

export function getPostVaultConsumersMutationKey() {
  return ['vault', '/vault/consumers', 'POST'] as const
}

export function getPostVaultConsumersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.vault.consumers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.vault.consumers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.vault.consumers.post>[0]
      options: Parameters<typeof client.vault.consumers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVaultConsumersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vault.consumers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVaultConsumers<
  TError = Exclude<Awaited<ReturnType<typeof client.vault.consumers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.vault.consumers.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.vault.consumers.post>[0]
            options: Parameters<typeof client.vault.consumers.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVaultConsumersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVaultConsumersConsumerIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.vault.consumers>[0]>,
) {
  return ['vault', '/vault/consumers/{consumer_id}', toValue(params)] as const
}

export function getVaultConsumersConsumerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.vault.consumers>[0]>,
  options: Parameters<ReturnType<typeof client.vault.consumers>['get']>[0],
) {
  return {
    queryKey: computed(() => getVaultConsumersConsumerIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.vault
        .consumers(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVaultConsumersConsumerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.vault.consumers>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVaultConsumersConsumerIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.vault.consumers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVaultConsumersConsumerIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.vault
          .consumers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteVaultConsumersConsumerIdMutationKey() {
  return ['vault', '/vault/consumers/{consumer_id}', 'DELETE'] as const
}

export function getDeleteVaultConsumersConsumerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.vault.consumers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.vault.consumers>['delete']>[0]
      options: Parameters<ReturnType<typeof client.vault.consumers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVaultConsumersConsumerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vault.consumers(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVaultConsumersConsumerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.vault.consumers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.vault.consumers>['delete']>[0]
            options: Parameters<ReturnType<typeof client.vault.consumers>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVaultConsumersConsumerIdMutationOptions<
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

export function getPatchVaultConsumersConsumerIdMutationKey() {
  return ['vault', '/vault/consumers/{consumer_id}', 'PATCH'] as const
}

export function getPatchVaultConsumersConsumerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.vault.consumers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.vault.consumers>['patch']>[0]
      options: Parameters<ReturnType<typeof client.vault.consumers>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchVaultConsumersConsumerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vault.consumers(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchVaultConsumersConsumerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.vault.consumers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.vault.consumers>['patch']>[0]
            options: Parameters<ReturnType<typeof client.vault.consumers>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchVaultConsumersConsumerIdMutationOptions<TError, TOnMutateResult>(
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

export function getVaultConsumersConsumerIdStatsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.vault.consumers>[0]>,
  options: Parameters<ReturnType<typeof client.vault.consumers>['stats']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vault', '/vault/consumers/{consumer_id}/stats', toValue(params), keyArgs] as const
}

export function getVaultConsumersConsumerIdStatsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.vault.consumers>[0]>,
  options: Parameters<ReturnType<typeof client.vault.consumers>['stats']['get']>[0],
) {
  return {
    queryKey: computed(() => getVaultConsumersConsumerIdStatsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.vault
        .consumers(toValue(params))
        .stats.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVaultConsumersConsumerIdStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['stats']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.vault.consumers>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['stats']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['stats']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVaultConsumersConsumerIdStatsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.vault.consumers>['stats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVaultConsumersConsumerIdStatsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.vault
          .consumers(toValue(params))
          .stats.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVaultLogsQueryKey(options: Parameters<typeof client.vault.logs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vault', '/vault/logs', keyArgs] as const
}

export function getVaultLogsQueryOptions(options: Parameters<typeof client.vault.logs.get>[0]) {
  return {
    queryKey: getVaultLogsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.vault.logs.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVaultLogs<
  TData = Extract<Awaited<ReturnType<typeof client.vault.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vault.logs.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.vault.logs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.vault.logs.get>>, { error: null }>['data'],
          ReturnType<typeof getVaultLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.vault.logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getVaultLogsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.vault.logs.get({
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

export function getVaultRevokeServiceIdApplicationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.vault.revoke>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vault.revoke>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.vault.revoke>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'vault',
    '/vault/revoke/{service_id}/{application_id}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getVaultRevokeServiceIdApplicationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.vault.revoke>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vault.revoke>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.vault.revoke>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getVaultRevokeServiceIdApplicationIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.vault
        .revoke(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVaultRevokeServiceIdApplicationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.revoke>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.revoke>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.vault.revoke>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vault.revoke>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.revoke>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.revoke>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVaultRevokeServiceIdApplicationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.vault.revoke>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVaultRevokeServiceIdApplicationIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.vault
          .revoke(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostVaultSessionsMutationKey() {
  return ['vault', '/vault/sessions', 'POST'] as const
}

export function getPostVaultSessionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.vault.sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.vault.sessions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.vault.sessions.post>[0]
      options: Parameters<typeof client.vault.sessions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVaultSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vault.sessions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVaultSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.vault.sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.vault.sessions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.vault.sessions.post>[0]
            options: Parameters<typeof client.vault.sessions.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVaultSessionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
