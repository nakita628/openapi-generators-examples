import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getVaultKey() {
  return ['vault'] as const
}

export function getVaultAuthorizeServiceIdApplicationIdQueryKey(
  params: Parameters<typeof client.vault.authorize>[0],
  params2: Parameters<ReturnType<typeof client.vault.authorize>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.vault.authorize>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'vault',
    '/vault/authorize/{service_id}/{application_id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getVaultAuthorizeServiceIdApplicationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.authorize>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.authorize>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vault.authorize>[0],
  params2: Parameters<ReturnType<typeof client.vault.authorize>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.vault.authorize>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.authorize>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVaultAuthorizeServiceIdApplicationIdQueryKey>
  >({
    queryKey: getVaultAuthorizeServiceIdApplicationIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.vault
        .authorize(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVaultAuthorizeServiceIdApplicationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.authorize>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.authorize>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.vault.authorize>[0],
  params2: () => Parameters<ReturnType<typeof client.vault.authorize>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.authorize>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVaultAuthorizeServiceIdApplicationIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.vault.authorize>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVaultAuthorizeServiceIdApplicationIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getVaultCallbackQueryKey(options: Parameters<typeof client.vault.callback.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vault', '/vault/callback', keyArgs] as const
}

export function getVaultCallbackQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.vault.callback.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vault.callback.get>>['error'], null>,
>(options: Parameters<typeof client.vault.callback.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.vault.callback.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVaultCallbackQueryKey>
  >({
    queryKey: getVaultCallbackQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.vault.callback.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVaultCallback<
  TData = Extract<Awaited<ReturnType<typeof client.vault.callback.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vault.callback.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.vault.callback.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getVaultCallbackQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.vault.callback.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getVaultCallbackQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getVaultConnectionsQueryKey(
  options: Parameters<typeof client.vault.connections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vault', '/vault/connections', keyArgs] as const
}

export function getVaultConnectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.vault.connections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vault.connections.get>>['error'], null>,
>(options: Parameters<typeof client.vault.connections.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.vault.connections.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVaultConnectionsQueryKey>
  >({
    queryKey: getVaultConnectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.vault.connections.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVaultConnections<
  TData = Extract<
    Awaited<ReturnType<typeof client.vault.connections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vault.connections.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.vault.connections.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVaultConnectionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.vault.connections.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getVaultConnectionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getVaultConnectionsUnifiedApiServiceIdQueryKey(
  params: Parameters<typeof client.vault.connections>[0],
  params2: Parameters<ReturnType<typeof client.vault.connections>>[0],
) {
  return ['vault', '/vault/connections/{unified_api}/{service_id}', params, params2] as const
}

export function getVaultConnectionsUnifiedApiServiceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vault.connections>[0],
  params2: Parameters<ReturnType<typeof client.vault.connections>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVaultConnectionsUnifiedApiServiceIdQueryKey>
  >({
    queryKey: getVaultConnectionsUnifiedApiServiceIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.vault
        .connections(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVaultConnectionsUnifiedApiServiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.vault.connections>[0],
  params2: () => Parameters<ReturnType<typeof client.vault.connections>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVaultConnectionsUnifiedApiServiceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVaultConnectionsUnifiedApiServiceIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.vault.connections>[0],
  params2: Parameters<ReturnType<typeof client.vault.connections>>[0],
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
      const { data, error } = await client.vault.connections(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVaultConnectionsUnifiedApiServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.vault.connections>[0],
  params2: () => Parameters<ReturnType<typeof client.vault.connections>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostVaultConnectionsUnifiedApiServiceIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.vault.connections>[0],
  params2: Parameters<ReturnType<typeof client.vault.connections>>[0],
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
      const { data, error } = await client.vault.connections(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteVaultConnectionsUnifiedApiServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.vault.connections>[0],
  params2: () => Parameters<ReturnType<typeof client.vault.connections>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteVaultConnectionsUnifiedApiServiceIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.vault.connections>[0],
  params2: Parameters<ReturnType<typeof client.vault.connections>>[0],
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
      const { data, error } = await client.vault.connections(params)(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchVaultConnectionsUnifiedApiServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.vault.connections>[0],
  params2: () => Parameters<ReturnType<typeof client.vault.connections>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchVaultConnectionsUnifiedApiServiceIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.vault.connections>[0],
  params2: Parameters<ReturnType<typeof client.vault.connections>>[0],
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
        .connections(params)(params2)
        .import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVaultConnectionsUnifiedApiServiceIdImport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['import']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.vault.connections>[0],
  params2: () => Parameters<ReturnType<typeof client.vault.connections>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostVaultConnectionsUnifiedApiServiceIdImportMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.vault.connections>[0],
  params2: Parameters<ReturnType<typeof client.vault.connections>>[0],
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
        .connections(params)(params2)
        .token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVaultConnectionsUnifiedApiServiceIdToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['token']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.vault.connections>[0],
  params2: () => Parameters<ReturnType<typeof client.vault.connections>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostVaultConnectionsUnifiedApiServiceIdTokenMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVaultConnectionsUnifiedApiServiceIdResourceConfigQueryKey(
  params: Parameters<typeof client.vault.connections>[0],
  params2: Parameters<ReturnType<typeof client.vault.connections>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>>[0],
) {
  return [
    'vault',
    '/vault/connections/{unified_api}/{service_id}/{resource}/config',
    params,
    params2,
    params3,
  ] as const
}

export function getVaultConnectionsUnifiedApiServiceIdResourceConfigQueryOptions<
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
  params: Parameters<typeof client.vault.connections>[0],
  params2: Parameters<ReturnType<typeof client.vault.connections>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>>[0],
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getVaultConnectionsUnifiedApiServiceIdResourceConfigQueryKey>
  >({
    queryKey: getVaultConnectionsUnifiedApiServiceIdResourceConfigQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.vault
        .connections(params)(params2)(params3)
        .config.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVaultConnectionsUnifiedApiServiceIdResourceConfig<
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
  params: () => Parameters<typeof client.vault.connections>[0],
  params2: () => Parameters<ReturnType<typeof client.vault.connections>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.vault.connections>>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getVaultConnectionsUnifiedApiServiceIdResourceConfigQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVaultConnectionsUnifiedApiServiceIdResourceConfigQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.vault.connections>[0],
  params2: Parameters<ReturnType<typeof client.vault.connections>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>>[0],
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
        .connections(params)(params2)(params3)
        .config.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchVaultConnectionsUnifiedApiServiceIdResourceConfig<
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
  params: () => Parameters<typeof client.vault.connections>[0],
  params2: () => Parameters<ReturnType<typeof client.vault.connections>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.vault.connections>>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPatchVaultConnectionsUnifiedApiServiceIdResourceConfigMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVaultConsumersQueryKey(
  options: Parameters<typeof client.vault.consumers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vault', '/vault/consumers', keyArgs] as const
}

export function getVaultConsumersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.vault.consumers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vault.consumers.get>>['error'], null>,
>(options: Parameters<typeof client.vault.consumers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.vault.consumers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVaultConsumersQueryKey>
  >({
    queryKey: getVaultConsumersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.vault.consumers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVaultConsumers<
  TData = Extract<Awaited<ReturnType<typeof client.vault.consumers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vault.consumers.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.vault.consumers.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getVaultConsumersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.vault.consumers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getVaultConsumersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostVaultConsumers<
  TError = Exclude<Awaited<ReturnType<typeof client.vault.consumers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.vault.consumers.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.vault.consumers.post>[0]
            options: Parameters<typeof client.vault.consumers.post>[1]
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
    const mutationDefaults = getPostVaultConsumersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVaultConsumersConsumerIdQueryKey(
  params: Parameters<typeof client.vault.consumers>[0],
) {
  return ['vault', '/vault/consumers/{consumer_id}', params] as const
}

export function getVaultConsumersConsumerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vault.consumers>[0],
  options: Parameters<ReturnType<typeof client.vault.consumers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVaultConsumersConsumerIdQueryKey>
  >({
    queryKey: getVaultConsumersConsumerIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.vault
        .consumers(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVaultConsumersConsumerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.vault.consumers>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVaultConsumersConsumerIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.vault.consumers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVaultConsumersConsumerIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.vault.consumers>[0]) {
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
      const { data, error } = await client.vault.consumers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteVaultConsumersConsumerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.vault.consumers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteVaultConsumersConsumerIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.vault.consumers>[0]) {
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
      const { data, error } = await client.vault.consumers(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchVaultConsumersConsumerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.vault.consumers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchVaultConsumersConsumerIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVaultConsumersConsumerIdStatsQueryKey(
  params: Parameters<typeof client.vault.consumers>[0],
  options: Parameters<ReturnType<typeof client.vault.consumers>['stats']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vault', '/vault/consumers/{consumer_id}/stats', params, keyArgs] as const
}

export function getVaultConsumersConsumerIdStatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['stats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vault.consumers>[0],
  options: Parameters<ReturnType<typeof client.vault.consumers>['stats']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['stats']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVaultConsumersConsumerIdStatsQueryKey>
  >({
    queryKey: getVaultConsumersConsumerIdStatsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.vault
        .consumers(params)
        .stats.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVaultConsumersConsumerIdStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['stats']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.vault.consumers>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['stats']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVaultConsumersConsumerIdStatsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.vault.consumers>['stats']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVaultConsumersConsumerIdStatsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getVaultLogsQueryKey(options: Parameters<typeof client.vault.logs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vault', '/vault/logs', keyArgs] as const
}

export function getVaultLogsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.vault.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vault.logs.get>>['error'], null>,
>(options: Parameters<typeof client.vault.logs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.vault.logs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVaultLogsQueryKey>
  >({
    queryKey: getVaultLogsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.vault.logs.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVaultLogs<
  TData = Extract<Awaited<ReturnType<typeof client.vault.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vault.logs.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.vault.logs.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getVaultLogsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.vault.logs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getVaultLogsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getVaultRevokeServiceIdApplicationIdQueryKey(
  params: Parameters<typeof client.vault.revoke>[0],
  params2: Parameters<ReturnType<typeof client.vault.revoke>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.vault.revoke>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vault', '/vault/revoke/{service_id}/{application_id}', params, params2, keyArgs] as const
}

export function getVaultRevokeServiceIdApplicationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.revoke>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.revoke>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vault.revoke>[0],
  params2: Parameters<ReturnType<typeof client.vault.revoke>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.vault.revoke>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.revoke>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVaultRevokeServiceIdApplicationIdQueryKey>
  >({
    queryKey: getVaultRevokeServiceIdApplicationIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.vault
        .revoke(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVaultRevokeServiceIdApplicationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.revoke>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.revoke>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.vault.revoke>[0],
  params2: () => Parameters<ReturnType<typeof client.vault.revoke>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.revoke>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVaultRevokeServiceIdApplicationIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.vault.revoke>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVaultRevokeServiceIdApplicationIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostVaultSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.vault.sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.vault.sessions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.vault.sessions.post>[0]
            options: Parameters<typeof client.vault.sessions.post>[1]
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
    const mutationDefaults = getPostVaultSessionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
