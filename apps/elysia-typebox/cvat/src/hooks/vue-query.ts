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

export function usePostApiAssets<
  TError = Exclude<Awaited<ReturnType<typeof client.api.assets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.assets.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.assets.post>[0]
            options?: Parameters<typeof client.api.assets.post>[1]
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
  const mutationDefaults = getPostApiAssetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiAssetsUuidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.assets>[0]>,
) {
  return ['api', '/api/assets/{uuid}', toValue(params)] as const
}

export function getApiAssetsUuidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.assets>[0]>,
  options?: Parameters<ReturnType<typeof client.api.assets>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiAssetsUuidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .assets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiAssetsUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.assets>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.assets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.assets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.assets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAssetsUuidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.assets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiAssetsUuidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .assets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.assets>[0]>) {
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
      const { data, error } = await client.api.assets(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiAssetsUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.assets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.assets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiAssetsUuidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiAuthAccessTokensQueryKey(
  options?: Parameters<typeof client.api.auth.access_tokens.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/auth/access_tokens', keyArgs] as const
}

export function getApiAuthAccessTokensQueryOptions(
  options?: Parameters<typeof client.api.auth.access_tokens.get>[0],
) {
  return {
    queryKey: getApiAuthAccessTokensQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.auth.access_tokens.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiAuthAccessTokens<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.auth.access_tokens.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.access_tokens.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.auth.access_tokens.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.auth.access_tokens.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAuthAccessTokensQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.auth.access_tokens.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiAuthAccessTokensQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.auth.access_tokens.get({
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

export function usePostApiAuthAccessTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.access_tokens.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAuthAccessTokensMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiAuthAccessTokensIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.auth.access_tokens>[0]>,
) {
  return ['api', '/api/auth/access_tokens/{id}', toValue(params)] as const
}

export function getApiAuthAccessTokensIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.auth.access_tokens>[0]>,
  options?: Parameters<ReturnType<typeof client.api.auth.access_tokens>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiAuthAccessTokensIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.auth
        .access_tokens(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiAuthAccessTokensId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.auth.access_tokens>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.auth.access_tokens>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.auth.access_tokens>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.auth.access_tokens>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.auth.access_tokens>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAuthAccessTokensIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.auth.access_tokens>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiAuthAccessTokensIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.auth
          .access_tokens(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.auth.access_tokens>[0]>) {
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
      const { data, error } = await client.api.auth
        .access_tokens(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiAuthAccessTokensId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.auth.access_tokens>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.auth.access_tokens>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiAuthAccessTokensIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiAuthAccessTokensIdMutationKey() {
  return ['api', '/api/auth/access_tokens/{id}', 'PATCH'] as const
}

export function getPatchApiAuthAccessTokensIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.auth.access_tokens>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.auth.access_tokens>[0]>) {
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
      const { data, error } = await client.api.auth
        .access_tokens(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiAuthAccessTokensId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.auth.access_tokens>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.auth.access_tokens>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiAuthAccessTokensIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiAuthAccessTokensSelfQueryKey() {
  return ['api', '/api/auth/access_tokens/self'] as const
}

export function getApiAuthAccessTokensSelfQueryOptions(
  options?: Parameters<typeof client.api.auth.access_tokens.self.get>[0],
) {
  return {
    queryKey: getApiAuthAccessTokensSelfQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.auth.access_tokens.self.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiAuthAccessTokensSelf<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.auth.access_tokens.self.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.auth.access_tokens.self.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.auth.access_tokens.self.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.auth.access_tokens.self.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAuthAccessTokensSelfQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.auth.access_tokens.self.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiAuthAccessTokensSelfQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.auth.access_tokens.self.get({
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

export function usePostApiAuthLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.auth.login.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.auth.login.post>[0]
            options?: Parameters<typeof client.api.auth.login.post>[1]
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
  const mutationDefaults = getPostApiAuthLoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiAuthLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.auth.logout.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.auth.logout.post>[0]
            options?: Parameters<typeof client.api.auth.logout.post>[1]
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
  const mutationDefaults = getPostApiAuthLogoutMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiAuthPasswordChange<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.password.change.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAuthPasswordChangeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiAuthPasswordReset<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.password.reset.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAuthPasswordResetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiAuthPasswordResetConfirm<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.auth.password.reset.confirm.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAuthPasswordResetConfirmMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiAuthRegister<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAuthRegisterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiAuthRulesQueryKey() {
  return ['api', '/api/auth/rules'] as const
}

export function getApiAuthRulesQueryOptions(
  options?: Parameters<typeof client.api.auth.rules.get>[0],
) {
  return {
    queryKey: getApiAuthRulesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.auth.rules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiAuthRules<
  TData = Extract<Awaited<ReturnType<typeof client.api.auth.rules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.rules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.auth.rules.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.auth.rules.get>>, { error: null }>['data'],
          ReturnType<typeof getApiAuthRulesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.auth.rules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiAuthRulesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.auth.rules.get({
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

export function getApiCloudstoragesQueryKey(
  options?: Parameters<typeof client.api.cloudstorages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/cloudstorages', keyArgs] as const
}

export function getApiCloudstoragesQueryOptions(
  options?: Parameters<typeof client.api.cloudstorages.get>[0],
) {
  return {
    queryKey: getApiCloudstoragesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.cloudstorages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiCloudstorages<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.cloudstorages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.cloudstorages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.cloudstorages.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.cloudstorages.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCloudstoragesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.cloudstorages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiCloudstoragesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.cloudstorages.get({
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

export function usePostApiCloudstorages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cloudstorages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCloudstoragesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiCloudstoragesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.cloudstorages>[0]>,
) {
  return ['api', '/api/cloudstorages/{id}', toValue(params)] as const
}

export function getApiCloudstoragesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.cloudstorages>[0]>,
  options?: Parameters<ReturnType<typeof client.api.cloudstorages>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCloudstoragesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .cloudstorages(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiCloudstoragesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.cloudstorages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCloudstoragesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.cloudstorages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCloudstoragesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .cloudstorages(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.cloudstorages>[0]>) {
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
      const { data, error } = await client.api.cloudstorages(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiCloudstoragesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.cloudstorages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiCloudstoragesIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiCloudstoragesIdMutationKey() {
  return ['api', '/api/cloudstorages/{id}', 'PATCH'] as const
}

export function getPatchApiCloudstoragesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.cloudstorages>[0]>) {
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
      const { data, error } = await client.api.cloudstorages(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiCloudstoragesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.cloudstorages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiCloudstoragesIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiCloudstoragesIdActionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.cloudstorages>[0]>,
) {
  return ['api', '/api/cloudstorages/{id}/actions', toValue(params)] as const
}

export function getApiCloudstoragesIdActionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.cloudstorages>[0]>,
  options?: Parameters<ReturnType<typeof client.api.cloudstorages>['actions']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCloudstoragesIdActionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .cloudstorages(toValue(params))
        .actions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiCloudstoragesIdActions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['actions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.cloudstorages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['actions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['actions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCloudstoragesIdActionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.cloudstorages>['actions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCloudstoragesIdActionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .cloudstorages(toValue(params))
          .actions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCloudstoragesIdContentV2QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.cloudstorages>[0]>,
  options?: Parameters<ReturnType<typeof client.api.cloudstorages>['content-v2']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/cloudstorages/{id}/content-v2', toValue(params), keyArgs] as const
}

export function getApiCloudstoragesIdContentV2QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.cloudstorages>[0]>,
  options?: Parameters<ReturnType<typeof client.api.cloudstorages>['content-v2']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCloudstoragesIdContentV2QueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .cloudstorages(toValue(params))
        ['content-v2'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiCloudstoragesIdContentV2<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['content-v2']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['content-v2']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.cloudstorages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['content-v2']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['content-v2']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCloudstoragesIdContentV2QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.cloudstorages>['content-v2']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCloudstoragesIdContentV2QueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .cloudstorages(toValue(params))
          ['content-v2'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCloudstoragesIdPreviewQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.cloudstorages>[0]>,
) {
  return ['api', '/api/cloudstorages/{id}/preview', toValue(params)] as const
}

export function getApiCloudstoragesIdPreviewQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.cloudstorages>[0]>,
  options?: Parameters<ReturnType<typeof client.api.cloudstorages>['preview']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCloudstoragesIdPreviewQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .cloudstorages(toValue(params))
        .preview.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiCloudstoragesIdPreview<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['preview']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.cloudstorages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['preview']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['preview']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCloudstoragesIdPreviewQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.cloudstorages>['preview']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCloudstoragesIdPreviewQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .cloudstorages(toValue(params))
          .preview.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCloudstoragesIdStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.cloudstorages>[0]>,
) {
  return ['api', '/api/cloudstorages/{id}/status', toValue(params)] as const
}

export function getApiCloudstoragesIdStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.cloudstorages>[0]>,
  options?: Parameters<ReturnType<typeof client.api.cloudstorages>['status']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCloudstoragesIdStatusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .cloudstorages(toValue(params))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiCloudstoragesIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['status']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.cloudstorages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['status']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCloudstoragesIdStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.cloudstorages>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCloudstoragesIdStatusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .cloudstorages(toValue(params))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCommentsQueryKey(options?: Parameters<typeof client.api.comments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/comments', keyArgs] as const
}

export function getApiCommentsQueryOptions(
  options?: Parameters<typeof client.api.comments.get>[0],
) {
  return {
    queryKey: getApiCommentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.comments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiComments<
  TData = Extract<Awaited<ReturnType<typeof client.api.comments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.comments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.comments.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.comments.get>>, { error: null }>['data'],
          ReturnType<typeof getApiCommentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.comments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiCommentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.comments.get({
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

export function usePostApiComments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.comments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.comments.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.comments.post>[0]
            options?: Parameters<typeof client.api.comments.post>[1]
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
  const mutationDefaults = getPostApiCommentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiCommentsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.comments>[0]>,
) {
  return ['api', '/api/comments/{id}', toValue(params)] as const
}

export function getApiCommentsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.comments>[0]>,
  options?: Parameters<ReturnType<typeof client.api.comments>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCommentsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .comments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiCommentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.comments>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.comments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.comments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.comments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCommentsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.comments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCommentsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .comments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.comments>[0]>) {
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
      const { data, error } = await client.api.comments(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiCommentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.comments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.comments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiCommentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.comments>[0]>) {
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
      const { data, error } = await client.api.comments(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiCommentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.comments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.comments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiCommentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiConsensusMerges<
  TError = Exclude<Awaited<ReturnType<typeof client.api.consensus.merges.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiConsensusMergesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiConsensusSettingsQueryKey(
  options?: Parameters<typeof client.api.consensus.settings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/consensus/settings', keyArgs] as const
}

export function getApiConsensusSettingsQueryOptions(
  options?: Parameters<typeof client.api.consensus.settings.get>[0],
) {
  return {
    queryKey: getApiConsensusSettingsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.consensus.settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiConsensusSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.consensus.settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.consensus.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.consensus.settings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.consensus.settings.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiConsensusSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.consensus.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiConsensusSettingsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.consensus.settings.get({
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

export function getApiConsensusSettingsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.consensus.settings>[0]>,
) {
  return ['api', '/api/consensus/settings/{id}', toValue(params)] as const
}

export function getApiConsensusSettingsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.consensus.settings>[0]>,
  options?: Parameters<ReturnType<typeof client.api.consensus.settings>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiConsensusSettingsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.consensus
        .settings(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiConsensusSettingsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.consensus.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.consensus.settings>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.consensus.settings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.consensus.settings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.consensus.settings>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiConsensusSettingsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.consensus.settings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiConsensusSettingsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.consensus
          .settings(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.consensus.settings>[0]>) {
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
      const { data, error } = await client.api.consensus
        .settings(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiConsensusSettingsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.consensus.settings>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.consensus.settings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiConsensusSettingsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiEventsQueryKey(options?: Parameters<typeof client.api.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/events', keyArgs] as const
}

export function getApiEventsQueryOptions(options?: Parameters<typeof client.api.events.get>[0]) {
  return {
    queryKey: getApiEventsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiEvents<
  TData = Extract<Awaited<ReturnType<typeof client.api.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.events.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.events.get>>, { error: null }>['data'],
          ReturnType<typeof getApiEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiEventsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.events.get({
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

export function usePostApiEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.api.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.events.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.events.post>[0]
            options?: Parameters<typeof client.api.events.post>[1]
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
  const mutationDefaults = getPostApiEventsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiEventsExport<
  TError = Exclude<Awaited<ReturnType<typeof client.api.events.export.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiEventsExportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiGrowthQueryKey(options?: Parameters<typeof client.api.growth.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/growth', keyArgs] as const
}

export function getApiGrowthQueryOptions(options?: Parameters<typeof client.api.growth.get>[0]) {
  return {
    queryKey: getApiGrowthQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.growth.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiGrowth<
  TData = Extract<Awaited<ReturnType<typeof client.api.growth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.growth.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.growth.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.growth.get>>, { error: null }>['data'],
          ReturnType<typeof getApiGrowthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.growth.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiGrowthQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.growth.get({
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

export function getApiGrowthIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.growth>[0]>,
) {
  return ['api', '/api/growth/{id}', toValue(params)] as const
}

export function getApiGrowthIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.growth>[0]>,
  options?: Parameters<ReturnType<typeof client.api.growth>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiGrowthIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .growth(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiGrowthId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.growth>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.growth>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.growth>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.growth>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.growth>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiGrowthIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.growth>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiGrowthIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .growth(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.growth>[0]>) {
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
      const { data, error } = await client.api.growth(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiGrowthId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.growth>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.growth>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiGrowthIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiGuides<
  TError = Exclude<Awaited<ReturnType<typeof client.api.guides.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.guides.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.guides.post>[0]
            options?: Parameters<typeof client.api.guides.post>[1]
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
  const mutationDefaults = getPostApiGuidesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiGuidesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.guides>[0]>,
) {
  return ['api', '/api/guides/{id}', toValue(params)] as const
}

export function getApiGuidesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.guides>[0]>,
  options?: Parameters<ReturnType<typeof client.api.guides>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiGuidesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .guides(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiGuidesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.guides>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.guides>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.guides>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.guides>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.guides>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiGuidesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.guides>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiGuidesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .guides(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.guides>[0]>) {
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
      const { data, error } = await client.api.guides(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiGuidesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.guides>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.guides>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiGuidesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.guides>[0]>) {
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
      const { data, error } = await client.api.guides(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiGuidesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.guides>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.guides>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiGuidesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiInvitationsQueryKey(
  options?: Parameters<typeof client.api.invitations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/invitations', keyArgs] as const
}

export function getApiInvitationsQueryOptions(
  options?: Parameters<typeof client.api.invitations.get>[0],
) {
  return {
    queryKey: getApiInvitationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.invitations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiInvitations<
  TData = Extract<Awaited<ReturnType<typeof client.api.invitations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.invitations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.invitations.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.invitations.get>>, { error: null }>['data'],
          ReturnType<typeof getApiInvitationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.invitations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiInvitationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.invitations.get({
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

export function usePostApiInvitations<
  TError = Exclude<Awaited<ReturnType<typeof client.api.invitations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.invitations.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.invitations.post>[0]
            options?: Parameters<typeof client.api.invitations.post>[1]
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
  const mutationDefaults = getPostApiInvitationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiInvitationsKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.invitations>[0]>,
) {
  return ['api', '/api/invitations/{key}', toValue(params)] as const
}

export function getApiInvitationsKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.invitations>[0]>,
  options?: Parameters<ReturnType<typeof client.api.invitations>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiInvitationsKeyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .invitations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiInvitationsKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.invitations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.invitations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.invitations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.invitations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.invitations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiInvitationsKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.invitations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiInvitationsKeyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .invitations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.invitations>[0]>) {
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
      const { data, error } = await client.api.invitations(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiInvitationsKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.invitations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.invitations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiInvitationsKeyMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiInvitationsKeyAcceptMutationKey() {
  return ['api', '/api/invitations/{key}/accept', 'POST'] as const
}

export function getPostApiInvitationsKeyAcceptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.invitations>['accept']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.invitations>[0]>) {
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
      const { data, error } = await client.api
        .invitations(toValue(params))
        .accept.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiInvitationsKeyAccept<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.invitations>['accept']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.invitations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiInvitationsKeyAcceptMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiInvitationsKeyDeclineMutationKey() {
  return ['api', '/api/invitations/{key}/decline', 'POST'] as const
}

export function getPostApiInvitationsKeyDeclineMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.invitations>['decline']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.invitations>[0]>) {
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
      const { data, error } = await client.api
        .invitations(toValue(params))
        .decline.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiInvitationsKeyDecline<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.invitations>['decline']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.invitations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiInvitationsKeyDeclineMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiInvitationsKeyResendMutationKey() {
  return ['api', '/api/invitations/{key}/resend', 'POST'] as const
}

export function getPostApiInvitationsKeyResendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.invitations>['resend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.invitations>[0]>) {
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
      const { data, error } = await client.api
        .invitations(toValue(params))
        .resend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiInvitationsKeyResend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.invitations>['resend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.invitations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiInvitationsKeyResendMutationOptions<TError, TOnMutateResult>(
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

export function getApiIssuesQueryKey(options?: Parameters<typeof client.api.issues.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/issues', keyArgs] as const
}

export function getApiIssuesQueryOptions(options?: Parameters<typeof client.api.issues.get>[0]) {
  return {
    queryKey: getApiIssuesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.issues.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiIssues<
  TData = Extract<Awaited<ReturnType<typeof client.api.issues.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.issues.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.issues.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.issues.get>>, { error: null }>['data'],
          ReturnType<typeof getApiIssuesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.issues.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiIssuesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.issues.get({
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

export function usePostApiIssues<
  TError = Exclude<Awaited<ReturnType<typeof client.api.issues.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.issues.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.issues.post>[0]
            options?: Parameters<typeof client.api.issues.post>[1]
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
  const mutationDefaults = getPostApiIssuesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiIssuesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.issues>[0]>,
) {
  return ['api', '/api/issues/{id}', toValue(params)] as const
}

export function getApiIssuesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.issues>[0]>,
  options?: Parameters<ReturnType<typeof client.api.issues>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiIssuesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .issues(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiIssuesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.issues>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.issues>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.issues>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.issues>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.issues>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiIssuesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.issues>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiIssuesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .issues(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.issues>[0]>) {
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
      const { data, error } = await client.api.issues(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiIssuesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.issues>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.issues>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiIssuesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.issues>[0]>) {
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
      const { data, error } = await client.api.issues(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiIssuesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.issues>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.issues>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiIssuesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiJobsQueryKey(options?: Parameters<typeof client.api.jobs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/jobs', keyArgs] as const
}

export function getApiJobsQueryOptions(options?: Parameters<typeof client.api.jobs.get>[0]) {
  return {
    queryKey: getApiJobsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.jobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiJobs<
  TData = Extract<Awaited<ReturnType<typeof client.api.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.jobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.jobs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.jobs.get>>, { error: null }>['data'],
          ReturnType<typeof getApiJobsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiJobsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.jobs.get({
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

export function usePostApiJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.api.jobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.jobs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.jobs.post>[0]
            options?: Parameters<typeof client.api.jobs.post>[1]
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
  const mutationDefaults = getPostApiJobsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiJobsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>,
) {
  return ['api', '/api/jobs/{id}', toValue(params)] as const
}

export function getApiJobsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>,
  options?: Parameters<ReturnType<typeof client.api.jobs>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiJobsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .jobs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiJobsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiJobsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiJobsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .jobs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>) {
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
      const { data, error } = await client.api.jobs(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiJobsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiJobsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiJobsIdMutationKey() {
  return ['api', '/api/jobs/{id}', 'PATCH'] as const
}

export function getPatchApiJobsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.jobs>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>) {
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
      const { data, error } = await client.api.jobs(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiJobsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.jobs>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiJobsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiJobsIdAnnotationsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>,
  options?: Parameters<ReturnType<typeof client.api.jobs>['annotations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/jobs/{id}/annotations/', toValue(params), keyArgs] as const
}

export function getApiJobsIdAnnotationsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>,
  options?: Parameters<ReturnType<typeof client.api.jobs>['annotations']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiJobsIdAnnotationsIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .jobs(toValue(params))
        .annotations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiJobsIdAnnotationsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiJobsIdAnnotationsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.jobs>['annotations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiJobsIdAnnotationsIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .jobs(toValue(params))
          .annotations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>) {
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
      const { data, error } = await client.api.jobs(toValue(params)).annotations.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiJobsIdAnnotationsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiJobsIdAnnotationsIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiJobsIdAnnotationsIndexMutationKey() {
  return ['api', '/api/jobs/{id}/annotations/', 'POST'] as const
}

export function getPostApiJobsIdAnnotationsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>) {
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
      const { data, error } = await client.api.jobs(toValue(params)).annotations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiJobsIdAnnotationsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiJobsIdAnnotationsIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiJobsIdAnnotationsIndexMutationKey() {
  return ['api', '/api/jobs/{id}/annotations/', 'DELETE'] as const
}

export function getDeleteApiJobsIdAnnotationsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>) {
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
      const { data, error } = await client.api
        .jobs(toValue(params))
        .annotations.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiJobsIdAnnotationsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiJobsIdAnnotationsIndexMutationOptions<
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

export function getPatchApiJobsIdAnnotationsIndexMutationKey() {
  return ['api', '/api/jobs/{id}/annotations/', 'PATCH'] as const
}

export function getPatchApiJobsIdAnnotationsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>) {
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
      const { data, error } = await client.api
        .jobs(toValue(params))
        .annotations.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiJobsIdAnnotationsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiJobsIdAnnotationsIndexMutationOptions<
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

export function getApiJobsIdDataQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>,
  options: Parameters<ReturnType<typeof client.api.jobs>['data']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/jobs/{id}/data', toValue(params), keyArgs] as const
}

export function getApiJobsIdDataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>,
  options: Parameters<ReturnType<typeof client.api.jobs>['data']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiJobsIdDataQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .jobs(toValue(params))
        .data.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiJobsIdData<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiJobsIdDataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.jobs>['data']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiJobsIdDataQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .jobs(toValue(params))
          .data.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiJobsIdDataMetaQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>,
) {
  return ['api', '/api/jobs/{id}/data/meta', toValue(params)] as const
}

export function getApiJobsIdDataMetaQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>,
  options?: Parameters<ReturnType<typeof client.api.jobs>['data']['meta']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiJobsIdDataMetaQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .jobs(toValue(params))
        .data.meta.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiJobsIdDataMeta<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['meta']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['meta']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['meta']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['meta']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiJobsIdDataMetaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.jobs>['data']['meta']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiJobsIdDataMetaQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .jobs(toValue(params))
          .data.meta.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>) {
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
      const { data, error } = await client.api.jobs(toValue(params)).data.meta.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiJobsIdDataMeta<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['meta']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiJobsIdDataMetaMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>) {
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
      const { data, error } = await client.api
        .jobs(toValue(params))
        .dataset.export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiJobsIdDatasetExport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['dataset']['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiJobsIdDatasetExportMutationOptions<TError, TOnMutateResult>(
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

export function getApiJobsIdPreviewQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>,
) {
  return ['api', '/api/jobs/{id}/preview', toValue(params)] as const
}

export function getApiJobsIdPreviewQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>,
  options?: Parameters<ReturnType<typeof client.api.jobs>['preview']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiJobsIdPreviewQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .jobs(toValue(params))
        .preview.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiJobsIdPreview<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['preview']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.jobs>['preview']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.jobs>['preview']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiJobsIdPreviewQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.jobs>['preview']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiJobsIdPreviewQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .jobs(toValue(params))
          .preview.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiJobsIdValidationLayoutQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>,
) {
  return ['api', '/api/jobs/{id}/validation_layout', toValue(params)] as const
}

export function getApiJobsIdValidationLayoutQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>,
  options?: Parameters<ReturnType<typeof client.api.jobs>['validation_layout']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiJobsIdValidationLayoutQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .jobs(toValue(params))
        .validation_layout.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiJobsIdValidationLayout<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['validation_layout']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['validation_layout']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.jobs>['validation_layout']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.jobs>['validation_layout']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiJobsIdValidationLayoutQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.jobs>['validation_layout']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiJobsIdValidationLayoutQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .jobs(toValue(params))
          .validation_layout.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>) {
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
      const { data, error } = await client.api
        .jobs(toValue(params))
        .validation_layout.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiJobsIdValidationLayout<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['validation_layout']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiJobsIdValidationLayoutMutationOptions<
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

export function getApiLabelsQueryKey(options?: Parameters<typeof client.api.labels.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/labels', keyArgs] as const
}

export function getApiLabelsQueryOptions(options?: Parameters<typeof client.api.labels.get>[0]) {
  return {
    queryKey: getApiLabelsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.labels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiLabels<
  TData = Extract<Awaited<ReturnType<typeof client.api.labels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.labels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.labels.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.labels.get>>, { error: null }>['data'],
          ReturnType<typeof getApiLabelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.labels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiLabelsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.labels.get({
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

export function getApiLabelsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.labels>[0]>,
) {
  return ['api', '/api/labels/{id}', toValue(params)] as const
}

export function getApiLabelsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.labels>[0]>,
  options?: Parameters<ReturnType<typeof client.api.labels>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiLabelsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .labels(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiLabelsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.labels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.labels>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.labels>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.labels>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.labels>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLabelsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.labels>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiLabelsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .labels(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.labels>[0]>) {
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
      const { data, error } = await client.api.labels(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiLabelsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.labels>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.labels>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiLabelsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.labels>[0]>) {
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
      const { data, error } = await client.api.labels(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiLabelsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.labels>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.labels>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiLabelsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiLambdaFunctionsQueryKey() {
  return ['api', '/api/lambda/functions'] as const
}

export function getApiLambdaFunctionsQueryOptions(
  options?: Parameters<typeof client.api.lambda.functions.get>[0],
) {
  return {
    queryKey: getApiLambdaFunctionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.lambda.functions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiLambdaFunctions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.lambda.functions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.lambda.functions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.lambda.functions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.lambda.functions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLambdaFunctionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.lambda.functions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiLambdaFunctionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.lambda.functions.get({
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

export function getApiLambdaFunctionsFuncIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.lambda.functions>[0]>,
) {
  return ['api', '/api/lambda/functions/{func_id}', toValue(params)] as const
}

export function getApiLambdaFunctionsFuncIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.lambda.functions>[0]>,
  options?: Parameters<ReturnType<typeof client.api.lambda.functions>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiLambdaFunctionsFuncIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.lambda
        .functions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiLambdaFunctionsFuncId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda.functions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda.functions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.lambda.functions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.lambda.functions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.lambda.functions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLambdaFunctionsFuncIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.lambda.functions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiLambdaFunctionsFuncIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.lambda
          .functions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.lambda.functions>[0]>) {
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
      const { data, error } = await client.api.lambda.functions(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiLambdaFunctionsFuncId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda.functions>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.lambda.functions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiLambdaFunctionsFuncIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiLambdaRequestsQueryKey() {
  return ['api', '/api/lambda/requests'] as const
}

export function getApiLambdaRequestsQueryOptions(
  options?: Parameters<typeof client.api.lambda.requests.get>[0],
) {
  return {
    queryKey: getApiLambdaRequestsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.lambda.requests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiLambdaRequests<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.lambda.requests.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.lambda.requests.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.lambda.requests.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.lambda.requests.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLambdaRequestsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.lambda.requests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiLambdaRequestsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.lambda.requests.get({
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

export function usePostApiLambdaRequests<
  TError = Exclude<Awaited<ReturnType<typeof client.api.lambda.requests.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiLambdaRequestsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiLambdaRequestsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.lambda.requests>[0]>,
) {
  return ['api', '/api/lambda/requests/{id}', toValue(params)] as const
}

export function getApiLambdaRequestsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.lambda.requests>[0]>,
  options?: Parameters<ReturnType<typeof client.api.lambda.requests>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiLambdaRequestsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.lambda
        .requests(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiLambdaRequestsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda.requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda.requests>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.lambda.requests>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.lambda.requests>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.lambda.requests>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLambdaRequestsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.lambda.requests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiLambdaRequestsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.lambda
          .requests(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.lambda.requests>[0]>) {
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
      const { data, error } = await client.api.lambda
        .requests(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiLambdaRequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda.requests>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.lambda.requests>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiLambdaRequestsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiMembershipsQueryKey(
  options?: Parameters<typeof client.api.memberships.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/memberships', keyArgs] as const
}

export function getApiMembershipsQueryOptions(
  options?: Parameters<typeof client.api.memberships.get>[0],
) {
  return {
    queryKey: getApiMembershipsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.memberships.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiMemberships<
  TData = Extract<Awaited<ReturnType<typeof client.api.memberships.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.memberships.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.memberships.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.memberships.get>>, { error: null }>['data'],
          ReturnType<typeof getApiMembershipsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.memberships.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiMembershipsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.memberships.get({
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

export function getApiMembershipsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.memberships>[0]>,
) {
  return ['api', '/api/memberships/{id}', toValue(params)] as const
}

export function getApiMembershipsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.memberships>[0]>,
  options?: Parameters<ReturnType<typeof client.api.memberships>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiMembershipsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .memberships(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiMembershipsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.memberships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.memberships>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.memberships>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.memberships>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.memberships>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiMembershipsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.memberships>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiMembershipsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .memberships(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.memberships>[0]>) {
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
      const { data, error } = await client.api.memberships(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiMembershipsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.memberships>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.memberships>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiMembershipsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.memberships>[0]>) {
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
      const { data, error } = await client.api.memberships(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiMembershipsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.memberships>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.memberships>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiMembershipsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiOrganizationsQueryKey(
  options?: Parameters<typeof client.api.organizations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/organizations', keyArgs] as const
}

export function getApiOrganizationsQueryOptions(
  options?: Parameters<typeof client.api.organizations.get>[0],
) {
  return {
    queryKey: getApiOrganizationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.organizations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiOrganizations<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.organizations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.organizations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.organizations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.organizations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiOrganizationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.organizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiOrganizationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.organizations.get({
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

export function usePostApiOrganizations<
  TError = Exclude<Awaited<ReturnType<typeof client.api.organizations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiOrganizationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiOrganizationsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.organizations>[0]>,
) {
  return ['api', '/api/organizations/{id}', toValue(params)] as const
}

export function getApiOrganizationsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.api.organizations>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiOrganizationsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .organizations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiOrganizationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiOrganizationsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.organizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiOrganizationsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .organizations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.organizations>[0]>) {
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
      const { data, error } = await client.api.organizations(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiOrganizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiOrganizationsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiOrganizationsIdMutationKey() {
  return ['api', '/api/organizations/{id}', 'PATCH'] as const
}

export function getPatchApiOrganizationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.organizations>[0]>) {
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
      const { data, error } = await client.api.organizations(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiOrganizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiOrganizationsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiProjectsQueryKey(options?: Parameters<typeof client.api.projects.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/projects', keyArgs] as const
}

export function getApiProjectsQueryOptions(
  options?: Parameters<typeof client.api.projects.get>[0],
) {
  return {
    queryKey: getApiProjectsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiProjects<
  TData = Extract<Awaited<ReturnType<typeof client.api.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.projects.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.projects.get>>, { error: null }>['data'],
          ReturnType<typeof getApiProjectsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiProjectsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.projects.get({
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

export function usePostApiProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.api.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.projects.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.projects.post>[0]
            options?: Parameters<typeof client.api.projects.post>[1]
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
  const mutationDefaults = getPostApiProjectsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiProjectsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.projects>[0]>,
) {
  return ['api', '/api/projects/{id}', toValue(params)] as const
}

export function getApiProjectsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.api.projects>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiProjectsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .projects(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiProjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.projects>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.projects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.projects>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiProjectsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiProjectsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .projects(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.projects>[0]>) {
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
      const { data, error } = await client.api.projects(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiProjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiProjectsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.projects>[0]>) {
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
      const { data, error } = await client.api.projects(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiProjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.projects>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiProjectsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.projects>[0]>) {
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
      const { data, error } = await client.api
        .projects(toValue(params))
        .backup.export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiProjectsIdBackupExport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.projects>['backup']['export']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiProjectsIdBackupExportMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiProjectsIdDatasetIndexMutationKey() {
  return ['api', '/api/projects/{id}/dataset/', 'POST'] as const
}

export function getPostApiProjectsIdDatasetIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.projects>['dataset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.projects>[0]>) {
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
      const { data, error } = await client.api.projects(toValue(params)).dataset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiProjectsIdDatasetIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.projects>['dataset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiProjectsIdDatasetIndexMutationOptions<TError, TOnMutateResult>(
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.projects>[0]>) {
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
      const { data, error } = await client.api
        .projects(toValue(params))
        .dataset.export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiProjectsIdDatasetExport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.projects>['dataset']['export']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiProjectsIdDatasetExportMutationOptions<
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

export function getApiProjectsIdPreviewQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.projects>[0]>,
) {
  return ['api', '/api/projects/{id}/preview', toValue(params)] as const
}

export function getApiProjectsIdPreviewQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.api.projects>['preview']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiProjectsIdPreviewQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .projects(toValue(params))
        .preview.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiProjectsIdPreview<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.projects>['preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.projects>['preview']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.projects>['preview']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.projects>['preview']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiProjectsIdPreviewQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.projects>['preview']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiProjectsIdPreviewQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .projects(toValue(params))
          .preview.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostApiProjectsBackupIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.projects.backup.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiProjectsBackupIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiQualityConflictsQueryKey(
  options?: Parameters<typeof client.api.quality.conflicts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/quality/conflicts', keyArgs] as const
}

export function getApiQualityConflictsQueryOptions(
  options?: Parameters<typeof client.api.quality.conflicts.get>[0],
) {
  return {
    queryKey: getApiQualityConflictsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.quality.conflicts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiQualityConflicts<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.quality.conflicts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.quality.conflicts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.quality.conflicts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.quality.conflicts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiQualityConflictsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.quality.conflicts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiQualityConflictsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.quality.conflicts.get({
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

export function getApiQualityReportsQueryKey(
  options?: Parameters<typeof client.api.quality.reports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/quality/reports', keyArgs] as const
}

export function getApiQualityReportsQueryOptions(
  options?: Parameters<typeof client.api.quality.reports.get>[0],
) {
  return {
    queryKey: getApiQualityReportsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.quality.reports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiQualityReports<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.quality.reports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.quality.reports.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.quality.reports.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.quality.reports.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiQualityReportsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.quality.reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiQualityReportsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.quality.reports.get({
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

export function usePostApiQualityReports<
  TError = Exclude<Awaited<ReturnType<typeof client.api.quality.reports.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiQualityReportsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiQualityReportsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.quality.reports>[0]>,
) {
  return ['api', '/api/quality/reports/{id}', toValue(params)] as const
}

export function getApiQualityReportsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.quality.reports>[0]>,
  options?: Parameters<ReturnType<typeof client.api.quality.reports>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiQualityReportsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.quality
        .reports(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiQualityReportsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.quality.reports>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiQualityReportsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.quality.reports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiQualityReportsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.quality
          .reports(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiQualityReportsIdConfusionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.quality.reports>[0]>,
) {
  return ['api', '/api/quality/reports/{id}/confusion', toValue(params)] as const
}

export function getApiQualityReportsIdConfusionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.quality.reports>[0]>,
  options?: Parameters<ReturnType<typeof client.api.quality.reports>['confusion']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiQualityReportsIdConfusionQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.quality
        .reports(toValue(params))
        .confusion.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiQualityReportsIdConfusion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['confusion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['confusion']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.quality.reports>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['confusion']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['confusion']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiQualityReportsIdConfusionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.quality.reports>['confusion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiQualityReportsIdConfusionQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.quality
          .reports(toValue(params))
          .confusion.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiQualityReportsIdConfusionMatrixQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.quality.reports>[0]>,
  options: Parameters<
    ReturnType<typeof client.api.quality.reports>['confusion']['matrix']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/quality/reports/{id}/confusion/matrix', toValue(params), keyArgs] as const
}

export function getApiQualityReportsIdConfusionMatrixQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.quality.reports>[0]>,
  options: Parameters<
    ReturnType<typeof client.api.quality.reports>['confusion']['matrix']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiQualityReportsIdConfusionMatrixQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.quality
        .reports(toValue(params))
        .confusion.matrix.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiQualityReportsIdConfusionMatrix<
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.quality.reports>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.quality.reports>['confusion']['matrix']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiQualityReportsIdConfusionMatrixQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.quality.reports>['confusion']['matrix']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiQualityReportsIdConfusionMatrixQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.quality
          .reports(toValue(params))
          .confusion.matrix.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiQualityReportsIdDataQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.quality.reports>[0]>,
  options?: Parameters<ReturnType<typeof client.api.quality.reports>['data']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/quality/reports/{id}/data', toValue(params), keyArgs] as const
}

export function getApiQualityReportsIdDataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.quality.reports>[0]>,
  options?: Parameters<ReturnType<typeof client.api.quality.reports>['data']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiQualityReportsIdDataQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.quality
        .reports(toValue(params))
        .data.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiQualityReportsIdData<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['data']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.quality.reports>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['data']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['data']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiQualityReportsIdDataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.quality.reports>['data']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiQualityReportsIdDataQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.quality
          .reports(toValue(params))
          .data.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiQualitySettingsQueryKey(
  options?: Parameters<typeof client.api.quality.settings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/quality/settings', keyArgs] as const
}

export function getApiQualitySettingsQueryOptions(
  options?: Parameters<typeof client.api.quality.settings.get>[0],
) {
  return {
    queryKey: getApiQualitySettingsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.quality.settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiQualitySettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.quality.settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.quality.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.quality.settings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.quality.settings.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiQualitySettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.quality.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiQualitySettingsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.quality.settings.get({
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

export function getApiQualitySettingsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.quality.settings>[0]>,
) {
  return ['api', '/api/quality/settings/{id}', toValue(params)] as const
}

export function getApiQualitySettingsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.quality.settings>[0]>,
  options?: Parameters<ReturnType<typeof client.api.quality.settings>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiQualitySettingsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.quality
        .settings(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiQualitySettingsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.settings>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.quality.settings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.quality.settings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.quality.settings>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiQualitySettingsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.quality.settings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiQualitySettingsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.quality
          .settings(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.quality.settings>[0]>) {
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
      const { data, error } = await client.api.quality.settings(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiQualitySettingsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.settings>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.quality.settings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiQualitySettingsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiQualitySettingsIdMutationKey() {
  return ['api', '/api/quality/settings/{id}', 'PATCH'] as const
}

export function getPatchApiQualitySettingsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.settings>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.quality.settings>[0]>) {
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
      const { data, error } = await client.api.quality
        .settings(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiQualitySettingsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.settings>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.quality.settings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiQualitySettingsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiQualitySettingsRequirementsQueryKey(
  options?: Parameters<typeof client.api.quality.settings.requirements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/quality/settings/requirements', keyArgs] as const
}

export function getApiQualitySettingsRequirementsQueryOptions(
  options?: Parameters<typeof client.api.quality.settings.requirements.get>[0],
) {
  return {
    queryKey: getApiQualitySettingsRequirementsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.quality.settings.requirements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiQualitySettingsRequirements<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.quality.settings.requirements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.quality.settings.requirements.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.quality.settings.requirements.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.quality.settings.requirements.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiQualitySettingsRequirementsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.quality.settings.requirements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiQualitySettingsRequirementsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.quality.settings.requirements.get({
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

export function usePostApiQualitySettingsRequirements<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.quality.settings.requirements.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiQualitySettingsRequirementsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiQualitySettingsRequirementsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.quality.settings.requirements>[0]>,
) {
  return ['api', '/api/quality/settings/requirements/{id}', toValue(params)] as const
}

export function getApiQualitySettingsRequirementsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.quality.settings.requirements>[0]>,
  options?: Parameters<ReturnType<typeof client.api.quality.settings.requirements>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiQualitySettingsRequirementsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.quality.settings
        .requirements(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiQualitySettingsRequirementsId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.quality.settings.requirements>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.quality.settings.requirements>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.quality.settings.requirements>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiQualitySettingsRequirementsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.quality.settings.requirements>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiQualitySettingsRequirementsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.quality.settings
          .requirements(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.quality.settings.requirements>[0]>) {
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
        .requirements(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiQualitySettingsRequirementsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.quality.settings.requirements>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.quality.settings.requirements>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiQualitySettingsRequirementsIdMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.quality.settings.requirements>[0]>) {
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
        .requirements(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiQualitySettingsRequirementsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.quality.settings.requirements>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.quality.settings.requirements>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiQualitySettingsRequirementsIdMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.quality.settings.requirements>[0]>) {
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
        .requirements(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiQualitySettingsRequirementsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.quality.settings.requirements>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.quality.settings.requirements>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiQualitySettingsRequirementsIdMutationOptions<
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

export function usePostApiQualitySettingsRequirementsBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.quality.settings.requirements.bulk.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiQualitySettingsRequirementsBulkMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiRequestsQueryKey(options?: Parameters<typeof client.api.requests.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/requests', keyArgs] as const
}

export function getApiRequestsQueryOptions(
  options?: Parameters<typeof client.api.requests.get>[0],
) {
  return {
    queryKey: getApiRequestsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.requests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiRequests<
  TData = Extract<Awaited<ReturnType<typeof client.api.requests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.requests.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.requests.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.requests.get>>, { error: null }>['data'],
          ReturnType<typeof getApiRequestsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.requests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiRequestsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.requests.get({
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

export function getApiRequestsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.requests>[0]>,
) {
  return ['api', '/api/requests/{id}', toValue(params)] as const
}

export function getApiRequestsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.requests>[0]>,
  options?: Parameters<ReturnType<typeof client.api.requests>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiRequestsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .requests(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiRequestsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.requests>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.requests>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.requests>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.requests>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiRequestsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.requests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRequestsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .requests(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.requests>[0]>) {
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
      const { data, error } = await client.api.requests(toValue(params)).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiRequestsIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.requests>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.requests>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiRequestsIdCancelMutationOptions<TError, TOnMutateResult>(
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

export function getApiSchemaIndexQueryKey(options?: Parameters<typeof client.api.schema.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/schema/', keyArgs] as const
}

export function getApiSchemaIndexQueryOptions(
  options?: Parameters<typeof client.api.schema.get>[0],
) {
  return {
    queryKey: getApiSchemaIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiSchemaIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.schema.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.schema.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.schema.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.schema.get>>, { error: null }>['data'],
          ReturnType<typeof getApiSchemaIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiSchemaIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.schema.get({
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

export function getApiServerAboutQueryKey() {
  return ['api', '/api/server/about'] as const
}

export function getApiServerAboutQueryOptions(
  options?: Parameters<typeof client.api.server.about.get>[0],
) {
  return {
    queryKey: getApiServerAboutQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.server.about.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiServerAbout<
  TData = Extract<Awaited<ReturnType<typeof client.api.server.about.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.server.about.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.server.about.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.server.about.get>>, { error: null }>['data'],
          ReturnType<typeof getApiServerAboutQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.server.about.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiServerAboutQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.server.about.get({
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

export function getApiServerAnnotationFormatsQueryKey() {
  return ['api', '/api/server/annotation/formats'] as const
}

export function getApiServerAnnotationFormatsQueryOptions(
  options?: Parameters<typeof client.api.server.annotation.formats.get>[0],
) {
  return {
    queryKey: getApiServerAnnotationFormatsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.server.annotation.formats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiServerAnnotationFormats<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.server.annotation.formats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.server.annotation.formats.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.server.annotation.formats.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.server.annotation.formats.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiServerAnnotationFormatsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.server.annotation.formats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiServerAnnotationFormatsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.server.annotation.formats.get({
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

export function getApiServerPluginsQueryKey() {
  return ['api', '/api/server/plugins'] as const
}

export function getApiServerPluginsQueryOptions(
  options?: Parameters<typeof client.api.server.plugins.get>[0],
) {
  return {
    queryKey: getApiServerPluginsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.server.plugins.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiServerPlugins<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.server.plugins.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.server.plugins.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.server.plugins.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.server.plugins.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiServerPluginsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.server.plugins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiServerPluginsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.server.plugins.get({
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

export function getApiServerShareQueryKey(
  options?: Parameters<typeof client.api.server.share.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/server/share', keyArgs] as const
}

export function getApiServerShareQueryOptions(
  options?: Parameters<typeof client.api.server.share.get>[0],
) {
  return {
    queryKey: getApiServerShareQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.server.share.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiServerShare<
  TData = Extract<Awaited<ReturnType<typeof client.api.server.share.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.server.share.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.server.share.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.server.share.get>>, { error: null }>['data'],
          ReturnType<typeof getApiServerShareQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.server.share.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiServerShareQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.server.share.get({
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

export function getApiTasksQueryKey(options?: Parameters<typeof client.api.tasks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/tasks', keyArgs] as const
}

export function getApiTasksQueryOptions(options?: Parameters<typeof client.api.tasks.get>[0]) {
  return {
    queryKey: getApiTasksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.tasks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTasks<
  TData = Extract<Awaited<ReturnType<typeof client.api.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tasks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.tasks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.tasks.get>>, { error: null }>['data'],
          ReturnType<typeof getApiTasksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.tasks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTasksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.tasks.get({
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

export function usePostApiTasks<
  TError = Exclude<Awaited<ReturnType<typeof client.api.tasks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.tasks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.tasks.post>[0]
            options?: Parameters<typeof client.api.tasks.post>[1]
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
  const mutationDefaults = getPostApiTasksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTasksIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>,
) {
  return ['api', '/api/tasks/{id}', toValue(params)] as const
}

export function getApiTasksIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>,
  options?: Parameters<ReturnType<typeof client.api.tasks>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTasksIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .tasks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiTasksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTasksIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTasksIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .tasks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>) {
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
      const { data, error } = await client.api.tasks(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTasksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiTasksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>) {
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
      const { data, error } = await client.api.tasks(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiTasksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiTasksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTasksIdAnnotationsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>,
) {
  return ['api', '/api/tasks/{id}/annotations/', toValue(params)] as const
}

export function getApiTasksIdAnnotationsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>,
  options?: Parameters<ReturnType<typeof client.api.tasks>['annotations']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTasksIdAnnotationsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .tasks(toValue(params))
        .annotations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiTasksIdAnnotationsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTasksIdAnnotationsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tasks>['annotations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTasksIdAnnotationsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .tasks(toValue(params))
          .annotations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>) {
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
      const { data, error } = await client.api.tasks(toValue(params)).annotations.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTasksIdAnnotationsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiTasksIdAnnotationsIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiTasksIdAnnotationsIndexMutationKey() {
  return ['api', '/api/tasks/{id}/annotations/', 'POST'] as const
}

export function getPostApiTasksIdAnnotationsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>) {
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
      const { data, error } = await client.api
        .tasks(toValue(params))
        .annotations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTasksIdAnnotationsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiTasksIdAnnotationsIndexMutationOptions<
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

export function getDeleteApiTasksIdAnnotationsIndexMutationKey() {
  return ['api', '/api/tasks/{id}/annotations/', 'DELETE'] as const
}

export function getDeleteApiTasksIdAnnotationsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>) {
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
      const { data, error } = await client.api
        .tasks(toValue(params))
        .annotations.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTasksIdAnnotationsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiTasksIdAnnotationsIndexMutationOptions<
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

export function getPatchApiTasksIdAnnotationsIndexMutationKey() {
  return ['api', '/api/tasks/{id}/annotations/', 'PATCH'] as const
}

export function getPatchApiTasksIdAnnotationsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>) {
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
      const { data, error } = await client.api
        .tasks(toValue(params))
        .annotations.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiTasksIdAnnotationsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiTasksIdAnnotationsIndexMutationOptions<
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

export function getPostApiTasksIdBackupExportMutationKey() {
  return ['api', '/api/tasks/{id}/backup/export', 'POST'] as const
}

export function getPostApiTasksIdBackupExportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['backup']['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>) {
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
      const { data, error } = await client.api
        .tasks(toValue(params))
        .backup.export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTasksIdBackupExport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['backup']['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiTasksIdBackupExportMutationOptions<TError, TOnMutateResult>(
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

export function getApiTasksIdDataIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>,
  options: Parameters<ReturnType<typeof client.api.tasks>['data']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/tasks/{id}/data/', toValue(params), keyArgs] as const
}

export function getApiTasksIdDataIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>,
  options: Parameters<ReturnType<typeof client.api.tasks>['data']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTasksIdDataIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .tasks(toValue(params))
        .data.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiTasksIdDataIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTasksIdDataIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.tasks>['data']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTasksIdDataIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .tasks(toValue(params))
          .data.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>) {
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
      const { data, error } = await client.api.tasks(toValue(params)).data.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTasksIdDataIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiTasksIdDataIndexMutationOptions<TError, TOnMutateResult>(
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

export function getApiTasksIdDataMetaQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>,
) {
  return ['api', '/api/tasks/{id}/data/meta', toValue(params)] as const
}

export function getApiTasksIdDataMetaQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>,
  options?: Parameters<ReturnType<typeof client.api.tasks>['data']['meta']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTasksIdDataMetaQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .tasks(toValue(params))
        .data.meta.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiTasksIdDataMeta<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['meta']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['meta']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['meta']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['meta']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTasksIdDataMetaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tasks>['data']['meta']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTasksIdDataMetaQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .tasks(toValue(params))
          .data.meta.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>) {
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
      const { data, error } = await client.api.tasks(toValue(params)).data.meta.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiTasksIdDataMeta<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['meta']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiTasksIdDataMetaMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiTasksIdDatasetExportMutationKey() {
  return ['api', '/api/tasks/{id}/dataset/export', 'POST'] as const
}

export function getPostApiTasksIdDatasetExportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['dataset']['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>) {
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
      const { data, error } = await client.api
        .tasks(toValue(params))
        .dataset.export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTasksIdDatasetExport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['dataset']['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiTasksIdDatasetExportMutationOptions<TError, TOnMutateResult>(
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

export function getApiTasksIdPreviewQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>,
) {
  return ['api', '/api/tasks/{id}/preview', toValue(params)] as const
}

export function getApiTasksIdPreviewQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>,
  options?: Parameters<ReturnType<typeof client.api.tasks>['preview']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTasksIdPreviewQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .tasks(toValue(params))
        .preview.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiTasksIdPreview<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['preview']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tasks>['preview']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tasks>['preview']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTasksIdPreviewQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tasks>['preview']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTasksIdPreviewQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .tasks(toValue(params))
          .preview.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiTasksIdStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>,
) {
  return ['api', '/api/tasks/{id}/status', toValue(params)] as const
}

export function getApiTasksIdStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>,
  options?: Parameters<ReturnType<typeof client.api.tasks>['status']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTasksIdStatusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .tasks(toValue(params))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiTasksIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['status']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tasks>['status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tasks>['status']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTasksIdStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tasks>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTasksIdStatusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .tasks(toValue(params))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiTasksIdValidationLayoutQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>,
) {
  return ['api', '/api/tasks/{id}/validation_layout', toValue(params)] as const
}

export function getApiTasksIdValidationLayoutQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>,
  options?: Parameters<ReturnType<typeof client.api.tasks>['validation_layout']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTasksIdValidationLayoutQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .tasks(toValue(params))
        .validation_layout.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiTasksIdValidationLayout<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['validation_layout']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['validation_layout']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tasks>['validation_layout']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tasks>['validation_layout']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTasksIdValidationLayoutQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tasks>['validation_layout']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTasksIdValidationLayoutQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .tasks(toValue(params))
          .validation_layout.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>) {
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
      const { data, error } = await client.api
        .tasks(toValue(params))
        .validation_layout.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiTasksIdValidationLayout<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['validation_layout']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiTasksIdValidationLayoutMutationOptions<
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

export function usePostApiTasksBackupIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.tasks.backup.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiTasksBackupIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiUsersQueryKey(options?: Parameters<typeof client.api.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/users', keyArgs] as const
}

export function getApiUsersQueryOptions(options?: Parameters<typeof client.api.users.get>[0]) {
  return {
    queryKey: getApiUsersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiUsers<
  TData = Extract<Awaited<ReturnType<typeof client.api.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.users.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.users.get>>, { error: null }>['data'],
          ReturnType<typeof getApiUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiUsersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.users.get({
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

export function getApiUsersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.users>[0]>,
  options?: Parameters<ReturnType<typeof client.api.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/users/{id}', toValue(params), keyArgs] as const
}

export function getApiUsersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.users>[0]>,
  options?: Parameters<ReturnType<typeof client.api.users>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiUsersIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .users(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiUsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiUsersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiUsersIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .users(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.users>[0]>) {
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
      const { data, error } = await client.api.users(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiUsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiUsersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.users>[0]>) {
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
      const { data, error } = await client.api.users(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiUsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiUsersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiUsersSelfQueryKey() {
  return ['api', '/api/users/self'] as const
}

export function getApiUsersSelfQueryOptions(
  options?: Parameters<typeof client.api.users.self.get>[0],
) {
  return {
    queryKey: getApiUsersSelfQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.users.self.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiUsersSelf<
  TData = Extract<Awaited<ReturnType<typeof client.api.users.self.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.self.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.users.self.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.users.self.get>>, { error: null }>['data'],
          ReturnType<typeof getApiUsersSelfQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.users.self.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiUsersSelfQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.users.self.get({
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

export function getApiWebhooksQueryKey(options?: Parameters<typeof client.api.webhooks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/webhooks', keyArgs] as const
}

export function getApiWebhooksQueryOptions(
  options?: Parameters<typeof client.api.webhooks.get>[0],
) {
  return {
    queryKey: getApiWebhooksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiWebhooks<
  TData = Extract<Awaited<ReturnType<typeof client.api.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.webhooks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.webhooks.get>>, { error: null }>['data'],
          ReturnType<typeof getApiWebhooksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiWebhooksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.webhooks.get({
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

export function usePostApiWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.api.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.webhooks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.webhooks.post>[0]
            options?: Parameters<typeof client.api.webhooks.post>[1]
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
  const mutationDefaults = getPostApiWebhooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiWebhooksIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.webhooks>[0]>,
) {
  return ['api', '/api/webhooks/{id}', toValue(params)] as const
}

export function getApiWebhooksIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.webhooks>[0]>,
  options?: Parameters<ReturnType<typeof client.api.webhooks>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiWebhooksIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .webhooks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiWebhooksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.webhooks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiWebhooksIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiWebhooksIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .webhooks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.webhooks>[0]>) {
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
      const { data, error } = await client.api.webhooks(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiWebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiWebhooksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.webhooks>[0]>) {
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
      const { data, error } = await client.api.webhooks(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiWebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiWebhooksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.webhooks>[0]>) {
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
      const { data, error } = await client.api.webhooks(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiWebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiWebhooksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiWebhooksIdDeliveriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.webhooks>[0]>,
  options?: Parameters<ReturnType<typeof client.api.webhooks>['deliveries']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/webhooks/{id}/deliveries', toValue(params), keyArgs] as const
}

export function getApiWebhooksIdDeliveriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.webhooks>[0]>,
  options?: Parameters<ReturnType<typeof client.api.webhooks>['deliveries']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiWebhooksIdDeliveriesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .webhooks(toValue(params))
        .deliveries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiWebhooksIdDeliveries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.webhooks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiWebhooksIdDeliveriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.webhooks>['deliveries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiWebhooksIdDeliveriesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .webhooks(toValue(params))
          .deliveries.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiWebhooksIdDeliveriesDeliveryIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.webhooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.webhooks>['deliveries']>[0]>,
) {
  return [
    'api',
    '/api/webhooks/{id}/deliveries/{delivery_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiWebhooksIdDeliveriesDeliveryIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.webhooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.webhooks>['deliveries']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiWebhooksIdDeliveriesDeliveryIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .webhooks(toValue(params))
        .deliveries(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiWebhooksIdDeliveriesDeliveryId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.webhooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.webhooks>['deliveries']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiWebhooksIdDeliveriesDeliveryIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiWebhooksIdDeliveriesDeliveryIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .webhooks(toValue(params))
          .deliveries(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.webhooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.webhooks>['deliveries']>[0]>,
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
        .webhooks(toValue(params))
        .deliveries(toValue(params2))
        .redelivery.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiWebhooksIdDeliveriesDeliveryIdRedelivery<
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.webhooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.webhooks>['deliveries']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiWebhooksIdDeliveriesDeliveryIdRedeliveryMutationOptions<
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

export function getPostApiWebhooksIdPingMutationKey() {
  return ['api', '/api/webhooks/{id}/ping', 'POST'] as const
}

export function getPostApiWebhooksIdPingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['ping']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.webhooks>[0]>) {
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
      const { data, error } = await client.api.webhooks(toValue(params)).ping.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiWebhooksIdPing<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['ping']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiWebhooksIdPingMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiWebhooksEventsQueryKey(
  options?: Parameters<typeof client.api.webhooks.events.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/webhooks/events', keyArgs] as const
}

export function getApiWebhooksEventsQueryOptions(
  options?: Parameters<typeof client.api.webhooks.events.get>[0],
) {
  return {
    queryKey: getApiWebhooksEventsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.webhooks.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiWebhooksEvents<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.webhooks.events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.webhooks.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.webhooks.events.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.webhooks.events.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiWebhooksEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.webhooks.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiWebhooksEventsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.webhooks.events.get({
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
