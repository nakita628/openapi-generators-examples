import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getPostApiAssetsMutationKey() {
  return ['api', '/api/assets', 'POST'] as const
}

export function getPostApiAssetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.assets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.assets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.assets.post>[0]
      options?: Parameters<typeof client.api.assets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAssetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.assets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAssets<
  TError = Exclude<Awaited<ReturnType<typeof client.api.assets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.assets.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.assets.post>[0]
            options?: Parameters<typeof client.api.assets.post>[1]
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
    const mutationDefaults = getPostApiAssetsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAssetsUuidQueryKey(params: Parameters<typeof client.api.assets>[0]) {
  return ['api', '/api/assets/{uuid}', params] as const
}

export function getApiAssetsUuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.assets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.assets>[0],
  options?: Parameters<ReturnType<typeof client.api.assets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.assets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAssetsUuidQueryKey>
  >({
    queryKey: getApiAssetsUuidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .assets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAssetsUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.assets>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.assets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.assets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAssetsUuidQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.assets>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAssetsUuidQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteApiAssetsUuidMutationKey() {
  return ['api', '/api/assets/{uuid}', 'DELETE'] as const
}

export function getDeleteApiAssetsUuidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.assets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.assets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.assets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.assets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.assets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAssetsUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.assets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiAssetsUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.assets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.assets>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.assets>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.assets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.assets>['delete']>[1]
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
    const mutationDefaults = getDeleteApiAssetsUuidMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAuthAccessTokensQueryKey(
  options?: Parameters<typeof client.api.auth.access_tokens.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/auth/access_tokens', keyArgs] as const
}

export function getApiAuthAccessTokensQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.auth.access_tokens.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.access_tokens.get>>['error'], null>,
>(options?: Parameters<typeof client.api.auth.access_tokens.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.auth.access_tokens.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAuthAccessTokensQueryKey>
  >({
    queryKey: getApiAuthAccessTokensQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.auth.access_tokens.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAuthAccessTokens<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.auth.access_tokens.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.access_tokens.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.auth.access_tokens.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAuthAccessTokensQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.auth.access_tokens.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAuthAccessTokensQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiAuthAccessTokensMutationKey() {
  return ['api', '/api/auth/access_tokens', 'POST'] as const
}

export function getPostApiAuthAccessTokensMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.access_tokens.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.auth.access_tokens.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.auth.access_tokens.post>[0]
      options?: Parameters<typeof client.api.auth.access_tokens.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAuthAccessTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.auth.access_tokens.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAuthAccessTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.access_tokens.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.auth.access_tokens.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.auth.access_tokens.post>[0]
            options?: Parameters<typeof client.api.auth.access_tokens.post>[1]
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
    const mutationDefaults = getPostApiAuthAccessTokensMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAuthAccessTokensIdQueryKey(
  params: Parameters<typeof client.api.auth.access_tokens>[0],
) {
  return ['api', '/api/auth/access_tokens/{id}', params] as const
}

export function getApiAuthAccessTokensIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.auth.access_tokens>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.auth.access_tokens>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.auth.access_tokens>[0],
  options?: Parameters<ReturnType<typeof client.api.auth.access_tokens>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.auth.access_tokens>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAuthAccessTokensIdQueryKey>
  >({
    queryKey: getApiAuthAccessTokensIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.auth
        .access_tokens(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAuthAccessTokensId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.auth.access_tokens>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.auth.access_tokens>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.auth.access_tokens>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.auth.access_tokens>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAuthAccessTokensIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.auth.access_tokens>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAuthAccessTokensIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteApiAuthAccessTokensIdMutationKey() {
  return ['api', '/api/auth/access_tokens/{id}', 'DELETE'] as const
}

export function getDeleteApiAuthAccessTokensIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.auth.access_tokens>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.auth.access_tokens>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.auth.access_tokens>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.auth.access_tokens>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.auth.access_tokens>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAuthAccessTokensIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.auth.access_tokens(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiAuthAccessTokensId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.auth.access_tokens>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.auth.access_tokens>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.auth.access_tokens>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.auth.access_tokens>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.auth.access_tokens>['delete']>[1]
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
    const mutationDefaults = getDeleteApiAuthAccessTokensIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchApiAuthAccessTokensIdMutationKey() {
  return ['api', '/api/auth/access_tokens/{id}', 'PATCH'] as const
}

export function getPatchApiAuthAccessTokensIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.auth.access_tokens>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.auth.access_tokens>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.auth.access_tokens>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.auth.access_tokens>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.auth.access_tokens>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiAuthAccessTokensIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.auth.access_tokens(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiAuthAccessTokensId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.auth.access_tokens>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.auth.access_tokens>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.auth.access_tokens>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.auth.access_tokens>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.auth.access_tokens>['patch']>[1]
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
    const mutationDefaults = getPatchApiAuthAccessTokensIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAuthAccessTokensSelfQueryKey() {
  return ['api', '/api/auth/access_tokens/self'] as const
}

export function getApiAuthAccessTokensSelfQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.auth.access_tokens.self.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.auth.access_tokens.self.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.auth.access_tokens.self.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.auth.access_tokens.self.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAuthAccessTokensSelfQueryKey>
  >({
    queryKey: getApiAuthAccessTokensSelfQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.auth.access_tokens.self.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAuthAccessTokensSelf<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.auth.access_tokens.self.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.auth.access_tokens.self.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.auth.access_tokens.self.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAuthAccessTokensSelfQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.auth.access_tokens.self.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAuthAccessTokensSelfQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiAuthLoginMutationKey() {
  return ['api', '/api/auth/login', 'POST'] as const
}

export function getPostApiAuthLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.auth.login.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.auth.login.post>[0]
      options?: Parameters<typeof client.api.auth.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAuthLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.auth.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAuthLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.auth.login.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.auth.login.post>[0]
            options?: Parameters<typeof client.api.auth.login.post>[1]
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
    const mutationDefaults = getPostApiAuthLoginMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiAuthLogoutMutationKey() {
  return ['api', '/api/auth/logout', 'POST'] as const
}

export function getPostApiAuthLogoutMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.auth.logout.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.auth.logout.post>[0]
      options?: Parameters<typeof client.api.auth.logout.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAuthLogoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.auth.logout.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAuthLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.auth.logout.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.auth.logout.post>[0]
            options?: Parameters<typeof client.api.auth.logout.post>[1]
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
    const mutationDefaults = getPostApiAuthLogoutMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiAuthPasswordChangeMutationKey() {
  return ['api', '/api/auth/password/change', 'POST'] as const
}

export function getPostApiAuthPasswordChangeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.password.change.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.auth.password.change.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.auth.password.change.post>[0]
      options?: Parameters<typeof client.api.auth.password.change.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAuthPasswordChangeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.auth.password.change.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAuthPasswordChange<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.password.change.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.auth.password.change.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.auth.password.change.post>[0]
            options?: Parameters<typeof client.api.auth.password.change.post>[1]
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
    const mutationDefaults = getPostApiAuthPasswordChangeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiAuthPasswordResetMutationKey() {
  return ['api', '/api/auth/password/reset', 'POST'] as const
}

export function getPostApiAuthPasswordResetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.password.reset.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.auth.password.reset.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.auth.password.reset.post>[0]
      options?: Parameters<typeof client.api.auth.password.reset.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAuthPasswordResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.auth.password.reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAuthPasswordReset<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.password.reset.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.auth.password.reset.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.auth.password.reset.post>[0]
            options?: Parameters<typeof client.api.auth.password.reset.post>[1]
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
    const mutationDefaults = getPostApiAuthPasswordResetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiAuthPasswordResetConfirmMutationKey() {
  return ['api', '/api/auth/password/reset/confirm', 'POST'] as const
}

export function getPostApiAuthPasswordResetConfirmMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.auth.password.reset.confirm.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.auth.password.reset.confirm.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.auth.password.reset.confirm.post>[0]
      options?: Parameters<typeof client.api.auth.password.reset.confirm.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAuthPasswordResetConfirmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.auth.password.reset.confirm.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAuthPasswordResetConfirm<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.auth.password.reset.confirm.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.auth.password.reset.confirm.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.auth.password.reset.confirm.post>[0]
            options?: Parameters<typeof client.api.auth.password.reset.confirm.post>[1]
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
    const mutationDefaults = getPostApiAuthPasswordResetConfirmMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiAuthRegisterMutationKey() {
  return ['api', '/api/auth/register', 'POST'] as const
}

export function getPostApiAuthRegisterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.auth.register.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.auth.register.post>[0]
      options?: Parameters<typeof client.api.auth.register.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAuthRegisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.auth.register.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAuthRegister<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.auth.register.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.auth.register.post>[0]
            options?: Parameters<typeof client.api.auth.register.post>[1]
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
    const mutationDefaults = getPostApiAuthRegisterMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAuthRulesQueryKey() {
  return ['api', '/api/auth/rules'] as const
}

export function getApiAuthRulesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.auth.rules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.rules.get>>['error'], null>,
>(options?: Parameters<typeof client.api.auth.rules.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.auth.rules.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAuthRulesQueryKey>
  >({
    queryKey: getApiAuthRulesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.auth.rules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAuthRules<
  TData = Extract<Awaited<ReturnType<typeof client.api.auth.rules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.rules.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.auth.rules.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiAuthRulesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.auth.rules.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAuthRulesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiCloudstoragesQueryKey(
  options?: Parameters<typeof client.api.cloudstorages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/cloudstorages', keyArgs] as const
}

export function getApiCloudstoragesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.cloudstorages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.cloudstorages.get>>['error'], null>,
>(options?: Parameters<typeof client.api.cloudstorages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.cloudstorages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiCloudstoragesQueryKey>
  >({
    queryKey: getApiCloudstoragesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.cloudstorages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiCloudstorages<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.cloudstorages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.cloudstorages.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.cloudstorages.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCloudstoragesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.cloudstorages.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiCloudstoragesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiCloudstoragesMutationKey() {
  return ['api', '/api/cloudstorages', 'POST'] as const
}

export function getPostApiCloudstoragesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cloudstorages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.cloudstorages.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.cloudstorages.post>[0]
      options?: Parameters<typeof client.api.cloudstorages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCloudstoragesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cloudstorages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCloudstorages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cloudstorages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.cloudstorages.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.cloudstorages.post>[0]
            options?: Parameters<typeof client.api.cloudstorages.post>[1]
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
    const mutationDefaults = getPostApiCloudstoragesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCloudstoragesIdQueryKey(
  params: Parameters<typeof client.api.cloudstorages>[0],
) {
  return ['api', '/api/cloudstorages/{id}', params] as const
}

export function getApiCloudstoragesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cloudstorages>[0],
  options?: Parameters<ReturnType<typeof client.api.cloudstorages>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCloudstoragesIdQueryKey>
  >({
    queryKey: getApiCloudstoragesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .cloudstorages(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCloudstoragesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.cloudstorages>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCloudstoragesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.cloudstorages>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiCloudstoragesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteApiCloudstoragesIdMutationKey() {
  return ['api', '/api/cloudstorages/{id}', 'DELETE'] as const
}

export function getDeleteApiCloudstoragesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.cloudstorages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.cloudstorages>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.cloudstorages>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCloudstoragesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cloudstorages(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiCloudstoragesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.cloudstorages>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.cloudstorages>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.cloudstorages>['delete']>[1]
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
    const mutationDefaults = getDeleteApiCloudstoragesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchApiCloudstoragesIdMutationKey() {
  return ['api', '/api/cloudstorages/{id}', 'PATCH'] as const
}

export function getPatchApiCloudstoragesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.cloudstorages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.cloudstorages>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.cloudstorages>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiCloudstoragesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cloudstorages(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiCloudstoragesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.cloudstorages>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.cloudstorages>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.cloudstorages>['patch']>[1]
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
    const mutationDefaults = getPatchApiCloudstoragesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCloudstoragesIdActionsQueryKey(
  params: Parameters<typeof client.api.cloudstorages>[0],
) {
  return ['api', '/api/cloudstorages/{id}/actions', params] as const
}

export function getApiCloudstoragesIdActionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cloudstorages>[0],
  options?: Parameters<ReturnType<typeof client.api.cloudstorages>['actions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['actions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCloudstoragesIdActionsQueryKey>
  >({
    queryKey: getApiCloudstoragesIdActionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .cloudstorages(params)
        .actions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCloudstoragesIdActions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['actions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.cloudstorages>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['actions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCloudstoragesIdActionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.cloudstorages>['actions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiCloudstoragesIdActionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiCloudstoragesIdContentV2QueryKey(
  params: Parameters<typeof client.api.cloudstorages>[0],
  options?: Parameters<ReturnType<typeof client.api.cloudstorages>['content-v2']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/cloudstorages/{id}/content-v2', params, keyArgs] as const
}

export function getApiCloudstoragesIdContentV2QueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['content-v2']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['content-v2']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cloudstorages>[0],
  options?: Parameters<ReturnType<typeof client.api.cloudstorages>['content-v2']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['content-v2']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCloudstoragesIdContentV2QueryKey>
  >({
    queryKey: getApiCloudstoragesIdContentV2QueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .cloudstorages(params)
        ['content-v2'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCloudstoragesIdContentV2<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['content-v2']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['content-v2']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.cloudstorages>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['content-v2']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCloudstoragesIdContentV2QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.cloudstorages>['content-v2']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiCloudstoragesIdContentV2QueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiCloudstoragesIdPreviewQueryKey(
  params: Parameters<typeof client.api.cloudstorages>[0],
) {
  return ['api', '/api/cloudstorages/{id}/preview', params] as const
}

export function getApiCloudstoragesIdPreviewQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['preview']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cloudstorages>[0],
  options?: Parameters<ReturnType<typeof client.api.cloudstorages>['preview']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['preview']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCloudstoragesIdPreviewQueryKey>
  >({
    queryKey: getApiCloudstoragesIdPreviewQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .cloudstorages(params)
        .preview.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCloudstoragesIdPreview<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['preview']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.cloudstorages>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['preview']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCloudstoragesIdPreviewQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.cloudstorages>['preview']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiCloudstoragesIdPreviewQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiCloudstoragesIdStatusQueryKey(
  params: Parameters<typeof client.api.cloudstorages>[0],
) {
  return ['api', '/api/cloudstorages/{id}/status', params] as const
}

export function getApiCloudstoragesIdStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cloudstorages>[0],
  options?: Parameters<ReturnType<typeof client.api.cloudstorages>['status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCloudstoragesIdStatusQueryKey>
  >({
    queryKey: getApiCloudstoragesIdStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .cloudstorages(params)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCloudstoragesIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['status']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.cloudstorages>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCloudstoragesIdStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.cloudstorages>['status']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiCloudstoragesIdStatusQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiCommentsQueryKey(options?: Parameters<typeof client.api.comments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/comments', keyArgs] as const
}

export function getApiCommentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.comments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.comments.get>>['error'], null>,
>(options?: Parameters<typeof client.api.comments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.comments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiCommentsQueryKey>
  >({
    queryKey: getApiCommentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.comments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiComments<
  TData = Extract<Awaited<ReturnType<typeof client.api.comments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.comments.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.comments.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiCommentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.comments.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiCommentsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiCommentsMutationKey() {
  return ['api', '/api/comments', 'POST'] as const
}

export function getPostApiCommentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.comments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.comments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.comments.post>[0]
      options?: Parameters<typeof client.api.comments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiComments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.comments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.comments.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.comments.post>[0]
            options?: Parameters<typeof client.api.comments.post>[1]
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
    const mutationDefaults = getPostApiCommentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCommentsIdQueryKey(params: Parameters<typeof client.api.comments>[0]) {
  return ['api', '/api/comments/{id}', params] as const
}

export function getApiCommentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.comments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.comments>[0],
  options?: Parameters<ReturnType<typeof client.api.comments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.comments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCommentsIdQueryKey>
  >({
    queryKey: getApiCommentsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .comments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCommentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.comments>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.comments>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.comments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCommentsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.comments>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiCommentsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteApiCommentsIdMutationKey() {
  return ['api', '/api/comments/{id}', 'DELETE'] as const
}

export function getDeleteApiCommentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.comments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.comments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.comments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.comments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.comments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCommentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.comments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiCommentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.comments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.comments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.comments>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.comments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.comments>['delete']>[1]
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
    const mutationDefaults = getDeleteApiCommentsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchApiCommentsIdMutationKey() {
  return ['api', '/api/comments/{id}', 'PATCH'] as const
}

export function getPatchApiCommentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.comments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.comments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.comments>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.comments>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.comments>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiCommentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.comments(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiCommentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.comments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.comments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.comments>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.comments>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.comments>['patch']>[1]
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
    const mutationDefaults = getPatchApiCommentsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiConsensusMergesMutationKey() {
  return ['api', '/api/consensus/merges', 'POST'] as const
}

export function getPostApiConsensusMergesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.consensus.merges.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.consensus.merges.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.consensus.merges.post>[0]
      options?: Parameters<typeof client.api.consensus.merges.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiConsensusMergesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.consensus.merges.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiConsensusMerges<
  TError = Exclude<Awaited<ReturnType<typeof client.api.consensus.merges.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.consensus.merges.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.consensus.merges.post>[0]
            options?: Parameters<typeof client.api.consensus.merges.post>[1]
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
    const mutationDefaults = getPostApiConsensusMergesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiConsensusSettingsQueryKey(
  options?: Parameters<typeof client.api.consensus.settings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/consensus/settings', keyArgs] as const
}

export function getApiConsensusSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.consensus.settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.consensus.settings.get>>['error'], null>,
>(options?: Parameters<typeof client.api.consensus.settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.consensus.settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiConsensusSettingsQueryKey>
  >({
    queryKey: getApiConsensusSettingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.consensus.settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiConsensusSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.consensus.settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.consensus.settings.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.consensus.settings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiConsensusSettingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.consensus.settings.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiConsensusSettingsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiConsensusSettingsIdQueryKey(
  params: Parameters<typeof client.api.consensus.settings>[0],
) {
  return ['api', '/api/consensus/settings/{id}', params] as const
}

export function getApiConsensusSettingsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.consensus.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.consensus.settings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.consensus.settings>[0],
  options?: Parameters<ReturnType<typeof client.api.consensus.settings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.consensus.settings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiConsensusSettingsIdQueryKey>
  >({
    queryKey: getApiConsensusSettingsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.consensus
        .settings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiConsensusSettingsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.consensus.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.consensus.settings>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.consensus.settings>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.consensus.settings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiConsensusSettingsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.consensus.settings>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiConsensusSettingsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPatchApiConsensusSettingsIdMutationKey() {
  return ['api', '/api/consensus/settings/{id}', 'PATCH'] as const
}

export function getPatchApiConsensusSettingsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.consensus.settings>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.consensus.settings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.consensus.settings>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.consensus.settings>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.consensus.settings>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiConsensusSettingsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.consensus.settings(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiConsensusSettingsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.consensus.settings>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.consensus.settings>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.consensus.settings>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.consensus.settings>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.consensus.settings>['patch']>[1]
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
    const mutationDefaults = getPatchApiConsensusSettingsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiEventsQueryKey(options?: Parameters<typeof client.api.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/events', keyArgs] as const
}

export function getApiEventsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.events.get>>['error'], null>,
>(options?: Parameters<typeof client.api.events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiEventsQueryKey>
  >({
    queryKey: getApiEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiEvents<
  TData = Extract<Awaited<ReturnType<typeof client.api.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.events.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.events.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiEventsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.events.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiEventsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiEventsMutationKey() {
  return ['api', '/api/events', 'POST'] as const
}

export function getPostApiEventsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.events.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.events.post>[0]
      options?: Parameters<typeof client.api.events.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.events.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.api.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.events.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.events.post>[0]
            options?: Parameters<typeof client.api.events.post>[1]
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
    const mutationDefaults = getPostApiEventsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiEventsExportMutationKey() {
  return ['api', '/api/events/export', 'POST'] as const
}

export function getPostApiEventsExportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.events.export.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.events.export.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.events.export.post>[0]
      options?: Parameters<typeof client.api.events.export.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiEventsExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.events.export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiEventsExport<
  TError = Exclude<Awaited<ReturnType<typeof client.api.events.export.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.events.export.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.events.export.post>[0]
            options?: Parameters<typeof client.api.events.export.post>[1]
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
    const mutationDefaults = getPostApiEventsExportMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiGrowthQueryKey(options?: Parameters<typeof client.api.growth.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/growth', keyArgs] as const
}

export function getApiGrowthQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.growth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.growth.get>>['error'], null>,
>(options?: Parameters<typeof client.api.growth.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.growth.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiGrowthQueryKey>
  >({
    queryKey: getApiGrowthQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.growth.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiGrowth<
  TData = Extract<Awaited<ReturnType<typeof client.api.growth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.growth.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.growth.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiGrowthQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.growth.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiGrowthQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiGrowthIdQueryKey(params: Parameters<typeof client.api.growth>[0]) {
  return ['api', '/api/growth/{id}', params] as const
}

export function getApiGrowthIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.growth>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.growth>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.growth>[0],
  options?: Parameters<ReturnType<typeof client.api.growth>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.growth>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiGrowthIdQueryKey>
  >({
    queryKey: getApiGrowthIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .growth(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiGrowthId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.growth>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.growth>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.growth>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.growth>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiGrowthIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.growth>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiGrowthIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPatchApiGrowthIdMutationKey() {
  return ['api', '/api/growth/{id}', 'PATCH'] as const
}

export function getPatchApiGrowthIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.growth>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.growth>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.growth>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.growth>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.growth>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiGrowthIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.growth(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiGrowthId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.growth>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.growth>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.growth>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.growth>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.growth>['patch']>[1]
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
    const mutationDefaults = getPatchApiGrowthIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiGuidesMutationKey() {
  return ['api', '/api/guides', 'POST'] as const
}

export function getPostApiGuidesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.guides.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.guides.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.guides.post>[0]
      options?: Parameters<typeof client.api.guides.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiGuidesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.guides.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiGuides<
  TError = Exclude<Awaited<ReturnType<typeof client.api.guides.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.guides.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.guides.post>[0]
            options?: Parameters<typeof client.api.guides.post>[1]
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
    const mutationDefaults = getPostApiGuidesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiGuidesIdQueryKey(params: Parameters<typeof client.api.guides>[0]) {
  return ['api', '/api/guides/{id}', params] as const
}

export function getApiGuidesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.guides>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.guides>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.guides>[0],
  options?: Parameters<ReturnType<typeof client.api.guides>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.guides>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiGuidesIdQueryKey>
  >({
    queryKey: getApiGuidesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .guides(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiGuidesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.guides>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.guides>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.guides>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.guides>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiGuidesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.guides>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiGuidesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteApiGuidesIdMutationKey() {
  return ['api', '/api/guides/{id}', 'DELETE'] as const
}

export function getDeleteApiGuidesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.guides>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.guides>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.guides>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.guides>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.guides>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiGuidesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.guides(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiGuidesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.guides>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.guides>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.guides>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.guides>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.guides>['delete']>[1]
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
    const mutationDefaults = getDeleteApiGuidesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchApiGuidesIdMutationKey() {
  return ['api', '/api/guides/{id}', 'PATCH'] as const
}

export function getPatchApiGuidesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.guides>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.guides>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.guides>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.guides>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.guides>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiGuidesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.guides(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiGuidesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.guides>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.guides>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.guides>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.guides>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.guides>['patch']>[1]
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
    const mutationDefaults = getPatchApiGuidesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiInvitationsQueryKey(
  options?: Parameters<typeof client.api.invitations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/invitations', keyArgs] as const
}

export function getApiInvitationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.invitations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.invitations.get>>['error'], null>,
>(options?: Parameters<typeof client.api.invitations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.invitations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiInvitationsQueryKey>
  >({
    queryKey: getApiInvitationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.invitations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiInvitations<
  TData = Extract<Awaited<ReturnType<typeof client.api.invitations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.invitations.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.invitations.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiInvitationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.invitations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiInvitationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiInvitationsMutationKey() {
  return ['api', '/api/invitations', 'POST'] as const
}

export function getPostApiInvitationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.invitations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.invitations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.invitations.post>[0]
      options?: Parameters<typeof client.api.invitations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiInvitationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.invitations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiInvitations<
  TError = Exclude<Awaited<ReturnType<typeof client.api.invitations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.invitations.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.invitations.post>[0]
            options?: Parameters<typeof client.api.invitations.post>[1]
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
    const mutationDefaults = getPostApiInvitationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiInvitationsKeyQueryKey(params: Parameters<typeof client.api.invitations>[0]) {
  return ['api', '/api/invitations/{key}', params] as const
}

export function getApiInvitationsKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.invitations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.invitations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.invitations>[0],
  options?: Parameters<ReturnType<typeof client.api.invitations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.invitations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiInvitationsKeyQueryKey>
  >({
    queryKey: getApiInvitationsKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .invitations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiInvitationsKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.invitations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.invitations>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.invitations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.invitations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiInvitationsKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.invitations>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiInvitationsKeyQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteApiInvitationsKeyMutationKey() {
  return ['api', '/api/invitations/{key}', 'DELETE'] as const
}

export function getDeleteApiInvitationsKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.invitations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.invitations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.invitations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.invitations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.invitations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiInvitationsKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.invitations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiInvitationsKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.invitations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.invitations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.invitations>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.invitations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.invitations>['delete']>[1]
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
    const mutationDefaults = getDeleteApiInvitationsKeyMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiInvitationsKeyAcceptMutationKey() {
  return ['api', '/api/invitations/{key}/accept', 'POST'] as const
}

export function getPostApiInvitationsKeyAcceptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.invitations>['accept']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.invitations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.invitations>['accept']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.invitations>['accept']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.invitations>['accept']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiInvitationsKeyAcceptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.invitations(params).accept.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiInvitationsKeyAccept<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.invitations>['accept']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.invitations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.invitations>['accept']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.invitations>['accept']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.invitations>['accept']['post']>[1]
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
    const mutationDefaults = getPostApiInvitationsKeyAcceptMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiInvitationsKeyDeclineMutationKey() {
  return ['api', '/api/invitations/{key}/decline', 'POST'] as const
}

export function getPostApiInvitationsKeyDeclineMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.invitations>['decline']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.invitations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.invitations>['decline']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.invitations>['decline']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.invitations>['decline']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiInvitationsKeyDeclineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.invitations(params).decline.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiInvitationsKeyDecline<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.invitations>['decline']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.invitations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.invitations>['decline']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.invitations>['decline']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.invitations>['decline']['post']>[1]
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
    const mutationDefaults = getPostApiInvitationsKeyDeclineMutationOptions<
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

export function getPostApiInvitationsKeyResendMutationKey() {
  return ['api', '/api/invitations/{key}/resend', 'POST'] as const
}

export function getPostApiInvitationsKeyResendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.invitations>['resend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.invitations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.invitations>['resend']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.invitations>['resend']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.invitations>['resend']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiInvitationsKeyResendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.invitations(params).resend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiInvitationsKeyResend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.invitations>['resend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.invitations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.invitations>['resend']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.invitations>['resend']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.invitations>['resend']['post']>[1]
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
    const mutationDefaults = getPostApiInvitationsKeyResendMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiIssuesQueryKey(options?: Parameters<typeof client.api.issues.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/issues', keyArgs] as const
}

export function getApiIssuesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.issues.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.issues.get>>['error'], null>,
>(options?: Parameters<typeof client.api.issues.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.issues.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiIssuesQueryKey>
  >({
    queryKey: getApiIssuesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.issues.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiIssues<
  TData = Extract<Awaited<ReturnType<typeof client.api.issues.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.issues.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.issues.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiIssuesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.issues.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiIssuesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiIssuesMutationKey() {
  return ['api', '/api/issues', 'POST'] as const
}

export function getPostApiIssuesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.issues.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.issues.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.issues.post>[0]
      options?: Parameters<typeof client.api.issues.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiIssuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.issues.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiIssues<
  TError = Exclude<Awaited<ReturnType<typeof client.api.issues.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.issues.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.issues.post>[0]
            options?: Parameters<typeof client.api.issues.post>[1]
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
    const mutationDefaults = getPostApiIssuesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiIssuesIdQueryKey(params: Parameters<typeof client.api.issues>[0]) {
  return ['api', '/api/issues/{id}', params] as const
}

export function getApiIssuesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.issues>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.issues>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.issues>[0],
  options?: Parameters<ReturnType<typeof client.api.issues>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.issues>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiIssuesIdQueryKey>
  >({
    queryKey: getApiIssuesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .issues(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiIssuesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.issues>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.issues>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.issues>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.issues>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiIssuesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.issues>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiIssuesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteApiIssuesIdMutationKey() {
  return ['api', '/api/issues/{id}', 'DELETE'] as const
}

export function getDeleteApiIssuesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.issues>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.issues>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.issues>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.issues>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.issues>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiIssuesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.issues(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiIssuesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.issues>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.issues>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.issues>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.issues>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.issues>['delete']>[1]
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
    const mutationDefaults = getDeleteApiIssuesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchApiIssuesIdMutationKey() {
  return ['api', '/api/issues/{id}', 'PATCH'] as const
}

export function getPatchApiIssuesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.issues>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.issues>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.issues>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.issues>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.issues>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiIssuesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.issues(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiIssuesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.issues>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.issues>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.issues>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.issues>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.issues>['patch']>[1]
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
    const mutationDefaults = getPatchApiIssuesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiJobsQueryKey(options?: Parameters<typeof client.api.jobs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/jobs', keyArgs] as const
}

export function getApiJobsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.jobs.get>>['error'], null>,
>(options?: Parameters<typeof client.api.jobs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.jobs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiJobsQueryKey>
  >({
    queryKey: getApiJobsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.jobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiJobs<
  TData = Extract<Awaited<ReturnType<typeof client.api.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.jobs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.jobs.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiJobsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.jobs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiJobsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiJobsMutationKey() {
  return ['api', '/api/jobs', 'POST'] as const
}

export function getPostApiJobsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.jobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.jobs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.jobs.post>[0]
      options?: Parameters<typeof client.api.jobs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.jobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.api.jobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.jobs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.jobs.post>[0]
            options?: Parameters<typeof client.api.jobs.post>[1]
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
    const mutationDefaults = getPostApiJobsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiJobsIdQueryKey(params: Parameters<typeof client.api.jobs>[0]) {
  return ['api', '/api/jobs/{id}', params] as const
}

export function getApiJobsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: Parameters<ReturnType<typeof client.api.jobs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiJobsIdQueryKey>
  >({
    queryKey: getApiJobsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .jobs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiJobsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.jobs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiJobsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.jobs>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiJobsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteApiJobsIdMutationKey() {
  return ['api', '/api/jobs/{id}', 'DELETE'] as const
}

export function getDeleteApiJobsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.jobs>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.jobs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.jobs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiJobsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.jobs(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiJobsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.jobs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.jobs>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.jobs>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.jobs>['delete']>[1]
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
    const mutationDefaults = getDeleteApiJobsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchApiJobsIdMutationKey() {
  return ['api', '/api/jobs/{id}', 'PATCH'] as const
}

export function getPatchApiJobsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.jobs>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.jobs>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.jobs>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.jobs>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiJobsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.jobs(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiJobsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.jobs>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.jobs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.jobs>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.jobs>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.jobs>['patch']>[1]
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
    const mutationDefaults = getPatchApiJobsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiJobsIdAnnotationsIndexQueryKey(
  params: Parameters<typeof client.api.jobs>[0],
  options?: Parameters<ReturnType<typeof client.api.jobs>['annotations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/jobs/{id}/annotations/', params, keyArgs] as const
}

export function getApiJobsIdAnnotationsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: Parameters<ReturnType<typeof client.api.jobs>['annotations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiJobsIdAnnotationsIndexQueryKey>
  >({
    queryKey: getApiJobsIdAnnotationsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .jobs(params)
        .annotations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiJobsIdAnnotationsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.jobs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiJobsIdAnnotationsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.jobs>['annotations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiJobsIdAnnotationsIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiJobsIdAnnotationsIndexMutationKey() {
  return ['api', '/api/jobs/{id}/annotations/', 'PUT'] as const
}

export function getPutApiJobsIdAnnotationsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.jobs>['annotations']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.jobs>['annotations']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiJobsIdAnnotationsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.jobs(params).annotations.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiJobsIdAnnotationsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.jobs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.jobs>['annotations']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.jobs>['annotations']['put']>[1]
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
    const mutationDefaults = getPutApiJobsIdAnnotationsIndexMutationOptions<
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

export function getPostApiJobsIdAnnotationsIndexMutationKey() {
  return ['api', '/api/jobs/{id}/annotations/', 'POST'] as const
}

export function getPostApiJobsIdAnnotationsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.jobs>['annotations']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.jobs>['annotations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiJobsIdAnnotationsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.jobs(params).annotations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiJobsIdAnnotationsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.jobs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.jobs>['annotations']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.jobs>['annotations']['post']>[1]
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
    const mutationDefaults = getPostApiJobsIdAnnotationsIndexMutationOptions<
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

export function getDeleteApiJobsIdAnnotationsIndexMutationKey() {
  return ['api', '/api/jobs/{id}/annotations/', 'DELETE'] as const
}

export function getDeleteApiJobsIdAnnotationsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.jobs>['annotations']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.jobs>['annotations']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiJobsIdAnnotationsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.jobs(params).annotations.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiJobsIdAnnotationsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.jobs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.jobs>['annotations']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.jobs>['annotations']['delete']>[1]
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
    const mutationDefaults = getDeleteApiJobsIdAnnotationsIndexMutationOptions<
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

export function getPatchApiJobsIdAnnotationsIndexMutationKey() {
  return ['api', '/api/jobs/{id}/annotations/', 'PATCH'] as const
}

export function getPatchApiJobsIdAnnotationsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.jobs>['annotations']['patch']>[0]
      options: Parameters<ReturnType<typeof client.api.jobs>['annotations']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiJobsIdAnnotationsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.jobs(params).annotations.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiJobsIdAnnotationsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.jobs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.jobs>['annotations']['patch']>[0]
            options: Parameters<ReturnType<typeof client.api.jobs>['annotations']['patch']>[1]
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
    const mutationDefaults = getPatchApiJobsIdAnnotationsIndexMutationOptions<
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

export function getApiJobsIdDataQueryKey(
  params: Parameters<typeof client.api.jobs>[0],
  options: Parameters<ReturnType<typeof client.api.jobs>['data']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/jobs/{id}/data', params, keyArgs] as const
}

export function getApiJobsIdDataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options: Parameters<ReturnType<typeof client.api.jobs>['data']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiJobsIdDataQueryKey>
  >({
    queryKey: getApiJobsIdDataQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .jobs(params)
        .data.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiJobsIdData<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.jobs>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiJobsIdDataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.jobs>['data']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiJobsIdDataQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getApiJobsIdDataMetaQueryKey(params: Parameters<typeof client.api.jobs>[0]) {
  return ['api', '/api/jobs/{id}/data/meta', params] as const
}

export function getApiJobsIdDataMetaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['meta']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['meta']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: Parameters<ReturnType<typeof client.api.jobs>['data']['meta']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['meta']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiJobsIdDataMetaQueryKey>
  >({
    queryKey: getApiJobsIdDataMetaQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .jobs(params)
        .data.meta.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiJobsIdDataMeta<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['meta']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['meta']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.jobs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['meta']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiJobsIdDataMetaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.jobs>['data']['meta']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiJobsIdDataMetaQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPatchApiJobsIdDataMetaMutationKey() {
  return ['api', '/api/jobs/{id}/data/meta', 'PATCH'] as const
}

export function getPatchApiJobsIdDataMetaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['meta']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['meta']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.jobs>['data']['meta']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.jobs>['data']['meta']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiJobsIdDataMetaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.jobs(params).data.meta.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiJobsIdDataMeta<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['meta']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.jobs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['meta']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.jobs>['data']['meta']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.jobs>['data']['meta']['patch']>[1]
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
    const mutationDefaults = getPatchApiJobsIdDataMetaMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiJobsIdDatasetExportMutationKey() {
  return ['api', '/api/jobs/{id}/dataset/export', 'POST'] as const
}

export function getPostApiJobsIdDatasetExportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['dataset']['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.jobs>['dataset']['export']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.jobs>['dataset']['export']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.jobs>['dataset']['export']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiJobsIdDatasetExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.jobs(params).dataset.export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiJobsIdDatasetExport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['dataset']['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.jobs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.jobs>['dataset']['export']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.jobs>['dataset']['export']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.jobs>['dataset']['export']['post']>[1]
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
    const mutationDefaults = getPostApiJobsIdDatasetExportMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiJobsIdPreviewQueryKey(params: Parameters<typeof client.api.jobs>[0]) {
  return ['api', '/api/jobs/{id}/preview', params] as const
}

export function getApiJobsIdPreviewQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['preview']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: Parameters<ReturnType<typeof client.api.jobs>['preview']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.jobs>['preview']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiJobsIdPreviewQueryKey>
  >({
    queryKey: getApiJobsIdPreviewQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .jobs(params)
        .preview.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiJobsIdPreview<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['preview']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.jobs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.jobs>['preview']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiJobsIdPreviewQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.jobs>['preview']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiJobsIdPreviewQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getApiJobsIdValidationLayoutQueryKey(
  params: Parameters<typeof client.api.jobs>[0],
) {
  return ['api', '/api/jobs/{id}/validation_layout', params] as const
}

export function getApiJobsIdValidationLayoutQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['validation_layout']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['validation_layout']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: Parameters<ReturnType<typeof client.api.jobs>['validation_layout']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.jobs>['validation_layout']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiJobsIdValidationLayoutQueryKey>
  >({
    queryKey: getApiJobsIdValidationLayoutQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .jobs(params)
        .validation_layout.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiJobsIdValidationLayout<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['validation_layout']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['validation_layout']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.jobs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.jobs>['validation_layout']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiJobsIdValidationLayoutQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.jobs>['validation_layout']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiJobsIdValidationLayoutQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPatchApiJobsIdValidationLayoutMutationKey() {
  return ['api', '/api/jobs/{id}/validation_layout', 'PATCH'] as const
}

export function getPatchApiJobsIdValidationLayoutMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['validation_layout']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.jobs>['validation_layout']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.jobs>['validation_layout']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.jobs>['validation_layout']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiJobsIdValidationLayoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.jobs(params).validation_layout.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiJobsIdValidationLayout<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['validation_layout']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.jobs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.jobs>['validation_layout']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.jobs>['validation_layout']['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.jobs>['validation_layout']['patch']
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
    const mutationDefaults = getPatchApiJobsIdValidationLayoutMutationOptions<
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

export function getApiLabelsQueryKey(options?: Parameters<typeof client.api.labels.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/labels', keyArgs] as const
}

export function getApiLabelsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.labels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.labels.get>>['error'], null>,
>(options?: Parameters<typeof client.api.labels.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.labels.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiLabelsQueryKey>
  >({
    queryKey: getApiLabelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.labels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiLabels<
  TData = Extract<Awaited<ReturnType<typeof client.api.labels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.labels.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.labels.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiLabelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.labels.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiLabelsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiLabelsIdQueryKey(params: Parameters<typeof client.api.labels>[0]) {
  return ['api', '/api/labels/{id}', params] as const
}

export function getApiLabelsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.labels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.labels>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.labels>[0],
  options?: Parameters<ReturnType<typeof client.api.labels>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.labels>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLabelsIdQueryKey>
  >({
    queryKey: getApiLabelsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .labels(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiLabelsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.labels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.labels>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.labels>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.labels>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiLabelsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.labels>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiLabelsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteApiLabelsIdMutationKey() {
  return ['api', '/api/labels/{id}', 'DELETE'] as const
}

export function getDeleteApiLabelsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.labels>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.labels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.labels>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.labels>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.labels>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiLabelsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.labels(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiLabelsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.labels>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.labels>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.labels>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.labels>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.labels>['delete']>[1]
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
    const mutationDefaults = getDeleteApiLabelsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchApiLabelsIdMutationKey() {
  return ['api', '/api/labels/{id}', 'PATCH'] as const
}

export function getPatchApiLabelsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.labels>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.labels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.labels>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.labels>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.labels>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiLabelsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.labels(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiLabelsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.labels>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.labels>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.labels>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.labels>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.labels>['patch']>[1]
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
    const mutationDefaults = getPatchApiLabelsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiLambdaFunctionsQueryKey() {
  return ['api', '/api/lambda/functions'] as const
}

export function getApiLambdaFunctionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.lambda.functions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.lambda.functions.get>>['error'], null>,
>(options?: Parameters<typeof client.api.lambda.functions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.lambda.functions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiLambdaFunctionsQueryKey>
  >({
    queryKey: getApiLambdaFunctionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.lambda.functions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiLambdaFunctions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.lambda.functions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.lambda.functions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.lambda.functions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiLambdaFunctionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.lambda.functions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiLambdaFunctionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiLambdaFunctionsFuncIdQueryKey(
  params: Parameters<typeof client.api.lambda.functions>[0],
) {
  return ['api', '/api/lambda/functions/{func_id}', params] as const
}

export function getApiLambdaFunctionsFuncIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda.functions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda.functions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.lambda.functions>[0],
  options?: Parameters<ReturnType<typeof client.api.lambda.functions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.lambda.functions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLambdaFunctionsFuncIdQueryKey>
  >({
    queryKey: getApiLambdaFunctionsFuncIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.lambda
        .functions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiLambdaFunctionsFuncId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda.functions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda.functions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.lambda.functions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.lambda.functions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiLambdaFunctionsFuncIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.lambda.functions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiLambdaFunctionsFuncIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiLambdaFunctionsFuncIdMutationKey() {
  return ['api', '/api/lambda/functions/{func_id}', 'POST'] as const
}

export function getPostApiLambdaFunctionsFuncIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda.functions>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.lambda.functions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.lambda.functions>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.lambda.functions>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.lambda.functions>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLambdaFunctionsFuncIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.lambda.functions(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiLambdaFunctionsFuncId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda.functions>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.lambda.functions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.lambda.functions>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.lambda.functions>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.lambda.functions>['post']>[1]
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
    const mutationDefaults = getPostApiLambdaFunctionsFuncIdMutationOptions<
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

export function getApiLambdaRequestsQueryKey() {
  return ['api', '/api/lambda/requests'] as const
}

export function getApiLambdaRequestsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.lambda.requests.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.lambda.requests.get>>['error'], null>,
>(options?: Parameters<typeof client.api.lambda.requests.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.lambda.requests.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiLambdaRequestsQueryKey>
  >({
    queryKey: getApiLambdaRequestsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.lambda.requests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiLambdaRequests<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.lambda.requests.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.lambda.requests.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.lambda.requests.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiLambdaRequestsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.lambda.requests.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiLambdaRequestsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiLambdaRequestsMutationKey() {
  return ['api', '/api/lambda/requests', 'POST'] as const
}

export function getPostApiLambdaRequestsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.lambda.requests.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.lambda.requests.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.lambda.requests.post>[0]
      options?: Parameters<typeof client.api.lambda.requests.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLambdaRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.lambda.requests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiLambdaRequests<
  TError = Exclude<Awaited<ReturnType<typeof client.api.lambda.requests.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.lambda.requests.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.lambda.requests.post>[0]
            options?: Parameters<typeof client.api.lambda.requests.post>[1]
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
    const mutationDefaults = getPostApiLambdaRequestsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiLambdaRequestsIdQueryKey(
  params: Parameters<typeof client.api.lambda.requests>[0],
) {
  return ['api', '/api/lambda/requests/{id}', params] as const
}

export function getApiLambdaRequestsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda.requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda.requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.lambda.requests>[0],
  options?: Parameters<ReturnType<typeof client.api.lambda.requests>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.lambda.requests>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLambdaRequestsIdQueryKey>
  >({
    queryKey: getApiLambdaRequestsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.lambda
        .requests(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiLambdaRequestsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda.requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda.requests>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.lambda.requests>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.lambda.requests>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiLambdaRequestsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.lambda.requests>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiLambdaRequestsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteApiLambdaRequestsIdMutationKey() {
  return ['api', '/api/lambda/requests/{id}', 'DELETE'] as const
}

export function getDeleteApiLambdaRequestsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda.requests>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.lambda.requests>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.lambda.requests>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.lambda.requests>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.lambda.requests>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiLambdaRequestsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.lambda.requests(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiLambdaRequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda.requests>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.lambda.requests>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.lambda.requests>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.lambda.requests>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.lambda.requests>['delete']>[1]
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
    const mutationDefaults = getDeleteApiLambdaRequestsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiMembershipsQueryKey(
  options?: Parameters<typeof client.api.memberships.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/memberships', keyArgs] as const
}

export function getApiMembershipsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.memberships.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.memberships.get>>['error'], null>,
>(options?: Parameters<typeof client.api.memberships.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.memberships.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiMembershipsQueryKey>
  >({
    queryKey: getApiMembershipsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.memberships.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiMemberships<
  TData = Extract<Awaited<ReturnType<typeof client.api.memberships.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.memberships.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.memberships.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiMembershipsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.memberships.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiMembershipsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiMembershipsIdQueryKey(params: Parameters<typeof client.api.memberships>[0]) {
  return ['api', '/api/memberships/{id}', params] as const
}

export function getApiMembershipsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.memberships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.memberships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.memberships>[0],
  options?: Parameters<ReturnType<typeof client.api.memberships>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.memberships>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMembershipsIdQueryKey>
  >({
    queryKey: getApiMembershipsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .memberships(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiMembershipsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.memberships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.memberships>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.memberships>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.memberships>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiMembershipsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.memberships>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiMembershipsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteApiMembershipsIdMutationKey() {
  return ['api', '/api/memberships/{id}', 'DELETE'] as const
}

export function getDeleteApiMembershipsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.memberships>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.memberships>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.memberships>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.memberships>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.memberships>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiMembershipsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.memberships(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiMembershipsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.memberships>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.memberships>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.memberships>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.memberships>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.memberships>['delete']>[1]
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
    const mutationDefaults = getDeleteApiMembershipsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchApiMembershipsIdMutationKey() {
  return ['api', '/api/memberships/{id}', 'PATCH'] as const
}

export function getPatchApiMembershipsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.memberships>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.memberships>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.memberships>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.memberships>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.memberships>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiMembershipsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.memberships(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiMembershipsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.memberships>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.memberships>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.memberships>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.memberships>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.memberships>['patch']>[1]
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
    const mutationDefaults = getPatchApiMembershipsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiOrganizationsQueryKey(
  options?: Parameters<typeof client.api.organizations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/organizations', keyArgs] as const
}

export function getApiOrganizationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.organizations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.organizations.get>>['error'], null>,
>(options?: Parameters<typeof client.api.organizations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.organizations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiOrganizationsQueryKey>
  >({
    queryKey: getApiOrganizationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.organizations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiOrganizations<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.organizations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.organizations.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.organizations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiOrganizationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.organizations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiOrganizationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiOrganizationsMutationKey() {
  return ['api', '/api/organizations', 'POST'] as const
}

export function getPostApiOrganizationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.organizations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.organizations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.organizations.post>[0]
      options?: Parameters<typeof client.api.organizations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiOrganizationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.organizations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiOrganizations<
  TError = Exclude<Awaited<ReturnType<typeof client.api.organizations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.organizations.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.organizations.post>[0]
            options?: Parameters<typeof client.api.organizations.post>[1]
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
    const mutationDefaults = getPostApiOrganizationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiOrganizationsIdQueryKey(
  params: Parameters<typeof client.api.organizations>[0],
) {
  return ['api', '/api/organizations/{id}', params] as const
}

export function getApiOrganizationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.organizations>[0],
  options?: Parameters<ReturnType<typeof client.api.organizations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiOrganizationsIdQueryKey>
  >({
    queryKey: getApiOrganizationsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .organizations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiOrganizationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiOrganizationsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.organizations>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiOrganizationsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteApiOrganizationsIdMutationKey() {
  return ['api', '/api/organizations/{id}', 'DELETE'] as const
}

export function getDeleteApiOrganizationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.organizations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.organizations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.organizations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiOrganizationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.organizations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiOrganizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.organizations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.organizations>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.organizations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.organizations>['delete']>[1]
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
    const mutationDefaults = getDeleteApiOrganizationsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchApiOrganizationsIdMutationKey() {
  return ['api', '/api/organizations/{id}', 'PATCH'] as const
}

export function getPatchApiOrganizationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.organizations>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.organizations>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.organizations>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiOrganizationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.organizations(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiOrganizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.organizations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.organizations>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.organizations>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.organizations>['patch']>[1]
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
    const mutationDefaults = getPatchApiOrganizationsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiProjectsQueryKey(options?: Parameters<typeof client.api.projects.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/projects', keyArgs] as const
}

export function getApiProjectsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.projects.get>>['error'], null>,
>(options?: Parameters<typeof client.api.projects.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.projects.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiProjectsQueryKey>
  >({
    queryKey: getApiProjectsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiProjects<
  TData = Extract<Awaited<ReturnType<typeof client.api.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.projects.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.projects.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiProjectsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.projects.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiProjectsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiProjectsMutationKey() {
  return ['api', '/api/projects', 'POST'] as const
}

export function getPostApiProjectsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.projects.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.projects.post>[0]
      options?: Parameters<typeof client.api.projects.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.api.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.projects.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.projects.post>[0]
            options?: Parameters<typeof client.api.projects.post>[1]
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
    const mutationDefaults = getPostApiProjectsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiProjectsIdQueryKey(params: Parameters<typeof client.api.projects>[0]) {
  return ['api', '/api/projects/{id}', params] as const
}

export function getApiProjectsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.projects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.projects>[0],
  options?: Parameters<ReturnType<typeof client.api.projects>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.projects>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiProjectsIdQueryKey>
  >({
    queryKey: getApiProjectsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .projects(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiProjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.projects>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.projects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.projects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiProjectsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.projects>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiProjectsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteApiProjectsIdMutationKey() {
  return ['api', '/api/projects/{id}', 'DELETE'] as const
}

export function getDeleteApiProjectsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.projects>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.projects>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.projects>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiProjectsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.projects(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiProjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.projects>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.projects>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.projects>['delete']>[1]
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
    const mutationDefaults = getDeleteApiProjectsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchApiProjectsIdMutationKey() {
  return ['api', '/api/projects/{id}', 'PATCH'] as const
}

export function getPatchApiProjectsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.projects>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.projects>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.projects>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.projects>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiProjectsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.projects(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiProjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.projects>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.projects>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.projects>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.projects>['patch']>[1]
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
    const mutationDefaults = getPatchApiProjectsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiProjectsIdBackupExportMutationKey() {
  return ['api', '/api/projects/{id}/backup/export', 'POST'] as const
}

export function getPostApiProjectsIdBackupExportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.projects>['backup']['export']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.projects>['backup']['export']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.projects>['backup']['export']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.projects>['backup']['export']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiProjectsIdBackupExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.projects(params).backup.export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiProjectsIdBackupExport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.projects>['backup']['export']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.projects>['backup']['export']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.projects>['backup']['export']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.projects>['backup']['export']['post']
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
    const mutationDefaults = getPostApiProjectsIdBackupExportMutationOptions<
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

export function getPostApiProjectsIdDatasetIndexMutationKey() {
  return ['api', '/api/projects/{id}/dataset/', 'POST'] as const
}

export function getPostApiProjectsIdDatasetIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.projects>['dataset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.projects>['dataset']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.projects>['dataset']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.projects>['dataset']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiProjectsIdDatasetIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.projects(params).dataset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiProjectsIdDatasetIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.projects>['dataset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.projects>['dataset']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.projects>['dataset']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.projects>['dataset']['post']>[1]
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
    const mutationDefaults = getPostApiProjectsIdDatasetIndexMutationOptions<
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

export function getPostApiProjectsIdDatasetExportMutationKey() {
  return ['api', '/api/projects/{id}/dataset/export', 'POST'] as const
}

export function getPostApiProjectsIdDatasetExportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.projects>['dataset']['export']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.projects>['dataset']['export']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.projects>['dataset']['export']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.projects>['dataset']['export']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiProjectsIdDatasetExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.projects(params).dataset.export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiProjectsIdDatasetExport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.projects>['dataset']['export']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.projects>['dataset']['export']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.projects>['dataset']['export']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.projects>['dataset']['export']['post']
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
    const mutationDefaults = getPostApiProjectsIdDatasetExportMutationOptions<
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

export function getApiProjectsIdPreviewQueryKey(params: Parameters<typeof client.api.projects>[0]) {
  return ['api', '/api/projects/{id}/preview', params] as const
}

export function getApiProjectsIdPreviewQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.projects>['preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.projects>['preview']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.projects>[0],
  options?: Parameters<ReturnType<typeof client.api.projects>['preview']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.projects>['preview']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiProjectsIdPreviewQueryKey>
  >({
    queryKey: getApiProjectsIdPreviewQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .projects(params)
        .preview.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiProjectsIdPreview<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.projects>['preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.projects>['preview']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.projects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.projects>['preview']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiProjectsIdPreviewQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.projects>['preview']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiProjectsIdPreviewQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiProjectsBackupIndexMutationKey() {
  return ['api', '/api/projects/backup/', 'POST'] as const
}

export function getPostApiProjectsBackupIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.projects.backup.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.projects.backup.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.projects.backup.post>[0]
      options?: Parameters<typeof client.api.projects.backup.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiProjectsBackupIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.projects.backup.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiProjectsBackupIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.projects.backup.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.projects.backup.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.projects.backup.post>[0]
            options?: Parameters<typeof client.api.projects.backup.post>[1]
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
    const mutationDefaults = getPostApiProjectsBackupIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiQualityConflictsQueryKey(
  options?: Parameters<typeof client.api.quality.conflicts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/quality/conflicts', keyArgs] as const
}

export function getApiQualityConflictsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.quality.conflicts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.quality.conflicts.get>>['error'], null>,
>(options?: Parameters<typeof client.api.quality.conflicts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.quality.conflicts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiQualityConflictsQueryKey>
  >({
    queryKey: getApiQualityConflictsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.quality.conflicts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiQualityConflicts<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.quality.conflicts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.quality.conflicts.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.quality.conflicts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiQualityConflictsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.quality.conflicts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiQualityConflictsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiQualityReportsQueryKey(
  options?: Parameters<typeof client.api.quality.reports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/quality/reports', keyArgs] as const
}

export function getApiQualityReportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.quality.reports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.quality.reports.get>>['error'], null>,
>(options?: Parameters<typeof client.api.quality.reports.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.quality.reports.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiQualityReportsQueryKey>
  >({
    queryKey: getApiQualityReportsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.quality.reports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiQualityReports<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.quality.reports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.quality.reports.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.quality.reports.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiQualityReportsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.quality.reports.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiQualityReportsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiQualityReportsMutationKey() {
  return ['api', '/api/quality/reports', 'POST'] as const
}

export function getPostApiQualityReportsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.quality.reports.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.quality.reports.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.quality.reports.post>[0]
      options?: Parameters<typeof client.api.quality.reports.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiQualityReportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.quality.reports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiQualityReports<
  TError = Exclude<Awaited<ReturnType<typeof client.api.quality.reports.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.quality.reports.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.quality.reports.post>[0]
            options?: Parameters<typeof client.api.quality.reports.post>[1]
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
    const mutationDefaults = getPostApiQualityReportsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiQualityReportsIdQueryKey(
  params: Parameters<typeof client.api.quality.reports>[0],
) {
  return ['api', '/api/quality/reports/{id}', params] as const
}

export function getApiQualityReportsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.quality.reports>[0],
  options?: Parameters<ReturnType<typeof client.api.quality.reports>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiQualityReportsIdQueryKey>
  >({
    queryKey: getApiQualityReportsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.quality
        .reports(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiQualityReportsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.quality.reports>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiQualityReportsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.quality.reports>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiQualityReportsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiQualityReportsIdConfusionQueryKey(
  params: Parameters<typeof client.api.quality.reports>[0],
) {
  return ['api', '/api/quality/reports/{id}/confusion', params] as const
}

export function getApiQualityReportsIdConfusionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['confusion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['confusion']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.quality.reports>[0],
  options?: Parameters<ReturnType<typeof client.api.quality.reports>['confusion']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['confusion']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiQualityReportsIdConfusionQueryKey>
  >({
    queryKey: getApiQualityReportsIdConfusionQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.quality
        .reports(params)
        .confusion.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiQualityReportsIdConfusion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['confusion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['confusion']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.quality.reports>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['confusion']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiQualityReportsIdConfusionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.quality.reports>['confusion']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiQualityReportsIdConfusionQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiQualityReportsIdConfusionMatrixQueryKey(
  params: Parameters<typeof client.api.quality.reports>[0],
  options: Parameters<
    ReturnType<typeof client.api.quality.reports>['confusion']['matrix']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/quality/reports/{id}/confusion/matrix', params, keyArgs] as const
}

export function getApiQualityReportsIdConfusionMatrixQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.quality.reports>['confusion']['matrix']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.quality.reports>['confusion']['matrix']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.quality.reports>[0],
  options: Parameters<
    ReturnType<typeof client.api.quality.reports>['confusion']['matrix']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.quality.reports>['confusion']['matrix']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiQualityReportsIdConfusionMatrixQueryKey>
  >({
    queryKey: getApiQualityReportsIdConfusionMatrixQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.quality
        .reports(params)
        .confusion.matrix.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiQualityReportsIdConfusionMatrix<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.quality.reports>['confusion']['matrix']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.quality.reports>['confusion']['matrix']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.quality.reports>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.quality.reports>['confusion']['matrix']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiQualityReportsIdConfusionMatrixQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.quality.reports>['confusion']['matrix']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiQualityReportsIdConfusionMatrixQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiQualityReportsIdDataQueryKey(
  params: Parameters<typeof client.api.quality.reports>[0],
  options?: Parameters<ReturnType<typeof client.api.quality.reports>['data']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/quality/reports/{id}/data', params, keyArgs] as const
}

export function getApiQualityReportsIdDataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['data']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.quality.reports>[0],
  options?: Parameters<ReturnType<typeof client.api.quality.reports>['data']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['data']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiQualityReportsIdDataQueryKey>
  >({
    queryKey: getApiQualityReportsIdDataQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.quality
        .reports(params)
        .data.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiQualityReportsIdData<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['data']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.quality.reports>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['data']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiQualityReportsIdDataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.quality.reports>['data']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiQualityReportsIdDataQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiQualitySettingsQueryKey(
  options?: Parameters<typeof client.api.quality.settings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/quality/settings', keyArgs] as const
}

export function getApiQualitySettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.quality.settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.quality.settings.get>>['error'], null>,
>(options?: Parameters<typeof client.api.quality.settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.quality.settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiQualitySettingsQueryKey>
  >({
    queryKey: getApiQualitySettingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.quality.settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiQualitySettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.quality.settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.quality.settings.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.quality.settings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiQualitySettingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.quality.settings.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiQualitySettingsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiQualitySettingsIdQueryKey(
  params: Parameters<typeof client.api.quality.settings>[0],
) {
  return ['api', '/api/quality/settings/{id}', params] as const
}

export function getApiQualitySettingsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.settings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.quality.settings>[0],
  options?: Parameters<ReturnType<typeof client.api.quality.settings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.quality.settings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiQualitySettingsIdQueryKey>
  >({
    queryKey: getApiQualitySettingsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.quality
        .settings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiQualitySettingsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.settings>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.quality.settings>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.quality.settings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiQualitySettingsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.quality.settings>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiQualitySettingsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiQualitySettingsIdMutationKey() {
  return ['api', '/api/quality/settings/{id}', 'PUT'] as const
}

export function getPutApiQualitySettingsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.settings>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.quality.settings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.quality.settings>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.quality.settings>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.quality.settings>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiQualitySettingsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.quality.settings(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiQualitySettingsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.settings>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.quality.settings>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.quality.settings>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.quality.settings>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.quality.settings>['put']>[1]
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
    const mutationDefaults = getPutApiQualitySettingsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchApiQualitySettingsIdMutationKey() {
  return ['api', '/api/quality/settings/{id}', 'PATCH'] as const
}

export function getPatchApiQualitySettingsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.settings>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.quality.settings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.quality.settings>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.quality.settings>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.quality.settings>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiQualitySettingsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.quality.settings(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiQualitySettingsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.settings>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.quality.settings>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.quality.settings>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.quality.settings>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.quality.settings>['patch']>[1]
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
    const mutationDefaults = getPatchApiQualitySettingsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiQualitySettingsRequirementsQueryKey(
  options?: Parameters<typeof client.api.quality.settings.requirements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/quality/settings/requirements', keyArgs] as const
}

export function getApiQualitySettingsRequirementsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.quality.settings.requirements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.quality.settings.requirements.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.quality.settings.requirements.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.quality.settings.requirements.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiQualitySettingsRequirementsQueryKey>
  >({
    queryKey: getApiQualitySettingsRequirementsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.quality.settings.requirements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiQualitySettingsRequirements<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.quality.settings.requirements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.quality.settings.requirements.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.quality.settings.requirements.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiQualitySettingsRequirementsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.quality.settings.requirements.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiQualitySettingsRequirementsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiQualitySettingsRequirementsMutationKey() {
  return ['api', '/api/quality/settings/requirements', 'POST'] as const
}

export function getPostApiQualitySettingsRequirementsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.quality.settings.requirements.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.quality.settings.requirements.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.quality.settings.requirements.post>[0]
      options?: Parameters<typeof client.api.quality.settings.requirements.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiQualitySettingsRequirementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.quality.settings.requirements.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiQualitySettingsRequirements<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.quality.settings.requirements.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.quality.settings.requirements.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.quality.settings.requirements.post>[0]
            options?: Parameters<typeof client.api.quality.settings.requirements.post>[1]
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
    const mutationDefaults = getPostApiQualitySettingsRequirementsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiQualitySettingsRequirementsIdQueryKey(
  params: Parameters<typeof client.api.quality.settings.requirements>[0],
) {
  return ['api', '/api/quality/settings/requirements/{id}', params] as const
}

export function getApiQualitySettingsRequirementsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.settings.requirements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.quality.settings.requirements>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.quality.settings.requirements>[0],
  options?: Parameters<ReturnType<typeof client.api.quality.settings.requirements>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.quality.settings.requirements>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiQualitySettingsRequirementsIdQueryKey>
  >({
    queryKey: getApiQualitySettingsRequirementsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.quality.settings
        .requirements(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiQualitySettingsRequirementsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.settings.requirements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.quality.settings.requirements>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.quality.settings.requirements>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.quality.settings.requirements>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiQualitySettingsRequirementsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.quality.settings.requirements>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiQualitySettingsRequirementsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiQualitySettingsRequirementsIdMutationKey() {
  return ['api', '/api/quality/settings/requirements/{id}', 'PUT'] as const
}

export function getPutApiQualitySettingsRequirementsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.quality.settings.requirements>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.quality.settings.requirements>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.quality.settings.requirements>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.quality.settings.requirements>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.quality.settings.requirements>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiQualitySettingsRequirementsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.quality.settings
        .requirements(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiQualitySettingsRequirementsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.quality.settings.requirements>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.quality.settings.requirements>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.quality.settings.requirements>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.quality.settings.requirements>['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.quality.settings.requirements>['put']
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
    const mutationDefaults = getPutApiQualitySettingsRequirementsIdMutationOptions<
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

export function getDeleteApiQualitySettingsRequirementsIdMutationKey() {
  return ['api', '/api/quality/settings/requirements/{id}', 'DELETE'] as const
}

export function getDeleteApiQualitySettingsRequirementsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.quality.settings.requirements>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.quality.settings.requirements>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.quality.settings.requirements>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.quality.settings.requirements>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.quality.settings.requirements>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiQualitySettingsRequirementsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.quality.settings
        .requirements(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiQualitySettingsRequirementsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.quality.settings.requirements>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.quality.settings.requirements>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.quality.settings.requirements>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.quality.settings.requirements>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.quality.settings.requirements>['delete']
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
    const mutationDefaults = getDeleteApiQualitySettingsRequirementsIdMutationOptions<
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

export function getPatchApiQualitySettingsRequirementsIdMutationKey() {
  return ['api', '/api/quality/settings/requirements/{id}', 'PATCH'] as const
}

export function getPatchApiQualitySettingsRequirementsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.quality.settings.requirements>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.quality.settings.requirements>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.quality.settings.requirements>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.quality.settings.requirements>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.quality.settings.requirements>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiQualitySettingsRequirementsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.quality.settings
        .requirements(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiQualitySettingsRequirementsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.quality.settings.requirements>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.quality.settings.requirements>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.quality.settings.requirements>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.quality.settings.requirements>['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.quality.settings.requirements>['patch']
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
    const mutationDefaults = getPatchApiQualitySettingsRequirementsIdMutationOptions<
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

export function getPostApiQualitySettingsRequirementsBulkMutationKey() {
  return ['api', '/api/quality/settings/requirements/bulk', 'POST'] as const
}

export function getPostApiQualitySettingsRequirementsBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.quality.settings.requirements.bulk.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.quality.settings.requirements.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.quality.settings.requirements.bulk.post>[0]
      options?: Parameters<typeof client.api.quality.settings.requirements.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiQualitySettingsRequirementsBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.quality.settings.requirements.bulk.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostApiQualitySettingsRequirementsBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.quality.settings.requirements.bulk.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.quality.settings.requirements.bulk.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.quality.settings.requirements.bulk.post>[0]
            options?: Parameters<typeof client.api.quality.settings.requirements.bulk.post>[1]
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
    const mutationDefaults = getPostApiQualitySettingsRequirementsBulkMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiRequestsQueryKey(options?: Parameters<typeof client.api.requests.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/requests', keyArgs] as const
}

export function getApiRequestsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.requests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.requests.get>>['error'], null>,
>(options?: Parameters<typeof client.api.requests.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.requests.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiRequestsQueryKey>
  >({
    queryKey: getApiRequestsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.requests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiRequests<
  TData = Extract<Awaited<ReturnType<typeof client.api.requests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.requests.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.requests.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiRequestsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.requests.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiRequestsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiRequestsIdQueryKey(params: Parameters<typeof client.api.requests>[0]) {
  return ['api', '/api/requests/{id}', params] as const
}

export function getApiRequestsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.requests>[0],
  options?: Parameters<ReturnType<typeof client.api.requests>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.requests>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRequestsIdQueryKey>
  >({
    queryKey: getApiRequestsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .requests(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiRequestsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.requests>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.requests>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.requests>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiRequestsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.requests>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiRequestsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostApiRequestsIdCancelMutationKey() {
  return ['api', '/api/requests/{id}/cancel', 'POST'] as const
}

export function getPostApiRequestsIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.requests>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.requests>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.requests>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.requests>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.requests>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRequestsIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.requests(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiRequestsIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.requests>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.requests>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.requests>['cancel']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.requests>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.requests>['cancel']['post']>[1]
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
    const mutationDefaults = getPostApiRequestsIdCancelMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiSchemaIndexQueryKey(options?: Parameters<typeof client.api.schema.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/schema/', keyArgs] as const
}

export function getApiSchemaIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.schema.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.schema.get>>['error'], null>,
>(options?: Parameters<typeof client.api.schema.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.schema.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiSchemaIndexQueryKey>
  >({
    queryKey: getApiSchemaIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiSchemaIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.schema.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.schema.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.schema.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiSchemaIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.schema.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiSchemaIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiServerAboutQueryKey() {
  return ['api', '/api/server/about'] as const
}

export function getApiServerAboutQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.server.about.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.server.about.get>>['error'], null>,
>(options?: Parameters<typeof client.api.server.about.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.server.about.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiServerAboutQueryKey>
  >({
    queryKey: getApiServerAboutQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.server.about.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiServerAbout<
  TData = Extract<Awaited<ReturnType<typeof client.api.server.about.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.server.about.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.server.about.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiServerAboutQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.server.about.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiServerAboutQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiServerAnnotationFormatsQueryKey() {
  return ['api', '/api/server/annotation/formats'] as const
}

export function getApiServerAnnotationFormatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.server.annotation.formats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.server.annotation.formats.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.server.annotation.formats.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.server.annotation.formats.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiServerAnnotationFormatsQueryKey>
  >({
    queryKey: getApiServerAnnotationFormatsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.server.annotation.formats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiServerAnnotationFormats<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.server.annotation.formats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.server.annotation.formats.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.server.annotation.formats.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiServerAnnotationFormatsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.server.annotation.formats.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiServerAnnotationFormatsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiServerPluginsQueryKey() {
  return ['api', '/api/server/plugins'] as const
}

export function getApiServerPluginsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.server.plugins.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.server.plugins.get>>['error'], null>,
>(options?: Parameters<typeof client.api.server.plugins.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.server.plugins.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiServerPluginsQueryKey>
  >({
    queryKey: getApiServerPluginsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.server.plugins.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiServerPlugins<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.server.plugins.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.server.plugins.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.server.plugins.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiServerPluginsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.server.plugins.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiServerPluginsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiServerShareQueryKey(
  options?: Parameters<typeof client.api.server.share.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/server/share', keyArgs] as const
}

export function getApiServerShareQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.server.share.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.server.share.get>>['error'], null>,
>(options?: Parameters<typeof client.api.server.share.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.server.share.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiServerShareQueryKey>
  >({
    queryKey: getApiServerShareQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.server.share.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiServerShare<
  TData = Extract<Awaited<ReturnType<typeof client.api.server.share.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.server.share.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.server.share.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiServerShareQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.server.share.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiServerShareQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiTasksQueryKey(options?: Parameters<typeof client.api.tasks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/tasks', keyArgs] as const
}

export function getApiTasksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tasks.get>>['error'], null>,
>(options?: Parameters<typeof client.api.tasks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.tasks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiTasksQueryKey>
  >({
    queryKey: getApiTasksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.tasks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTasks<
  TData = Extract<Awaited<ReturnType<typeof client.api.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tasks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.tasks.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiTasksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.tasks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTasksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiTasksMutationKey() {
  return ['api', '/api/tasks', 'POST'] as const
}

export function getPostApiTasksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.tasks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.tasks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.tasks.post>[0]
      options?: Parameters<typeof client.api.tasks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tasks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiTasks<
  TError = Exclude<Awaited<ReturnType<typeof client.api.tasks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.tasks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.tasks.post>[0]
            options?: Parameters<typeof client.api.tasks.post>[1]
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
    const mutationDefaults = getPostApiTasksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTasksIdQueryKey(params: Parameters<typeof client.api.tasks>[0]) {
  return ['api', '/api/tasks/{id}', params] as const
}

export function getApiTasksIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.tasks>[0],
  options?: Parameters<ReturnType<typeof client.api.tasks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTasksIdQueryKey>
  >({
    queryKey: getApiTasksIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .tasks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiTasksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.tasks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTasksIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tasks>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTasksIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteApiTasksIdMutationKey() {
  return ['api', '/api/tasks/{id}', 'DELETE'] as const
}

export function getDeleteApiTasksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tasks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.tasks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.tasks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTasksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tasks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTasksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.tasks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tasks>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.tasks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.tasks>['delete']>[1]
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
    const mutationDefaults = getDeleteApiTasksIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchApiTasksIdMutationKey() {
  return ['api', '/api/tasks/{id}', 'PATCH'] as const
}

export function getPatchApiTasksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tasks>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.tasks>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.tasks>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiTasksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tasks(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiTasksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.tasks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tasks>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.tasks>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.tasks>['patch']>[1]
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
    const mutationDefaults = getPatchApiTasksIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTasksIdAnnotationsIndexQueryKey(
  params: Parameters<typeof client.api.tasks>[0],
) {
  return ['api', '/api/tasks/{id}/annotations/', params] as const
}

export function getApiTasksIdAnnotationsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.tasks>[0],
  options?: Parameters<ReturnType<typeof client.api.tasks>['annotations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTasksIdAnnotationsIndexQueryKey>
  >({
    queryKey: getApiTasksIdAnnotationsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .tasks(params)
        .annotations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiTasksIdAnnotationsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.tasks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTasksIdAnnotationsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tasks>['annotations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTasksIdAnnotationsIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiTasksIdAnnotationsIndexMutationKey() {
  return ['api', '/api/tasks/{id}/annotations/', 'PUT'] as const
}

export function getPutApiTasksIdAnnotationsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.tasks>['annotations']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.tasks>['annotations']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTasksIdAnnotationsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tasks(params).annotations.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTasksIdAnnotationsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.tasks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.tasks>['annotations']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.tasks>['annotations']['put']>[1]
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
    const mutationDefaults = getPutApiTasksIdAnnotationsIndexMutationOptions<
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

export function getPostApiTasksIdAnnotationsIndexMutationKey() {
  return ['api', '/api/tasks/{id}/annotations/', 'POST'] as const
}

export function getPostApiTasksIdAnnotationsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.tasks>['annotations']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.tasks>['annotations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTasksIdAnnotationsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tasks(params).annotations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiTasksIdAnnotationsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.tasks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.tasks>['annotations']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.tasks>['annotations']['post']>[1]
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
    const mutationDefaults = getPostApiTasksIdAnnotationsIndexMutationOptions<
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

export function getDeleteApiTasksIdAnnotationsIndexMutationKey() {
  return ['api', '/api/tasks/{id}/annotations/', 'DELETE'] as const
}

export function getDeleteApiTasksIdAnnotationsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.tasks>['annotations']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.tasks>['annotations']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTasksIdAnnotationsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tasks(params).annotations.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTasksIdAnnotationsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.tasks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.tasks>['annotations']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.tasks>['annotations']['delete']>[1]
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
    const mutationDefaults = getDeleteApiTasksIdAnnotationsIndexMutationOptions<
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

export function getPatchApiTasksIdAnnotationsIndexMutationKey() {
  return ['api', '/api/tasks/{id}/annotations/', 'PATCH'] as const
}

export function getPatchApiTasksIdAnnotationsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.tasks>['annotations']['patch']>[0]
      options: Parameters<ReturnType<typeof client.api.tasks>['annotations']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiTasksIdAnnotationsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tasks(params).annotations.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiTasksIdAnnotationsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.tasks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.tasks>['annotations']['patch']>[0]
            options: Parameters<ReturnType<typeof client.api.tasks>['annotations']['patch']>[1]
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
    const mutationDefaults = getPatchApiTasksIdAnnotationsIndexMutationOptions<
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

export function getPostApiTasksIdBackupExportMutationKey() {
  return ['api', '/api/tasks/{id}/backup/export', 'POST'] as const
}

export function getPostApiTasksIdBackupExportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['backup']['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tasks>['backup']['export']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.tasks>['backup']['export']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.tasks>['backup']['export']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTasksIdBackupExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tasks(params).backup.export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiTasksIdBackupExport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['backup']['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.tasks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tasks>['backup']['export']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.tasks>['backup']['export']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.tasks>['backup']['export']['post']>[1]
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
    const mutationDefaults = getPostApiTasksIdBackupExportMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTasksIdDataIndexQueryKey(
  params: Parameters<typeof client.api.tasks>[0],
  options: Parameters<ReturnType<typeof client.api.tasks>['data']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/tasks/{id}/data/', params, keyArgs] as const
}

export function getApiTasksIdDataIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.tasks>[0],
  options: Parameters<ReturnType<typeof client.api.tasks>['data']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTasksIdDataIndexQueryKey>
  >({
    queryKey: getApiTasksIdDataIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .tasks(params)
        .data.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiTasksIdDataIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.tasks>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTasksIdDataIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.tasks>['data']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiTasksIdDataIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiTasksIdDataIndexMutationKey() {
  return ['api', '/api/tasks/{id}/data/', 'POST'] as const
}

export function getPostApiTasksIdDataIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.tasks>['data']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.tasks>['data']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTasksIdDataIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tasks(params).data.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiTasksIdDataIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.tasks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.tasks>['data']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.tasks>['data']['post']>[1]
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
    const mutationDefaults = getPostApiTasksIdDataIndexMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTasksIdDataMetaQueryKey(params: Parameters<typeof client.api.tasks>[0]) {
  return ['api', '/api/tasks/{id}/data/meta', params] as const
}

export function getApiTasksIdDataMetaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['meta']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['meta']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.tasks>[0],
  options?: Parameters<ReturnType<typeof client.api.tasks>['data']['meta']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['meta']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTasksIdDataMetaQueryKey>
  >({
    queryKey: getApiTasksIdDataMetaQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .tasks(params)
        .data.meta.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiTasksIdDataMeta<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['meta']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['meta']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.tasks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['meta']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTasksIdDataMetaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tasks>['data']['meta']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTasksIdDataMetaQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPatchApiTasksIdDataMetaMutationKey() {
  return ['api', '/api/tasks/{id}/data/meta', 'PATCH'] as const
}

export function getPatchApiTasksIdDataMetaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['meta']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['meta']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.tasks>['data']['meta']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.tasks>['data']['meta']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiTasksIdDataMetaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tasks(params).data.meta.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiTasksIdDataMeta<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['meta']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.tasks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['meta']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.tasks>['data']['meta']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.tasks>['data']['meta']['patch']>[1]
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
    const mutationDefaults = getPatchApiTasksIdDataMetaMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiTasksIdDatasetExportMutationKey() {
  return ['api', '/api/tasks/{id}/dataset/export', 'POST'] as const
}

export function getPostApiTasksIdDatasetExportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['dataset']['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tasks>['dataset']['export']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.tasks>['dataset']['export']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.tasks>['dataset']['export']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTasksIdDatasetExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tasks(params).dataset.export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiTasksIdDatasetExport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['dataset']['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.tasks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tasks>['dataset']['export']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.tasks>['dataset']['export']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.tasks>['dataset']['export']['post']>[1]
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
    const mutationDefaults = getPostApiTasksIdDatasetExportMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTasksIdPreviewQueryKey(params: Parameters<typeof client.api.tasks>[0]) {
  return ['api', '/api/tasks/{id}/preview', params] as const
}

export function getApiTasksIdPreviewQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['preview']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.tasks>[0],
  options?: Parameters<ReturnType<typeof client.api.tasks>['preview']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tasks>['preview']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTasksIdPreviewQueryKey>
  >({
    queryKey: getApiTasksIdPreviewQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .tasks(params)
        .preview.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiTasksIdPreview<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['preview']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.tasks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tasks>['preview']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTasksIdPreviewQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tasks>['preview']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTasksIdPreviewQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getApiTasksIdStatusQueryKey(params: Parameters<typeof client.api.tasks>[0]) {
  return ['api', '/api/tasks/{id}/status', params] as const
}

export function getApiTasksIdStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.tasks>[0],
  options?: Parameters<ReturnType<typeof client.api.tasks>['status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tasks>['status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTasksIdStatusQueryKey>
  >({
    queryKey: getApiTasksIdStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .tasks(params)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiTasksIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['status']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.tasks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tasks>['status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTasksIdStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tasks>['status']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTasksIdStatusQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getApiTasksIdValidationLayoutQueryKey(
  params: Parameters<typeof client.api.tasks>[0],
) {
  return ['api', '/api/tasks/{id}/validation_layout', params] as const
}

export function getApiTasksIdValidationLayoutQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['validation_layout']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['validation_layout']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.tasks>[0],
  options?: Parameters<ReturnType<typeof client.api.tasks>['validation_layout']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tasks>['validation_layout']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTasksIdValidationLayoutQueryKey>
  >({
    queryKey: getApiTasksIdValidationLayoutQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .tasks(params)
        .validation_layout.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiTasksIdValidationLayout<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['validation_layout']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['validation_layout']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.tasks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tasks>['validation_layout']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTasksIdValidationLayoutQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tasks>['validation_layout']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTasksIdValidationLayoutQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPatchApiTasksIdValidationLayoutMutationKey() {
  return ['api', '/api/tasks/{id}/validation_layout', 'PATCH'] as const
}

export function getPatchApiTasksIdValidationLayoutMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['validation_layout']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tasks>['validation_layout']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.tasks>['validation_layout']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.tasks>['validation_layout']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiTasksIdValidationLayoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tasks(params).validation_layout.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiTasksIdValidationLayout<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['validation_layout']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.tasks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tasks>['validation_layout']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.tasks>['validation_layout']['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.tasks>['validation_layout']['patch']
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
    const mutationDefaults = getPatchApiTasksIdValidationLayoutMutationOptions<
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

export function getPostApiTasksBackupIndexMutationKey() {
  return ['api', '/api/tasks/backup/', 'POST'] as const
}

export function getPostApiTasksBackupIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.tasks.backup.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.tasks.backup.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.tasks.backup.post>[0]
      options?: Parameters<typeof client.api.tasks.backup.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTasksBackupIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tasks.backup.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiTasksBackupIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.tasks.backup.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.tasks.backup.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.tasks.backup.post>[0]
            options?: Parameters<typeof client.api.tasks.backup.post>[1]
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
    const mutationDefaults = getPostApiTasksBackupIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiUsersQueryKey(options?: Parameters<typeof client.api.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/users', keyArgs] as const
}

export function getApiUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.get>>['error'], null>,
>(options?: Parameters<typeof client.api.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersQueryKey>
  >({
    queryKey: getApiUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiUsers<
  TData = Extract<Awaited<ReturnType<typeof client.api.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.users.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.users.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiUsersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiUsersIdQueryKey(
  params: Parameters<typeof client.api.users>[0],
  options?: Parameters<ReturnType<typeof client.api.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/users/{id}', params, keyArgs] as const
}

export function getApiUsersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: Parameters<ReturnType<typeof client.api.users>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersIdQueryKey>
  >({
    queryKey: getApiUsersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiUsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiUsersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiUsersIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteApiUsersIdMutationKey() {
  return ['api', '/api/users/{id}', 'DELETE'] as const
}

export function getDeleteApiUsersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.users>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiUsersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiUsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.users>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.users>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.users>['delete']>[1]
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
    const mutationDefaults = getDeleteApiUsersIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchApiUsersIdMutationKey() {
  return ['api', '/api/users/{id}', 'PATCH'] as const
}

export function getPatchApiUsersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.users>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.users>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiUsersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.users(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiUsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.users>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.users>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.users>['patch']>[1]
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
    const mutationDefaults = getPatchApiUsersIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiUsersSelfQueryKey() {
  return ['api', '/api/users/self'] as const
}

export function getApiUsersSelfQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.users.self.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.self.get>>['error'], null>,
>(options?: Parameters<typeof client.api.users.self.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.users.self.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersSelfQueryKey>
  >({
    queryKey: getApiUsersSelfQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.users.self.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiUsersSelf<
  TData = Extract<Awaited<ReturnType<typeof client.api.users.self.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.self.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.users.self.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiUsersSelfQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.users.self.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiUsersSelfQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiWebhooksQueryKey(options?: Parameters<typeof client.api.webhooks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/webhooks', keyArgs] as const
}

export function getApiWebhooksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.webhooks.get>>['error'], null>,
>(options?: Parameters<typeof client.api.webhooks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.webhooks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiWebhooksQueryKey>
  >({
    queryKey: getApiWebhooksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiWebhooks<
  TData = Extract<Awaited<ReturnType<typeof client.api.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.webhooks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.webhooks.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiWebhooksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.webhooks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiWebhooksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiWebhooksMutationKey() {
  return ['api', '/api/webhooks', 'POST'] as const
}

export function getPostApiWebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.webhooks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.webhooks.post>[0]
      options?: Parameters<typeof client.api.webhooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.api.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.webhooks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.webhooks.post>[0]
            options?: Parameters<typeof client.api.webhooks.post>[1]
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
    const mutationDefaults = getPostApiWebhooksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiWebhooksIdQueryKey(params: Parameters<typeof client.api.webhooks>[0]) {
  return ['api', '/api/webhooks/{id}', params] as const
}

export function getApiWebhooksIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.api.webhooks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiWebhooksIdQueryKey>
  >({
    queryKey: getApiWebhooksIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .webhooks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiWebhooksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.webhooks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiWebhooksIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.webhooks>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiWebhooksIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutApiWebhooksIdMutationKey() {
  return ['api', '/api/webhooks/{id}', 'PUT'] as const
}

export function getPutApiWebhooksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.webhooks>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.webhooks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiWebhooksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.webhooks(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiWebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.webhooks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.webhooks>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.webhooks>['put']>[1]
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
    const mutationDefaults = getPutApiWebhooksIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiWebhooksIdMutationKey() {
  return ['api', '/api/webhooks/{id}', 'DELETE'] as const
}

export function getDeleteApiWebhooksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.webhooks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.webhooks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiWebhooksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.webhooks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiWebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.webhooks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.webhooks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.webhooks>['delete']>[1]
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
    const mutationDefaults = getDeleteApiWebhooksIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchApiWebhooksIdMutationKey() {
  return ['api', '/api/webhooks/{id}', 'PATCH'] as const
}

export function getPatchApiWebhooksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.webhooks>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.webhooks>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiWebhooksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.webhooks(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiWebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.webhooks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.webhooks>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.webhooks>['patch']>[1]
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
    const mutationDefaults = getPatchApiWebhooksIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiWebhooksIdDeliveriesQueryKey(
  params: Parameters<typeof client.api.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.api.webhooks>['deliveries']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/webhooks/{id}/deliveries', params, keyArgs] as const
}

export function getApiWebhooksIdDeliveriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.api.webhooks>['deliveries']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiWebhooksIdDeliveriesQueryKey>
  >({
    queryKey: getApiWebhooksIdDeliveriesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .webhooks(params)
        .deliveries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiWebhooksIdDeliveries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.webhooks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiWebhooksIdDeliveriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.webhooks>['deliveries']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiWebhooksIdDeliveriesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiWebhooksIdDeliveriesDeliveryIdQueryKey(
  params: Parameters<typeof client.api.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.api.webhooks>['deliveries']>[0],
) {
  return ['api', '/api/webhooks/{id}/deliveries/{delivery_id}', params, params2] as const
}

export function getApiWebhooksIdDeliveriesDeliveryIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.api.webhooks>['deliveries']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiWebhooksIdDeliveriesDeliveryIdQueryKey>
  >({
    queryKey: getApiWebhooksIdDeliveriesDeliveryIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .webhooks(params)
        .deliveries(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiWebhooksIdDeliveriesDeliveryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.webhooks>[0],
  params2: () => Parameters<ReturnType<typeof client.api.webhooks>['deliveries']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiWebhooksIdDeliveriesDeliveryIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiWebhooksIdDeliveriesDeliveryIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostApiWebhooksIdDeliveriesDeliveryIdRedeliveryMutationKey() {
  return ['api', '/api/webhooks/{id}/deliveries/{delivery_id}/redelivery', 'POST'] as const
}

export function getPostApiWebhooksIdDeliveriesDeliveryIdRedeliveryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']>['redelivery']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.api.webhooks>['deliveries']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']>['redelivery']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']>['redelivery']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']>['redelivery']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiWebhooksIdDeliveriesDeliveryIdRedeliveryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .webhooks(params)
        .deliveries(params2)
        .redelivery.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiWebhooksIdDeliveriesDeliveryIdRedelivery<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']>['redelivery']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.webhooks>[0],
  params2: () => Parameters<ReturnType<typeof client.api.webhooks>['deliveries']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.webhooks>['deliveries']
                >['redelivery']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']>['redelivery']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']>['redelivery']['post']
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
    const mutationDefaults = getPostApiWebhooksIdDeliveriesDeliveryIdRedeliveryMutationOptions<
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

export function getPostApiWebhooksIdPingMutationKey() {
  return ['api', '/api/webhooks/{id}/ping', 'POST'] as const
}

export function getPostApiWebhooksIdPingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['ping']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['ping']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.webhooks>['ping']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.webhooks>['ping']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiWebhooksIdPingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.webhooks(params).ping.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiWebhooksIdPing<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['ping']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.webhooks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['ping']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.webhooks>['ping']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.webhooks>['ping']['post']>[1]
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
    const mutationDefaults = getPostApiWebhooksIdPingMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiWebhooksEventsQueryKey(
  options?: Parameters<typeof client.api.webhooks.events.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/webhooks/events', keyArgs] as const
}

export function getApiWebhooksEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.webhooks.events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.webhooks.events.get>>['error'], null>,
>(options?: Parameters<typeof client.api.webhooks.events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.webhooks.events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiWebhooksEventsQueryKey>
  >({
    queryKey: getApiWebhooksEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.webhooks.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiWebhooksEvents<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.webhooks.events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.webhooks.events.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.webhooks.events.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiWebhooksEventsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.webhooks.events.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiWebhooksEventsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
